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
 * lists, pipe tables, `**bold**`, `*italic*` / `_italic_` (Prettier rewrites
 * the first into the second) and `[text](href)` links.
 *
 * `[PREENCHER: …]` markers (fields the operator still has to fill in) are
 * rendered highlighted, so a page published before they are filled is
 * visibly incomplete instead of silently wrong.
 *
 * Parsing and rendering are separate steps: the parser gives every block,
 * row, cell and item a stable id derived from its position in the source, so
 * no React key comes from an array index.
 */

// ---------------------------------------------------------------------------
// Inline
// ---------------------------------------------------------------------------

const INLINE =
  /(?<placeholder>\[PREENCHER[^\]]*\])|\*\*(?<bold>.+?)\*\*|\*(?<star>.+?)\*|(?<!\w)_(?<underscore>.+?)_(?!\w)|\[(?<text>[^\]]+)\]\((?<href>[^)]+)\)/g;

type Groups = Record<string, string>;

const LINK_CLASS = "text-primary-text underline";

const renderLink = (key: string, text: string, href: string) =>
  href.startsWith("/") ? (
    <Link key={key} to={href} className={LINK_CLASS}>
      {text}
    </Link>
  ) : (
    <a
      key={key}
      href={href}
      className={LINK_CLASS}
      target="_blank"
      rel="noreferrer"
    >
      {text}
    </a>
  );

const renderPlaceholder = (key: string, text: string) => (
  <mark
    key={key}
    data-testid="legal-placeholder"
    className="rounded bg-accent px-1 font-semibold text-accent-foreground"
  >
    {text}
  </mark>
);

export const renderInline = (
  text: string,
  keyPrefix = "i",
): React.ReactNode[] => {
  // One renderer per INLINE alternative, keyed by the group that alternative
  // captures; the first group a match sets says which alternative it was.
  const renderers: Record<string, (key: string, g: Groups) => React.ReactNode> =
    {
      placeholder: (key, g) => renderPlaceholder(key, g.placeholder),
      bold: (key, g) => <strong key={key}>{renderInline(g.bold, key)}</strong>,
      star: (key, g) => <em key={key}>{renderInline(g.star, key)}</em>,
      underscore: (key, g) => (
        <em key={key}>{renderInline(g.underscore, key)}</em>
      ),
      text: (key, g) => renderLink(key, g.text, g.href),
    };
  const renderToken = (match: RegExpMatchArray, key: string) => {
    // INLINE has named groups only, so `groups` is always set.
    const groups = match.groups as Groups;
    const kind = Object.keys(renderers).find(
      (name) => groups[name] !== undefined,
    ) as string;
    return renderers[kind](key, groups);
  };

  const nodes: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    // `matchAll` always sets `index`.
    const start = match.index as number;
    if (start > last) nodes.push(text.slice(last, start));
    nodes.push(renderToken(match, `${keyPrefix}-${String(start)}`));
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
};

// ---------------------------------------------------------------------------
// Blocks
// ---------------------------------------------------------------------------

interface Item {
  id: string;
  text: string;
}
interface Row {
  id: string;
  cells: Item[];
}

type Block =
  | { kind: "heading"; id: string; level: number; text: string }
  | { kind: "paragraph"; id: string; text: string }
  | { kind: "list"; id: string; ordered: boolean; items: Item[] }
  | { kind: "table"; id: string; head: Row; body: Row[] };

const HEADING = /^(#{1,3})\s+(.*)$/;
const BULLET = /^[-*]\s+/;
const ORDERED = /^\d+\.\s+/;
const BLOCK_START = /^(#{1,3}\s|\||[-*]\s|\d+\.\s)/;
const TABLE_SEPARATOR = /^\|?\s*:?-{3,}/;

const toRow = (line: string, id: string): Row => ({
  id,
  cells: line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell, column) => ({
      id: `${id}c${String(column)}`,
      text: cell.trim(),
    })),
});

/** The index just past the run of lines, from `start`, that pass `test`. */
const runEnd = (
  lines: string[],
  start: number,
  test: (line: string) => boolean,
): number => {
  let end = start;
  while (end < lines.length && test(lines[end].trim())) end++;
  return end;
};

const parseTable = (lines: string[], start: number) => {
  const end = runEnd(lines, start, (l) => l.startsWith("|"));
  const rows: Row[] = [];
  for (let n = start; n < end; n++) {
    if (n === start || !TABLE_SEPARATOR.test(lines[n].trim())) {
      rows.push(toRow(lines[n], `r${String(n)}`));
    }
  }
  const [head, ...body] = rows;
  const block: Block = { kind: "table", id: `b${String(start)}`, head, body };
  return { block, next: end };
};

