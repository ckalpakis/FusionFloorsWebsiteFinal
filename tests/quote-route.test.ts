import type { SendMailOptions } from "nodemailer";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { siteConfig } from "@/config/site.config";

const { sendMail, createTransport } = vi.hoisted(() => {
  const sendMail = vi.fn(async (_payload: SendMailOptions) => ({
    messageId: "<test@local>",
  }));
  const createTransport = vi.fn(() => ({ sendMail }));
  return { sendMail, createTransport };
});

vi.mock("nodemailer", () => ({
  createTransport,
}));

import { POST } from "@/app/api/quote/route";

const SENDER = "sender@gmail.com";
const PASSWORD = "app-password";

function validFields(overrides: Record<string, string> = {}) {
  return {
    name: "Jane <Smith> & Sons",
    email: "jane@example.com",
    phone: "(608) 555-0123",
    service: "Garage Floor Epoxy",
    details: "About 600 sq ft.\nBare concrete.",
    street: "12 Oak St",
    city: "Sparta",
    state: "WI",
    zip: "54656",
    source: "Google search",
    pageUrl: "https://www.fusionfloorswi.com/contact?ref=ad",
    attribution: JSON.stringify({
      utm_source: "google",
      utm_medium: "cpc",
      evil: "nope",
    }),
    ...overrides,
  };
}

function quoteRequest(
  fields: Record<string, string>,
  ip: string,
  extras?: (form: FormData) => void
) {
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  extras?.(form);
  const request = new Request("http://localhost/api/quote", {
    method: "POST",
    body: form,
  });
  request.headers.set("x-forwarded-for", ip);
  return new NextRequest(request);
}

