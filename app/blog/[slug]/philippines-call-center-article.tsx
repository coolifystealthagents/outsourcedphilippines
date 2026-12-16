import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import { JsonLd } from '../../components';
import { EditorialArticle, slugifyHeading } from '../../editorial';
import type { EditorialSidebarData, TocItem } from '../../editorial-toc';

const SITE = 'https://outsourcedphilippines.com';
const SLUG = 'philippines-call-center';
const TITLE = 'Philippines Call Center Industry';
const DESCRIPTION = 'Explore philippines call center with practical steps, examples, and checks for deciding how to apply it to your workflow.';
const PUBLISHED = '2026-12-16';
const HERO = '/thumbnails/december-16/philippines-call-center.png';

type Block =
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[] }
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

function parseArticle(markdown: string): { intro: string[]; sections: ArticleSection[] } {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, '');
  const blocks = body.split(/\n\n+/).map((part) => part.trim()).filter(Boolean);
  const intro: string[] = [];
  const sections: ArticleSection[] = [];
  const used = new Set<string>();
  let current: ArticleSection | null = null;
  let subIndex = 0;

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
    subIndex += 1;
  }
  void subIndex;
  return { intro, sections };
}

function ArticleBanner({ variant }: { variant: 'top' | 'middle' | 'bottom' }) {
  const copy = variant === 'top'
    ? { title: 'Plan one clear support queue', body: 'Start with one queue, named owners, and a short daily check.', cta: 'Talk to our team' }
    : variant === 'middle'
      ? { title: 'Compare centers on fit and controls', body: 'Check tasks, data access, and quality checks before you sign.', cta: 'Scope a support role' }
      : { title: 'Build a small first handoff', body: 'Share the tasks, tools, and review sample you want covered.', cta: 'Start a role brief' };
  return (
    <div className="article-banner-shell" data-article-banner={variant}>
      <div>
        <p className="article-banner-kicker">Philippines staffing</p>
        <p className="article-banner-title">{copy.title}</p>
        <p className="article-banner-copy">{copy.body}</p>
      </div>
      <a className="article-banner-cta" data-banner-cta href={`/contact-us?topic=call-center-role&placement=${variant}`}>{copy.cta}</a>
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
  return <p key={key}>{renderInline(block.text)}</p>;
}

export function PhilippinesCallCenterArticle() {
  const markdown = fs.readFileSync(path.join(process.cwd(), 'content', 'blog', `${SLUG}.md`), 'utf8');
  const { intro, sections } = parseArticle(markdown);
  const toc: TocItem[] = sections.map((section) => ({ id: section.id, label: section.heading }));
  const sourcesSection = sections.find((section) => /facts come from/i.test(section.heading));
  const middleIndex = 2;

  const sidebar: EditorialSidebarData = {
    service: { href: '/services/executive-administration', label: 'Executive administration support' },
    resources: [
      { href: '/blog/bpo-industry-in-philippines', label: 'BPO industry in the Philippines' },
      { href: '/blog/philippines-virtual-assistant-calendar-management', label: 'Calendar management checklist' },
    ],
    sources: { href: `#${sourcesSection?.id || 'where-these-facts-come-from'}`, label: 'Check the IBPAP and firm sources' },
    cta: { href: '/contact-us?topic=call-center-role', label: 'Plan a support role' },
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
      'https://ibpap.org/',
      'https://www.ibpap.org/about-us',
      'https://www.ibpap.org/investors',
      'https://philippinecallcenter.com/top-call-centers-in-the-philippines-a-2024-overview/',
      'https://www.accenture.com/ph-en',
      'https://www.concentrix.com/',
      'https://www.tp.com/',
      'https://unity-connect.com/our-resources/blog/offshore-call-center-meaning/',
      'https://supportzebra.com/blog/call-center-history-in-the-philippines-support-zebra',
    ],
  };

  return (
    <EditorialArticle
      family="Blog"
      title={TITLE}
      dek={DESCRIPTION}
      slug={SLUG}
      published={PUBLISHED}
      readMinutes={4}
      hero={HERO}
      heroAlt="Philippines Call Center Industry"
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