const parseList = (lines: string[], start: number, ordered: boolean) => {
  const pattern = ordered ? ORDERED : BULLET;
  const end = runEnd(lines, start, (l) => pattern.test(l));
  const items: Item[] = [];
  for (let n = start; n < end; n++) {
    items.push({
      id: `l${String(n)}`,
      text: lines[n].trim().replace(pattern, ""),
    });
  }
  const block: Block = {
    kind: "list",
    id: `b${String(start)}`,
    ordered,
    items,
  };
  return { block, next: end };
};

const parseParagraph = (lines: string[], start: number) => {
  const end = Math.max(
    start + 1,
    runEnd(lines, start, (l) => l !== "" && !BLOCK_START.test(l)),
  );
  const text = lines
    .slice(start, end)
    .map((l) => l.trim())
    .join(" ");
  const block: Block = { kind: "paragraph", id: `b${String(start)}`, text };
  return { block, next: end };
};

const parseBlock = (
  lines: string[],
  start: number,
): { block: Block; next: number } => {
  const line = lines[start].trim();
  const heading = HEADING.exec(line);
  if (heading) {
    const block: Block = {
      kind: "heading",
      id: `b${String(start)}`,
      level: heading[1].length,
      text: heading[2],
    };
    return { block, next: start + 1 };
  }
  if (line.startsWith("|")) return parseTable(lines, start);
  if (ORDERED.test(line)) return parseList(lines, start, true);
  if (BULLET.test(line)) return parseList(lines, start, false);
  return parseParagraph(lines, start);
};

export const parseMarkdown = (source: string): Block[] => {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    if (lines[i].trim() === "") {
      i++;
    } else {
      const { block, next } = parseBlock(lines, i);
      blocks.push(block);
      i = next;
    }
  }
  return blocks;
};

const HEADING_TAGS = { 1: "h1", 2: "h2", 3: "h3" } as const;
const HEADING_CLASS = {
  1: "text-2xl font-bold text-foreground mb-4",
  2: "text-lg font-semibold text-foreground mt-8 mb-3",
  3: "text-base font-semibold text-foreground mt-5 mb-2",
} as const;

const renderHeading = (block: Extract<Block, { kind: "heading" }>) => {
  const level = block.level as 1 | 2 | 3;
  const Tag = HEADING_TAGS[level];
  return (
    <Tag key={block.id} className={HEADING_CLASS[level]}>
      {renderInline(block.text, block.id)}
    </Tag>
  );
};

const renderCells = (row: Row, header: boolean) =>
  row.cells.map((cell) =>
    header ? (
      <th
        key={cell.id}
        className="border border-border bg-muted px-3 py-2 text-left font-semibold"
      >
        {renderInline(cell.text, cell.id)}
      </th>
    ) : (
      <td key={cell.id} className="border border-border px-3 py-2 align-top">
        {renderInline(cell.text, cell.id)}
      </td>
    ),
  );

const renderTable = (block: Extract<Block, { kind: "table" }>) => (
  <div key={block.id} className="my-4 overflow-x-auto">
    <table className="w-full border-collapse text-sm">
      <thead>
        <tr>{renderCells(block.head, true)}</tr>
      </thead>
      <tbody>
        {block.body.map((row) => (
          <tr key={row.id}>{renderCells(row, false)}</tr>
        ))}
      </tbody>
    </table>
  </div>
);

const renderList = (block: Extract<Block, { kind: "list" }>) => {
  const children = block.items.map((item) => (
    <li key={item.id}>{renderInline(item.text, item.id)}</li>
  ));
  return block.ordered ? (
    <ol key={block.id} className="list-decimal pl-6 my-3 space-y-1">
      {children}
    </ol>
  ) : (
    <ul key={block.id} className="list-disc pl-6 my-3 space-y-1">
      {children}
    </ul>
  );
};

const renderBlock = (block: Block): React.ReactNode => {
  switch (block.kind) {
    case "heading":
      return renderHeading(block);
    case "table":
      return renderTable(block);
    case "list":
      return renderList(block);
    default:
      return (
        <p key={block.id} className="my-3 leading-relaxed">
          {renderInline(block.text, block.id)}
        </p>
      );
  }
};

export const renderMarkdown = (source: string): React.ReactNode[] =>
  parseMarkdown(source).map(renderBlock);
