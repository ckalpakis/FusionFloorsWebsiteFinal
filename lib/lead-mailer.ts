import "server-only";
import { createTransport, type SendMailOptions } from "nodemailer";
import { siteConfig } from "@/config/site.config";

// Quote-form delivery. The business mailbox is a regular Gmail account and
// the owner cannot change the domain's DNS, so this sends through SMTP with
// an app password rather than an API that requires a verified domain.

const FORM_NAME = "Quote request";
const HONEYPOT_FIELD = "website";
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const MAX_PHOTOS = 5;

const FIELD_SPECS = [
  { key: "name", label: "Name", max: 200, required: true },
  { key: "email", label: "Email", max: 320, required: true },
  { key: "phone", label: "Phone", max: 40, required: true },
  { key: "service", label: "Service", max: 200, required: true },
  { key: "details", label: "Project details", max: 8000, required: false },
  { key: "street", label: "Street", max: 200, required: false },
  { key: "city", label: "City", max: 120, required: false },
  { key: "state", label: "State", max: 40, required: false },
  { key: "zip", label: "ZIP", max: 20, required: false },
  { key: "source", label: "How they heard about us", max: 200, required: false },
] as const;

// Same keys lib/attribution.ts stores. Anything else in the JSON is ignored
// so a client cannot stuff arbitrary text into the notification.
const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

const EMAIL_RE = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;

export type LeadField = { label: string; value: string };

export type LeadAttachment = {
  filename: string;
  content: Buffer;
  contentType: string;
};

export type LeadSubmission = {
  formName: string;
  pageUrl: string;
  fields: LeadField[];
  replyTo?: string;
  attachments: LeadAttachment[];
  notes: string[];
};

export type LeadParseResult =
  | { status: "spam" }
  | { status: "invalid"; error: string }
  | { status: "ok"; submission: LeadSubmission };

export type SmtpSettings = {
  host: string;
  port: number;
  secure: boolean;
  auth: { user: string; pass: string };
};

export class LeadMailer {
  private constructor() {}

  static async parse(formData: FormData): Promise<LeadParseResult> {
    // Truthy check matches the previous handler: empty string is a real
    // visitor, any other value is a bot that filled the hidden field.
    const honeypot = formData.get(HONEYPOT_FIELD);
    if (honeypot) return { status: "spam" };

    const fields: LeadField[] = [];
    let replyTo: string | undefined;

    for (const spec of FIELD_SPECS) {
      const raw = formData.get(spec.key);
      // Multipart bodies store newlines as CRLF. Collapse that to LF before
      // any other cleanup so the email matches what was typed.
      let value =
        typeof raw === "string"
          ? raw.trim().replace(/\r\n/g, "\n").replace(/\r/g, "\n")
          : "";
      // Details is the only multiline answer. Everywhere else a newline
      // would only exist to break the subject line.
      if (spec.key !== "details") value = value.replace(/\n+/g, " ");

      if (spec.required && !value) {
        return { status: "invalid", error: "Missing required fields" };
      }
      if (value.length > spec.max) {
        return { status: "invalid", error: "A field is too long" };
      }
      if (spec.key === "email") {
        if (!LeadMailer.isEmail(value)) {
          return { status: "invalid", error: "Invalid email" };
        }
        replyTo = value;
      }
      // The old handler used "Not specified" only when the field was
      // omitted entirely. An empty select still submits "".
      if (spec.key === "source" && raw == null) {
        fields.push({ label: spec.label, value: "Not specified" });
        continue;
      }
      fields.push({ label: spec.label, value });
    }

    fields.push({
      label: "Attribution",
      value: LeadMailer.readAttribution(formData.get("attribution")),
    });

    const { attachments, notes } = await LeadMailer.readPhotos(formData);
    fields.push({
      label: "Project photos",
      value: attachments.map((file) => file.filename).join(", "),
    });

    return {
      status: "ok",
      submission: {
        formName: FORM_NAME,
        pageUrl: LeadMailer.readPageUrl(formData.get("pageUrl")),
        fields,
        replyTo,
        attachments,
        notes,
      },
    };
  }

  /** Comma-separated LEAD_EMAIL_TO, or the business email in site config. */
  static recipients(): string[] {
    const configured = process.env.LEAD_EMAIL_TO?.split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const list =
      configured && configured.length > 0
        ? configured
        : [siteConfig.business.email];
    if (list.some((email) => !LeadMailer.isEmail(email))) {
      throw new Error(
        "LEAD_EMAIL_TO must be a comma-separated list of email addresses."
      );
    }
    return list;
  }

  /** From address is the authenticated mailbox. Gmail rejects anything else. */
  static fromAddress(): string {
    const user = process.env.SMTP_USER?.trim() ?? "";
    if (!LeadMailer.isEmail(user)) {
      throw new Error("SMTP_USER must be the sending email address.");
    }
    return user;
  }

  static transportOptions(): SmtpSettings {
    const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
    const portText = process.env.SMTP_PORT?.trim() || "465";
    if (!/^\d+$/.test(portText)) {
      throw new Error("SMTP_PORT must be a valid port number.");
    }
    const port = Number(portText);
    if (port < 1 || port > 65535) {
      throw new Error("SMTP_PORT must be a valid port number.");
    }
    const pass = process.env.SMTP_PASS ?? "";
    if (!pass.trim()) {
      throw new Error("SMTP_PASS is not set.");
    }
    return {
      host,
      port,
      // 465 is implicit TLS (Gmail's default). 587 and other ports use
      // STARTTLS, which nodemailer negotiates when secure is false.
      secure: port === 465,
      auth: { user: LeadMailer.fromAddress(), pass },
    };
  }

