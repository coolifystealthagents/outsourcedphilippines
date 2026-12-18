import ScopeExample from "../ScopeExample";
import editorialRecords from "../editorial-content.json";
import serviceReviews from "../service-reviews.json";
import directory from "../service-directory-data.json";
import "../individual-service.css";
import { briefContent } from "../brief-content";
import { publishedServiceMetadata, publishedServiceSlugs, serviceBriefs } from "../published-service-data";
const fieldPhotos: Record<string,[string,string]> = {"executive-administration": ["/design-photography/8133880.webp", "a woman in black blazer holding a notebook"], "ecommerce-operations": ["/design-photography/7857553.webp", "woman standing next to a desk with a laptop and cardboard boxes and writing on paper"], "real-estate-administration": ["/design-photography/7652176.webp", "a group of people having a meeting in the office"], "healthcare-administration": ["/design-photography/8867185.webp", "Support specialists working at their computers"], "legal-administrative-support": ["/design-photography/9052297.webp", "woman holding a notebook and talking"], "bookkeeping-support": ["/design-photography/35029019.webp", "business desk with financial documents and cash"], "customer-experience": ["/design-photography/8867267.webp", "call center agent working"], "digital-marketing-operations": ["/design-photography/5710191.webp", "concentrated asian women working on laptop in cafe"], "sales-development-support": ["/design-photography/7163386.webp", "employees using a laptop in the office"], "project-coordination": ["/design-photography/7693730.webp", "group of men and women looking at a laptop and working together"], "operations-support": ["/design-photography/3931504.webp", "diverse business team working on laptop in modern office"]};
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Footer, Header, JsonLd } from '../../components';
import { fleetServices } from '../../fleet-content';
import '../services.css';

