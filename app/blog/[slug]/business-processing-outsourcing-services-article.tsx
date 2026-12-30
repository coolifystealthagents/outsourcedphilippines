import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import { JsonLd } from '../../components';
import { EditorialArticle, slugifyHeading } from '../../editorial';
import type { EditorialSidebarData, TocItem } from '../../editorial-toc';

const SITE = 'https://outsourcedphilippines.com';
const SLUG = 'business-processing-outsourcing-services';
const TITLE = 'Business Processing Outsourcing Services';
const DESCRIPTION = 'An insightful guide to business processing outsourcing services, detailing service types, evaluation criteria, and practical advice for selecting the best BPO companies.';
const PUBLISHED = '2026-12-30';
const HERO = '/thumbnails/december-30/business-processing-outsourcing-services.png';

type Block =
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'table'; headers: string[]; rows: string[][] }
  | { kind: 'subheading'; text: string };

type ArticleSection = { id: string; heading: string; blocks: Block[] };

function safeHref(value: string) {
  const href = value.trim();
  if (href.startsWith('/') || href.startsWith('#')) return href;
  try {
    const url = new URL(href);
    return url.protocol === 'http:' || url.protocol === 'https:' ? href : null;
  } catch {
    return null;
  }
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
    if (match[3]) {
      nodes.push(<strong key={`b-${match.index}`}>{match[3]}</strong>);
    } else {
      const href = safeHref(match[2]);
      nodes.push(href
        ? <a href={href} rel={href.startsWith('/') || href.startsWith('#') ? undefined : 'noreferrer'} key={`a-${match.index}`}>{match[1]}</a>
        : match[0]);
    }
    cursor = pattern.lastIndex;
  }
  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}

function parseTable(block: string): { headers: string[]; rows: string[][] } | null {
  const lines = block.split('\n').map((line) => line.trim()).filter((line) => line.startsWith('|'));
  if (lines.length < 2) return null;
  const cells = (line: string) => line.replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
  const headers = cells(lines[0]);
  const rows = lines.slice(1)
    .filter((line) => !/^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/.test(line))
    .map(cells);
  if (!headers.length || rows.some((row) => row.length !== headers.length)) return null;
  return { headers, rows };
}

function parseArticle(markdown: string): { intro: string[]; sections: ArticleSection[] } {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, '');
  const blocks = body.split(/\n\n+/).map((part) => part.trim()).filter(Boolean);
  const intro: string[] = [];
  const sections: ArticleSection[] = [];
  const used = new Set<string>();
  let current: ArticleSection | null = null;

  for (const block of blocks) {
    if (block.startsWith('# ')) continue;
    if (/^Published:/i.test(block)) continue;
    if (block.startsWith('## ')) {
      const heading = block.slice(3).trim();
      const base = slugifyHeading(heading) || 'section';
      let id = base;
      let count = 2;
      while (used.has(id)) id = `${base}-${count++}`;
      used.add(id);
      current = { id, heading, blocks: [] };
      sections.push(current);
      continue;
    }
    if (block.startsWith('### ')) {
      if (!current) continue;
      const text = block.slice(4).trim();
      current.blocks.push({ kind: 'subheading', text });
      continue;
    }
    if (block.startsWith('|')) {
      const table = parseTable(block);
      if (table && current) {
        current.blocks.push({ kind: 'table', headers: table.headers, rows: table.rows });
        continue;
      }
    }
    if (block.startsWith('- ')) {
      if (!current) continue;
      current.blocks.push({ kind: 'list', items: block.split('\n').map((line) => line.replace(/^-\s+/, '').trim()).filter(Boolean) });
      continue;
    }
    if (!current) {
      intro.push(block);
      continue;
    }
    current.blocks.push({ kind: 'paragraph', text: block });
  }
  return { intro, sections };
}

