import type React from "react";
import { Link } from "react-router-dom";

/**
 * A deliberately tiny Markdown renderer for the two legal documents.
 *
 * The documents live as `.md` files beside this module so a lawyer can review
 * and edit them as plain text, and so the text the app shows is byte for byte
 * the text that was reviewed. Pulling in a full Markdown library for two
 * static pages was not worth a new dependency, so this handles exactly the
 * subset the documents use: `#`/`##`/`###` headings, paragraphs, `-` and `1.`
 * lists, pipe tables, `**bold**`, `*italic*` / `_italic_` (Prettier rewrites the first into
 * the second) and `[text](href)` links.
 *
 * `[PREENCHER: …]` markers (fields the operator still has to fill in) are
 * rendered highlighted, so a page published before they are filled is
 * visibly incomplete instead of silently wrong.
 */

const INLINE =
  /(\[PREENCHER[^\]]*\])|\*\*(.+?)\*\*|\*(.+?)\*|(?<!\w)_(.+?)_(?!\w)|\[([^\]]+)\]\(([^)]+)\)/g;

export function renderInline(text: string, keyPrefix = "i"): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const key = `${keyPrefix}-${index++}`;
    const [, placeholder, bold, starItalic, underscoreItalic, linkText, href] =
      match;
    const italic = starItalic ?? underscoreItalic;
    if (placeholder) {
      nodes.push(
        <mark
          key={key}
          data-testid="legal-placeholder"
          className="rounded bg-accent px-1 font-semibold text-accent-foreground"
        >
          {placeholder}
        </mark>,
      );
    } else if (bold !== undefined) {
      nodes.push(<strong key={key}>{renderInline(bold, key)}</strong>);
    } else if (italic !== undefined) {
      nodes.push(<em key={key}>{renderInline(italic, key)}</em>);
    } else if (linkText !== undefined && href !== undefined) {
      nodes.push(
        href.startsWith("/") ? (
          <Link key={key} to={href} className="text-primary-text underline">
            {linkText}
          </Link>
        ) : (
          <a
            key={key}
            href={href}
            className="text-primary-text underline"
            target="_blank"
            rel="noreferrer"
          >
            {linkText}
          </a>
        ),
      );
    }
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

const splitRow = (line: string): string[] =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());

const isTableSeparator = (line: string) => /^\|?\s*:?-{3,}/.test(line.trim());

export function renderMarkdown(source: string): React.ReactNode[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === "") {
      i++;
      continue;
    }

    const heading = /^(#{1,3})\s+(.*)$/.exec(trimmed);
    if (heading) {
      const level = heading[1].length;
      const content = renderInline(heading[2], `h${key}`);
      if (level === 1) {
        blocks.push(
          <h1 key={key++} className="text-2xl font-bold text-foreground mb-4">
            {content}
          </h1>,
        );
      } else if (level === 2) {
        blocks.push(
          <h2
            key={key++}
            className="text-lg font-semibold text-foreground mt-8 mb-3"
          >
            {content}
          </h2>,
        );
      } else {
        blocks.push(
          <h3
            key={key++}
            className="text-base font-semibold text-foreground mt-5 mb-2"
          >
            {content}
          </h3>,
        );
      }
      i++;
      continue;
    }

    if (trimmed.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i]);
        i++;
      }
      const [head, ...rest] = rows;
      const body = rest.filter((row) => !isTableSeparator(row));
      const tableKey = key++;
      blocks.push(
        <div key={tableKey} className="my-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                {splitRow(head).map((cell, c) => (
                  <th
                    key={c}
                    className="border border-border bg-muted px-3 py-2 text-left font-semibold"
                  >
                    {renderInline(cell, `t${tableKey}-h${c}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, r) => (
                <tr key={r}>
                  {splitRow(row).map((cell, c) => (
                    <td
                      key={c}
                      className="border border-border px-3 py-2 align-top"
                    >
                      {renderInline(cell, `t${tableKey}-${r}-${c}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    const bullet = /^[-*]\s+/;
    const ordered = /^\d+\.\s+/;
    if (bullet.test(trimmed) || ordered.test(trimmed)) {
      const isOrdered = ordered.test(trimmed);
      const pattern = isOrdered ? ordered : bullet;
      const items: string[] = [];
      while (i < lines.length && pattern.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(pattern, ""));
        i++;
      }
      const listKey = key++;
      const children = items.map((item, n) => (
        <li key={n}>{renderInline(item, `l${listKey}-${n}`)}</li>
      ));
      blocks.push(
        isOrdered ? (
          <ol key={listKey} className="list-decimal pl-6 my-3 space-y-1">
            {children}
          </ol>
        ) : (
          <ul key={listKey} className="list-disc pl-6 my-3 space-y-1">
            {children}
          </ul>
        ),
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,3}\s|\||[-*]\s|\d+\.\s)/.test(lines[i].trim())
    ) {
      paragraph.push(lines[i].trim());
      i++;
    }
    const paragraphKey = key++;
    blocks.push(
      <p key={paragraphKey} className="my-3 leading-relaxed">
        {renderInline(paragraph.join(" "), `p${paragraphKey}`)}
      </p>,
    );
  }

  return blocks;
}