describe("POST /api/quote", () => {
  beforeEach(() => {
    sendMail.mockReset();
    sendMail.mockResolvedValue({ messageId: "<test@local>" });
    createTransport.mockClear();
    process.env.SMTP_USER = SENDER;
    process.env.SMTP_PASS = PASSWORD;
    delete process.env.SMTP_HOST;
    delete process.env.SMTP_PORT;
    delete process.env.LEAD_EMAIL_TO;
  });

  it("emails every field with the Gmail defaults and the business inbox", async () => {
    const res = await POST(quoteRequest(validFields(), "203.0.113.10"));

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(siteConfig.business.email).toBe("fusionfloorsff@gmail.com");
    expect(createTransport).toHaveBeenCalledWith({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: SENDER, pass: PASSWORD },
    });
    expect(sendMail).toHaveBeenCalledTimes(1);

    const payload = sendMail.mock.calls[0][0];
    expect(payload.from).toBe(SENDER);
    expect(payload.to).toEqual(["fusionfloorsff@gmail.com"]);
    expect(payload.replyTo).toBe("jane@example.com");
    expect(payload.subject).toBe("Quote request from Jane <Smith> & Sons");
    expect(payload.text).toContain("Form: Quote request");
    expect(payload.text).toContain(
      "Page: https://www.fusionfloorswi.com/contact?ref=ad"
    );
    expect(payload.text).toContain("Name: Jane <Smith> & Sons");
    expect(payload.text).toContain("Email: jane@example.com");
    expect(payload.text).toContain("Phone: (608) 555-0123");
    expect(payload.text).toContain("Service: Garage Floor Epoxy");
    expect(payload.text).toContain("Project details: About 600 sq ft.\nBare concrete.");
    expect(payload.text).toContain("Street: 12 Oak St");
    expect(payload.text).toContain("City: Sparta");
    expect(payload.text).toContain("State: WI");
    expect(payload.text).toContain("ZIP: 54656");
    expect(payload.text).toContain("How they heard about us: Google search");
    expect(payload.text).toContain(
      "Attribution: utm_source=google, utm_medium=cpc"
    );
    expect(payload.text).not.toContain("evil");
    expect(payload.text).toContain("Project photos: —");
    expect(payload.html).toContain("Jane &lt;Smith&gt; &amp; Sons");
    expect(payload.html).not.toContain("<Smith>");
    expect(payload.html).toContain("About 600 sq ft.<br>Bare concrete.");
    expect(JSON.stringify(payload)).not.toContain(PASSWORD);
    expect(payload.attachments).toBeUndefined();
  });

  it("honors a comma-separated recipient list and a STARTTLS port", async () => {
    process.env.SMTP_HOST = "smtp.example.com";
    process.env.SMTP_PORT = "587";
    process.env.LEAD_EMAIL_TO = " owner@example.com, office@example.com, ";

    const res = await POST(quoteRequest(validFields(), "203.0.113.11"));

    expect(res.status).toBe(200);
    expect(createTransport).toHaveBeenCalledWith({
      host: "smtp.example.com",
      port: 587,
      secure: false,
      auth: { user: SENDER, pass: PASSWORD },
    });
    expect(sendMail.mock.calls[0][0].to).toEqual([
      "owner@example.com",
      "office@example.com",
    ]);
    expect(sendMail.mock.calls[0][0].from).toBe(SENDER);
  });

  it("drops a filled honeypot without sending", async () => {
    const res = await POST(
      quoteRequest({ ...validFields(), website: "http://spam.test" }, "203.0.113.12")
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(sendMail).not.toHaveBeenCalled();
    expect(createTransport).not.toHaveBeenCalled();
  });

  it("rejects a missing required field", async () => {
    const fields = validFields();
    delete (fields as Partial<typeof fields>).phone;
    const res = await POST(quoteRequest(fields, "203.0.113.13"));

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "Missing required fields" });
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("rejects whitespace-only required fields and an invalid email", async () => {
    const blank = await POST(
      quoteRequest(validFields({ name: "   " }), "203.0.113.14")
    );
    expect(blank.status).toBe(400);
    expect(await blank.json()).toEqual({ error: "Missing required fields" });

    const email = await POST(
      quoteRequest(validFields({ email: "not-an-email" }), "203.0.113.15")
    );
    expect(email.status).toBe(400);
    expect(await email.json()).toEqual({ error: "Invalid email" });
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("rejects an oversized field", async () => {
    const res = await POST(
      quoteRequest(validFields({ name: "A".repeat(201) }), "203.0.113.16")
    );

    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "A field is too long" });
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("still sends when attribution JSON is malformed", async () => {
    const res = await POST(
      quoteRequest(validFields({ attribution: "{nope" }), "203.0.113.17")
    );

    expect(res.status).toBe(200);
    expect(sendMail.mock.calls[0][0].text).toContain("Attribution: —");
  });

  it("omits a page URL that is not http(s)", async () => {
    const res = await POST(
      quoteRequest(
        validFields({ pageUrl: "javascript:alert(1)" }),
        "203.0.113.18"
      )
    );

    expect(res.status).toBe(200);
    const payload = sendMail.mock.calls[0][0];
    expect(payload.text).toContain("Page: —");
    expect(payload.html).not.toContain("javascript:");
  });

  it("attaches images and names files that were left off", async () => {
    const res = await POST(
      quoteRequest(validFields(), "203.0.113.19", (form) => {
        form.append(
          "photos",
          new File([Buffer.from("fake-image")], "garage floor.jpg", {
            type: "image/jpeg",
          })
        );
        form.append(
          "photos",
          new File(["hello"], "notes.txt", { type: "text/plain" })
        );
      })
    );

    expect(res.status).toBe(200);
    const payload = sendMail.mock.calls[0][0];
    expect(payload.attachments).toEqual([
      {
        filename: "garage floor.jpg",
        content: Buffer.from("fake-image"),
        contentType: "image/jpeg",
      },
    ]);
    expect(payload.text).toContain("Project photos: garage floor.jpg");
    expect(payload.text).toContain(
      "Photo not attached (not an image): notes.txt"
    );
  });

  it("returns 502 when SMTP refuses the message", async () => {
    sendMail.mockRejectedValueOnce(new Error("connection refused"));
    const res = await POST(quoteRequest(validFields(), "203.0.113.20"));

    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: "Unable to send quote request" });
  });

  it("does not send when SMTP credentials or recipients are unusable", async () => {
    delete process.env.SMTP_PASS;
    const missingPass = await POST(
      quoteRequest(validFields(), "203.0.113.21")
    );
    expect(missingPass.status).toBe(502);
    expect(createTransport).not.toHaveBeenCalled();

    process.env.SMTP_PASS = PASSWORD;
    process.env.LEAD_EMAIL_TO = "owner@example.com, not-an-email";
    const badList = await POST(quoteRequest(validFields(), "203.0.113.22"));
    expect(badList.status).toBe(502);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("rate limits the sixth submission from the same address", async () => {
    const ip = "198.51.100.20";
    for (let i = 0; i < 5; i += 1) {
      const res = await POST(quoteRequest(validFields(), ip));
      expect(res.status).toBe(200);
    }
    const blocked = await POST(quoteRequest(validFields(), ip));
    expect(blocked.status).toBe(429);
    expect(await blocked.json()).toEqual({ error: "Too many requests" });
    expect(sendMail).toHaveBeenCalledTimes(5);
  });
});
