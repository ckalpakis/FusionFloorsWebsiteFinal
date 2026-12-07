import Link from "next/link";
import { type ReactNode } from "react";

const TOKEN = /(\*\*([^*]+)\*\*)|(\[([^\]]+)\]\((\/[^)\s]*)\))/g;

/** Bold lead-ins and internal [label](/path) links inside blog and FAQ copy. */
export class InlineMarkup {
  static nodes(text: string, linkClassName: string): ReactNode[] {
    const pattern = new RegExp(TOKEN.source, "g");
    const nodes: ReactNode[] = [];
    let cursor = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
      if (match[2] !== undefined) {
        nodes.push(<strong key={`b-${match.index}`}>{match[2]}</strong>);
      } else {
        const href = match[5];
        nodes.push(
          <Link
            key={`a-${match.index}-${href}`}
            href={href}
            className={linkClassName}
          >
            {match[4]}
          </Link>,
        );
      }
      cursor = match.index + match[0].length;
    }
    if (cursor < text.length) nodes.push(text.slice(cursor));
    return nodes;
  }

  static plain(text: string): string {
    return text
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
  }
}