type Editorial = {
  overview: string; tasks: string[]; headings: string[]; systems: string; fit: string; benefit: string;
  onboarding: string; question: string; answer: string; alt: string;
  width: number; height: number; photo?: string; photoAlt?: string; photoWidth?: number; photoHeight?: number; secondaryPhoto?: string; secondaryAlt?: string; secondaryWidth?: number; secondaryHeight?: number; secondQuestion: string; secondAnswer: string; quality: string; related: string[]; depth?: { title: string; text: string }[];
};
const editorial: Record<string, Editorial> = editorialRecords;
const reviews: Partial<Record<string, { scenario: string; evidence: string; check: string; owner: string }>> = serviceReviews;
const directoryItems = directory.flatMap(group => group.items);
const baseUrl = 'https://outsourcedphilippines.com';
const servicesUrl = `${baseUrl}/services`;
type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...new Set([...fleetServices.map(service => service.slug), ...publishedServiceSlugs])].map(slug => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const brief = serviceBriefs[slug];
  if (brief) return publishedServiceMetadata(brief, slug);
  const service = fleetServices.find((item) => item.slug === slug);
  if (!service) return {};
  const url = `${servicesUrl}/${service.slug}`;
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.summary, url, type: 'website', images: [{ url: fieldPhotos[service.slug][0], width: service.hero.width, height: service.hero.height, alt: fieldPhotos[service.slug][1] }] },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const brief = serviceBriefs[slug];
  const mapped = brief && !brief.existing ? briefContent(slug, brief) : undefined;
  const published = mapped ? brief : undefined;

  const service = published && mapped ? {
    slug,
    title: mapped.title,
    summary: published.deliverable,
    hero: { src: published.photo, alt: published.alt, width: 1000, height: 700, position: "center" },
    audience: published.intro,
    problem: published.description,
    inputs: [published.start],
    scope: mapped.scope,
    workflow: mapped.steps,
    deliverables: [published.deliverable],
    boundaries: [published.owner],
    qualityControls: ["Verify source references and handoff ownership on the first sample."],
    scenarios: mapped.examples,
    faqs: mapped.faqs,
    related: fleetServices.filter((item) => item.slug !== slug).slice(0, 3).map((item) => item.slug),
  } : fleetServices.find((item) => item.slug === slug);
  if (!service) notFound();
  const url = `${servicesUrl}/${service.slug}`;
  const content = editorial[slug];
  if (!content) notFound();
  const review = reviews[slug];
  const relatedSlugs = [...content.related, ...service.related];
  const related = [...new Set(relatedSlugs)].filter(item => item !== slug).slice(0, 3).map(item => directoryItems.find(entry => entry.path === `/services/${item}`)).filter(Boolean);
  const extra = brief?.existing ? briefContent(slug, brief) : undefined;
  const faq = [...service.faqs, ...(extra && review ? [{ question: 'Who reviews this exception?', answer: `${review.owner}. Record the source evidence and the pending decision before closing the item.` }] : []), {question: content.question, answer: content.answer}, {question: content.secondQuestion, answer: content.secondAnswer}];
  const heroPhoto = brief?.photo ?? fieldPhotos[service.slug][0];
  const photos = content.photo ? { src: content.photo, alt: content.photoAlt! } : { src: heroPhoto, alt: content.alt };
  const examplePhoto = content.secondaryPhoto ? { src: content.secondaryPhoto, alt: content.secondaryAlt!, width: content.secondaryWidth!, height: content.secondaryHeight! } : { src: heroPhoto, alt: content.alt, width: content.width, height: content.height };
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: service.title, description: service.summary, mainEntity: { '@id': `${url}#service` }, breadcrumb: { '@id': `${url}#breadcrumb` } },
      { '@type': 'Service', '@id': `${url}#service`, name: service.title, description: service.summary, url, areaServed: { '@type': 'Country', name: 'Philippines' }, provider: { '@type': 'Organization', name: 'Outsourced Philippines', url: baseUrl } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
        { '@type': 'ListItem', position: 2, name: 'Services', item: servicesUrl },
        { '@type': 'ListItem', position: 3, name: service.title, item: url },
      ] },
    ],
  };

  return <>
    <Header />
    <main className="service-system ph-service" id="main-content" data-native-service-layout={published ? "true" : undefined}>
      <JsonLd data={schema} />
      <section className="ph-hero">
        <div className="ph-shell">
          <nav className="ph-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services">Services</a></nav>
          <div className="ph-hero-grid">
            <div className="ph-hero-copy">
              <h1 className={service.title.length > 59 ? "ph-long-title" : undefined}>{service.title}</h1>
              <p>{content.overview}</p>
              <div className="ph-actions"><a className="btn lilac" href="/contact-us">Book a free discovery call</a><a className="ph-text-link" href="#scope">Explore responsibilities <span aria-hidden="true">↓</span></a></div>
            </div>
            <figure className="ph-photo-frame"><img src={photos.src} alt={photos.alt} width={content.photoWidth ?? content.width} height={content.photoHeight ?? content.height} loading="eager" fetchPriority="high" style={{ objectPosition: service.hero.position }} /></figure>
          </div>
        </div>
      </section>
      <nav className="ph-jumps" aria-label="On this page"><div className="ph-shell"><a href="#overview">Overview</a><a href="#scope">Responsibilities</a><a href="#process">Onboarding</a><a href="#checks">Quality &amp; handoff</a><a href="#example">Worked example</a><a href="#questions">FAQ</a></div></nav>
      <section id="overview" className="ph-section ph-cream">
        <div className="ph-shell ph-editorial">
          <div><h2>Where this support helps</h2>{!published && <><p>{service.problem}</p><p>{service.audience}</p></>}<p>{content.benefit}</p></div>
          <aside className="ph-feature"><h3>What your team receives</h3><ul className="ph-checklist">{service.deliverables.map(item => <li key={item}>{item}</li>)}</ul>{extra && brief && <p>{brief.deliverable}</p>}<a className="ph-light-link" href="/contact-us">Discuss your workflow <span aria-hidden="true">↗</span></a></aside>
        </div>
      </section>
      <section id="scope" className="ph-section">
        <div className="ph-shell ph-editorial ph-reverse">
          <div className="ph-heading"><h2>What you can delegate</h2><p>Assign day-to-day responsibilities with clear inputs, expected outputs and permission limits.</p>{!published && <ul className="ph-checklist ph-compact">{service.scope.map(item => <li key={item}>{item}</li>)}</ul>}{published && <figure className="ph-photo-frame ph-example-photo"><img src={examplePhoto.src} alt={examplePhoto.alt} width={examplePhoto.width} height={examplePhoto.height} loading="lazy" /></figure>}</div>
          <div className="ph-task-list">{content.tasks.map((task, i) => <article key={task}><h3><span aria-hidden="true" className="ph-task-icon">✓</span>{content.headings[i]}</h3><p>{task}</p></article>)}</div>
        </div>
      </section>
      {content.depth && <section className="ph-section ph-cream"><div className="ph-shell ph-editorial">{content.depth.map(item => <article key={item.title}><h2>{item.title}</h2><p>{item.text}</p></article>)}</div></section>}
      <section className="ph-section ph-cream" id="process"><span id="mapped-workflow" className="ph-anchor" aria-hidden="true" />
        <div className="ph-shell">
          <div className="ph-editorial"><div><h2>How onboarding works</h2><p>{content.onboarding}</p></div><div><h3>Tools and working systems</h3><p>{content.systems}</p></div></div>
          <div className="ph-steps">
            {published ? <>
              <article><h3>Define the queue</h3><p>{service.inputs[0]}</p></article>
              <article><h3>Review a sample</h3><p>{review ? `${review.evidence}. ${review.check}.` : 'Compare the first completed item with the approved source and confirm the review owner.'}</p></article>
              <article><h3>Run the agreed workflow</h3><ul className="ph-plain-list">{service.workflow.map(step => <li key={step.title}>{step.title}</li>)}</ul></article>
              <article><h3>Confirm the handoff</h3><p>{review ? `Decision owner: ${review.owner}. Preserve evidence until the disposition is recorded.` : service.deliverables[0]}</p></article>
            </> : service.workflow.map(step => <article key={step.title}><h3>{step.title}</h3><p>{step.body}</p></article>)}
          </div>
          {!published && <div className="ph-inputs"><h3>Provide before launch</h3><ul className="ph-checklist">{service.inputs.map(item => <li key={item}>{item}</li>)}</ul></div>}
        </div>
      </section>
      <section className="ph-section ph-dark" id="checks"><span id="mapped-handoff" className="ph-anchor" aria-hidden="true" />
        <div className="ph-shell ph-editorial">
          <div><h2>Quality and approval boundaries</h2><ul className="ph-checklist">{service.boundaries.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div><h3>How the work is checked</h3><ul className="ph-checklist">{service.qualityControls.map(item => <li key={item}>{item}</li>)}{review && <li>{review.check}. Keep the record with the responsible owner and the next review date.</li>}</ul><p>{content.quality}</p></div>
        </div>
      </section>
      <section className="ph-section ph-cream" id="example"><span id="mapped-example" className="ph-anchor" aria-hidden="true" />
        <div className="ph-shell ph-editorial ph-reverse"><div className="ph-heading"><h2>How the work can begin</h2><p>Illustrative scenarios for defining responsibilities and the first review.</p>{!published && <figure className="ph-photo-frame ph-example-photo"><img src={examplePhoto.src} alt={examplePhoto.alt} width={examplePhoto.width} height={examplePhoto.height} loading="lazy" /></figure>}</div>
          <div className="ph-examples">{service.scenarios.map(scenario => <article key={scenario.title}><h3>{scenario.title}</h3><p>{scenario.situation}</p>{scenario.approach && <p>{scenario.approach}</p>}</article>)}{extra && brief && <article><h3>Coordinate a related handoff</h3><p>{brief.example}</p>{review && <p>Review packet: {review.evidence}. {review.check}.</p>}</article>}</div>
        </div>
      </section>
      <section className="ph-section" id="fit"><div className="ph-shell ph-editorial"><div><h2>Who benefits from this service</h2><p>{content.fit}</p></div><div><h3>Plan an ongoing working rhythm</h3><p>Share your expected workload, coverage hours and review capacity during discovery. Confirm the role scope and communication schedule before adding responsibility.</p></div></div></section>
      <div className="ph-scope-sample ph-shell"><ScopeExample id={brief?.title ?? service.title} /></div>
      <section className="ph-section ph-cream" id="questions"><span id="mapped-faq" className="ph-anchor" aria-hidden="true" /><div className="ph-shell"><div className="ph-faq-heading"><h2>Frequently asked questions</h2><p>Practical details to consider before delegating this service.</p></div><div className="ph-faq">{faq.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></div></section>
      <section className="ph-section ph-related"><div className="ph-shell"><h2>Related services</h2><nav aria-label="Related services">{related.map(item => item && <a key={item.path} href={item.path}>{item.title}<span aria-hidden="true">↗</span></a>)}<a href="/services">All services<span aria-hidden="true">↗</span></a></nav></div></section>
      <section className="ph-closing"><div className="ph-shell"><div><h2>Let's define your first workflow.</h2><p>Bring a real recurring task and one exception. Discuss your goals, review requirements and how Philippines-based support could fit your team.</p></div><a className="btn lilac" href="/contact-us">Book a free discovery call</a></div></section>
    </main>
    <Footer />
  </>;
}
