import fs from 'node:fs';
import path from 'node:path';
import type { ReactNode } from 'react';
import { JsonLd } from '../../components';
import { EditorialArticle, slugifyHeading } from '../../editorial';
import type { EditorialSidebarData, TocItem } from '../../editorial-toc';

const SITE = 'https://outsourcedphilippines.com';
const SLUG = 'business-process-outsourcing';
const TITLE = 'Business Process Outsourcing';
const DESCRIPTION = 'A comprehensive overview of business process outsourcing, highlighting its services, industry applications, benefits, and guidance on choosing the right provider.';
const PUBLISHED = '2026-12-29';
const HERO = '/thumbnails/december-19/business-process-outsourcing.png';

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
      <a className="article-banner-cta" data-banner-cta href={`/contact-us?topic=business-process-outsourcing&placement=${variant}`}>{copy.cta}</a>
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

export function BusinessProcessOutsourcingArticle() {
  const markdown = fs.readFileSync(path.join(process.cwd(), 'content', 'blog', `${SLUG}.md`), 'utf8');
  const { intro, sections } = parseArticle(markdown);
  const toc: TocItem[] = sections.filter((section) => !/^references$/i.test(section.heading)).map((section) => ({ id: section.id, label: section.heading }));
  const sourcesSection = sections.find((section) => /^references$/i.test(section.heading));
  const middleIndex = 2;

  const sidebar: EditorialSidebarData = {
    service: { href: '/services/executive-administration', label: 'Executive administration support' },
    resources: [
      { href: '/blog/bpo-industry-in-philippines', label: 'BPO industry in the Philippines' },
      { href: '/blog/offshore-staffing-agency', label: 'Offshore staffing agency' },
    ],
    sources: { href: `#${sourcesSection?.id || 'references'}`, label: 'Check the article sources' },
    cta: { href: '/contact-us?topic=business-process-outsourcing', label: 'Plan a scope' },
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
      'https://www.peakoutsourcing.com/blog/what-are-business-process-outsourcing-services/',
      'https://digitalmindsbpo.com/blog/business-process-outsourcing/',
      'https://doxatalent.com/resources/top-industries-using-bpo-services/',
      'https://outsourcedphilippines.com/services/executive-administration',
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
      heroAlt="Business Process Outsourcing"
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