  static buildPayload(submission: LeadSubmission): SendMailOptions {
    const name =
      submission.fields.find((field) => field.label === "Name")?.value ||
      "Website lead";
    const lines = [
      `Form: ${submission.formName}`,
      `Page: ${submission.pageUrl || "—"}`,
      "",
      ...submission.fields.map(
        (field) => `${field.label}: ${field.value || "—"}`
      ),
    ];
    if (submission.notes.length > 0) lines.push("", ...submission.notes);

    return {
      from: LeadMailer.fromAddress(),
      to: LeadMailer.recipients(),
      replyTo: submission.replyTo,
      subject: `Quote request from ${name}`
        .replace(/[\r\n]+/g, " ")
        .slice(0, 200),
      text: lines.join("\n"),
      html: LeadMailer.renderHtml(submission),
      attachments: submission.attachments.length
        ? submission.attachments.map((file) => ({
            filename: file.filename,
            content: file.content,
            contentType: file.contentType,
          }))
        : undefined,
    };
  }

  static async send(submission: LeadSubmission): Promise<void> {
    const payload = LeadMailer.buildPayload(submission);
    const transport = createTransport(LeadMailer.transportOptions());
    await transport.sendMail(payload);
  }

  private static isEmail(value: string): boolean {
    return (
      value.length <= 320 &&
      !/[\r\n]/.test(value) &&
      EMAIL_RE.test(value)
    );
  }

  private static escapeHtml(value: string): string {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  private static readPageUrl(raw: FormDataEntryValue | null): string {
    if (typeof raw !== "string") return "";
    const value = raw.trim();
    if (!value || value.length > 2000) return "";
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" && url.protocol !== "http:") return "";
      return url.toString();
    } catch {
      return "";
    }
  }

  private static readAttribution(raw: FormDataEntryValue | null): string {
    if (typeof raw !== "string" || !raw.trim() || raw.length > 4000) return "";
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return "";
      }
      const record = parsed as Record<string, unknown>;
      const parts: string[] = [];
      for (const key of ATTRIBUTION_KEYS) {
        const value = record[key];
        if (typeof value !== "string") continue;
        const trimmed = value.trim().replace(/[\r\n]+/g, " ");
        if (!trimmed) continue;
        parts.push(`${key}=${trimmed.slice(0, 200)}`);
      }
      return parts.join(", ");
    } catch {
      // A broken attribution blob must not reject the lead.
      return "";
    }
  }

  private static async readPhotos(
    formData: FormData
  ): Promise<{ attachments: LeadAttachment[]; notes: string[] }> {
    const attachments: LeadAttachment[] = [];
    const notes: string[] = [];
    for (const entry of formData.getAll("photos")) {
      if (!(entry instanceof File) || entry.size === 0) continue;
      const filename = LeadMailer.safeFilename(entry.name);
      if (attachments.length >= MAX_PHOTOS) {
        notes.push(
          `Photo not attached (over the ${MAX_PHOTOS} photo limit): ${filename}`
        );
        continue;
      }
      if (!entry.type.startsWith("image/")) {
        notes.push(`Photo not attached (not an image): ${filename}`);
        continue;
      }
      if (entry.size > MAX_PHOTO_BYTES) {
        notes.push(`Photo not attached (over 5 MB): ${filename}`);
        continue;
      }
      attachments.push({
        filename,
        content: Buffer.from(await entry.arrayBuffer()),
        contentType: entry.type,
      });
    }
    return { attachments, notes };
  }

  private static safeFilename(name: string): string {
    const base = name.split(/[/\\]/).pop() ?? "photo";
    const cleaned = base
      .replace(/[^\w.\- ]+/g, "_")
      .replace(/^\.+/, "")
      .slice(0, 100);
    return cleaned || "photo";
  }

  private static renderHtml(submission: LeadSubmission): string {
    const rows = submission.fields
      .map((field) => {
        const value = LeadMailer.escapeHtml(field.value || "—").replace(
          /\n/g,
          "<br>"
        );
        return `<tr><th align="left" style="padding:6px 12px 6px 0;vertical-align:top;white-space:nowrap;">${LeadMailer.escapeHtml(field.label)}</th><td style="padding:6px 0;">${value}</td></tr>`;
      })
      .join("");
    const page = submission.pageUrl
      ? `<a href="${LeadMailer.escapeHtml(submission.pageUrl)}">${LeadMailer.escapeHtml(submission.pageUrl)}</a>`
      : "—";
    const notes = submission.notes.length
      ? `<p>${submission.notes.map((note) => LeadMailer.escapeHtml(note)).join("<br>")}</p>`
      : "";
    return [
      `<p><strong>Form:</strong> ${LeadMailer.escapeHtml(submission.formName)}</p>`,
      `<p><strong>Page:</strong> ${page}</p>`,
      `<table>${rows}</table>`,
      notes,
    ].join("");
  }
}