function ArticleBanner({ variant }: { variant: 'top' | 'middle' | 'bottom' }) {
  const copy = variant === 'top'
    ? { title: 'Hand off one clear process', body: 'Start with a few tasks, named owners, and a short daily check.', cta: 'Talk to our team' }
    : variant === 'middle'
      ? { title: 'Compare BPO partners on fit and controls', body: 'Check tasks, access, and review steps before you sign.', cta: 'Plan a scope' }
      : { title: 'Build a small first handoff', body: 'Share the tasks, tools, and first sample you want covered.', cta: 'Start a brief' };
  return (
    <div className="article-banner-shell" data-article-banner={variant}>
      <div>
        <p className="article-banner-kicker">Business process outsourcing</p>
        <p className="article-banner-title">{copy.title}</p>
        <p className="article-banner-copy">{copy.body}</p>
      </div>
      <a className="article-banner-cta" data-banner-cta href={`/contact-us?topic=business-processing-outsourcing-services&placement=${variant}`}>{copy.cta}</a>
    </div>
  );
}

function renderBlock(block: Block, key: string, headingIndex: number) {
  if (block.kind === 'subheading') {
    const id = `faq-${slugifyHeading(block.text) || headingIndex}`;
    return <h3 id={id} key={key}>{renderInline(block.text)}</h3>;
  }
  if (block.kind === 'list') {
    return <ul key={key}>{block.items.map((item, index) => <li key={index}>{renderInline(item)}</li>)}</ul>;
  }
  if (block.kind === 'table') {
    return (
      <div className="article-table-wrap" key={key}>
        <table className="article-table">
          <thead>
            <tr>{block.headers.map((header, index) => <th scope="col" key={index}>{renderInline(header)}</th>)}</tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderInline(cell)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return <p key={key}>{renderInline(block.text)}</p>;
}

export function BusinessProcessingOutsourcingServicesArticle() {
  const markdown = fs.readFileSync(path.join(process.cwd(), 'content', 'blog', `${SLUG}.md`), 'utf8');
  const { intro, sections } = parseArticle(markdown);
  const toc: TocItem[] = sections.filter((section) => !/^references$/i.test(section.heading)).map((section) => ({ id: section.id, label: section.heading }));
  const sourcesSection = sections.find((section) => /^references$/i.test(section.heading));
  const middleIndex = 2;

  const sidebar: EditorialSidebarData = {
    service: { href: '/services/operations-support', label: 'Operations support' },
    resources: [
      { href: '/blog/business-process-outsourcing', label: 'Business process outsourcing' },
      { href: '/blog/offshore-staffing-agency', label: 'Offshore staffing agency' },
    ],
    sources: { href: `#${sourcesSection?.id || 'references'}`, label: 'Check the article sources' },
    cta: { href: '/contact-us?topic=business-processing-outsourcing-services', label: 'Plan a scope' },
  };

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    mainEntityOfPage: `${SITE}/blog/${SLUG}`,
    image: `${SITE}${HERO}`,
    publisher: { '@type': 'Organization', name: 'Outsourced Philippines', url: SITE },
    citation: [
      'https://www.ibm.com/think/topics/business-process-outsourcing',
      'https://ibpap.org/',
      'https://wowremoteteams.com/glossary-term/business-process-outsourcing-bpo/',
      'https://www.managedoutsource.com/blog/different-types-business-process-outsourcing/',
      'https://www.companionlink.com/blog/2026/10/best-bpo-companies-for-outsourcing-a-practical-guide-for-us-businesses/',
      'https://www.invensis.net/case-studies',
      'https://www.concentrix.com/case-studies/',
      'https://outsourcedphilippines.com/services/real-estate-administration',
    ],
  };

  return (
    <EditorialArticle
      family="Blog"
      title={TITLE}
      dek={DESCRIPTION}
      slug={SLUG}
      published={PUBLISHED}
      readMinutes={5}
      hero={HERO}
      heroAlt="Business Processing Outsourcing Services"
      sections={toc}
      sidebar={sidebar}
      schema={<JsonLd data={schema} />}
    >
      <div className="article-body">
        <section aria-label="Introduction">
          {intro.map((paragraph, index) => <p key={`intro-${index}`} className={index === 0 ? 'article-intro' : undefined}>{renderInline(paragraph)}</p>)}
        </section>
        <ArticleBanner variant="top" />
        {sections.map((section, index) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.heading}</h2>
            {section.blocks.map((block, blockIndex) => renderBlock(block, `${section.id}-${blockIndex}`, blockIndex))}
            {index === middleIndex && <ArticleBanner variant="middle" />}
          </section>
        ))}
        <ArticleBanner variant="bottom" />
      </div>
    </EditorialArticle>
  );
}
