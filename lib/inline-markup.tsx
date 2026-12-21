import Link from "next/link";
import { type ReactNode } from "react";

const TOKEN = /(\*\*([^*]+)\*\*)|(\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\))/g;

type MarkupSeg =
  | { kind: "text"; value: string }
  | { kind: "bold"; value: string }
  | { kind: "link"; label: string; href: string };

/** Bold lead-ins plus internal [label](/path) and external [label](https://...) links. */
export class InlineMarkup {
  static readonly lightLink = "text-accent-ink underline underline-offset-2";
  static readonly darkLink = "text-accent underline underline-offset-2 hover:text-paper";

  static nodes(text: string, linkClassName: string): ReactNode[] {
    const segs = InlineMarkup.segments(text);
    const nodes: ReactNode[] = [];
    segs.forEach((seg, index) => {
      if (seg.kind === "text") {
        InlineMarkup.pushText(nodes, seg.value, index);
        return;
      }
      if (seg.kind === "bold") {
        nodes.push(<strong key={`b-${index}`}>{seg.value}</strong>);
        return;
      }
      if (seg.href.startsWith("https://")) {
        nodes.push(
          <a key={`a-${index}-${seg.href}`} href={seg.href} className={linkClassName}>
            {seg.label}
          </a>,
        );
        return;
      }
      nodes.push(
        <Link key={`a-${index}-${seg.href}`} href={seg.href} className={linkClassName}>
          {seg.label}
        </Link>,
      );
    });
    return nodes;
  }

  // Split markup, then pull punctuation that sits against a link into that
  // link and peel boundary spaces into their own nodes. The SEO crawler
  // joins text nodes with a space and drops whitespace-only nodes, so this
  // keeps the joined visible sentence identical to InlineMarkup.plain.
  private static segments(text: string): MarkupSeg[] {
    const pattern = new RegExp(TOKEN.source, "g");
    const segs: MarkupSeg[] = [];
    let cursor = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > cursor) segs.push({ kind: "text", value: text.slice(cursor, match.index) });
      if (match[2] !== undefined) segs.push({ kind: "bold", value: match[2] });
      else segs.push({ kind: "link", label: match[4], href: match[5] });
      cursor = match.index + match[0].length;
    }
    if (cursor < text.length) segs.push({ kind: "text", value: text.slice(cursor) });

    for (let i = 0; i < segs.length - 1; i++) {
      const current = segs[i];
      const next = segs[i + 1];
      if (current.kind !== "link" || next.kind !== "text") continue;
      const punct = next.value.match(/^([.,;:!?]+)/);
      if (!punct) continue;
      current.label += punct[1];
      next.value = next.value.slice(punct[1].length);
    }
    return segs;
  }

  private static pushText(nodes: ReactNode[], value: string, index: number) {
    const parts = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!parts) return;
    const [, leading, body, trailing] = parts;
    if (leading) nodes.push(leading);
    if (body) nodes.push(<span key={`t-${index}`}>{body}</span>);
    if (trailing) nodes.push(trailing);
  }

  static plain(text: string): string {
    return text
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g, "$1");
  }
}
