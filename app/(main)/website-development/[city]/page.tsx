import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, MapPin, Pencil } from 'lucide-react';
import { LOCATIONS, getLocation } from '@/lib/locations';
import { INDUSTRIES } from '@/lib/industries';
import { getLiveProjects } from '@/lib/live-projects';
import { COMMON_INCLUDES, PROJECT_BASES, formatINR } from '@/lib/estimator';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { Breadcrumb } from '@/components/molecules/breadcrumb';
import { Eyebrow } from '@/components/atoms/eyebrow';
import { FadeIn } from '@/components/atoms/fade-in';
import { WhatsAppButton } from '@/components/atoms/whatsapp-button';
import { BreadcrumbJsonLd, FAQPageJsonLd, ServiceJsonLd } from '@/components/molecules/structured-data';

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) return { title: 'Not found' };
  return pageMetadata({ title: loc.title, description: loc.description, path: `/website-development/${loc.slug}`, keywords: loc.keywords });
}

const STEPS = [
  ['Free discovery call', 'A free 60-minute call about your business, your customers and what the website must do.'],
  ['Clear proposal', 'Scope, timeline and a fixed price in writing before any work starts.'],
  ['Design and build', 'You see progress through milestone demos along the way.'],
  ['Launch and handover', 'Live on your domain with SSL, 72 hours of support, and every file and login handed to you.'],
];

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) notFound();

  const live = await getLiveProjects().catch(() => []);
  const projects = loc.projects
    .map((p) => ({ ...p, live: live.find((l) => l.name === p.name) }))
    .filter((p) => p.live !== undefined);
  const website = PROJECT_BASES.find((b) => b.id === 'website')!;
  const store = PROJECT_BASES.find((b) => b.id === 'ecommerce')!;
  const url = `${SITE_URL}/website-development/${loc.slug}`;
  const nearby = LOCATIONS.filter((l) => loc.nearby.includes(l.slug));
  const whatsapp = `Hi HN Tech! I'd like a website for my business in ${loc.city}.`;

  const faqs = [
    {
      question: `How much does a website cost in ${loc.city}?`,
      answer: `With us, a business website costs ${formatINR(website.min)} – ${formatINR(website.max)} and an online store ${formatINR(store.min)} – ${formatINR(store.max)}, one-time. Usually you pay 50% upfront and 50% on delivery. Use our cost estimator for your exact range.`,
    },
    {
      question: `Do you only work with businesses in ${loc.city}?`,
      answer: 'No. We work with businesses across Gujarat, all over India and worldwide. Most of a project runs on calls and WhatsApp, starting with a free 60-minute discovery call.',
    },
    {
      question: 'Can I update the website myself after launch?',
      answer: 'Yes. Every website comes with a content editor (Sanity CMS), so you change text, photos, products and prices yourself, without paying for each change.',
    },
    {
      question: 'How long does it take?',
      answer: 'A polished business website usually takes 4–6 weeks from the discovery call to launch. It moves faster when your photos, logo and text are ready.',
    },
  ];

  return (
    <>
      <ServiceJsonLd name={loc.title} description={loc.description} url={url} />
      <FAQPageJsonLd faqs={faqs} />
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: SITE_URL },
        { name: 'Website Development', url: `${SITE_URL}/services/websites` },
        { name: loc.city, url },
      ]} />

      {/* ── Hero ── */}
      <section className="border-b border-[#E2E5F1] bg-[#F5F6FF]">
        <div className="container py-16 sm:py-20">
          <Breadcrumb className="mb-6" label={loc.city} />
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[#0041CC]"><MapPin aria-hidden="true" className="h-4 w-4" /> {loc.city}, Gujarat</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#0B111E] sm:text-5xl">
            Website development in <span className="text-[#0051FF]">{loc.city}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{loc.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0051FF] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0041CC]">
              Get a Free Proposal <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <WhatsAppButton message={whatsapp} label="Ask on WhatsApp" className="text-sm font-bold" />
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-600">
            Business websites from <span className="text-[#0041CC]">{formatINR(website.min)}</span>, one-time. Content editor included.
          </p>
        </div>
      </section>

      <div className="container py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-20">

          {/* ── Real work in this city ── */}
          {projects.length > 0 && (
            <FadeIn>
              <section>
                <div className="mb-8 max-w-3xl">
                  <Eyebrow>Real work in {loc.city}</Eyebrow>
                  <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#0B111E] sm:text-3xl">
                    {projects.length > 1 ? `Websites we've built for ${loc.city} businesses` : `A website we've built in ${loc.city}`}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-slate-600">Live websites, not mock-ups. Open them on your phone and try them.</p>
                </div>
                <ul className={`grid gap-6 ${projects.length > 1 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'md:max-w-xl'}`}>
                  {projects.map(({ name, area, industry, live: p }) => (
                    <li key={name} className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E5F1] bg-white">
                      <a href={p!.url} target="_blank" rel="noopener noreferrer" className="group block">
                        <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E2E5F1] bg-slate-100">
                          <Image src={p!.image} alt={p!.alt ?? `${name} website`} fill sizes="(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
                        </div>
                      </a>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500"><MapPin aria-hidden="true" className="h-3.5 w-3.5" /> {area}</p>
                        <h3 className="mt-2 text-base font-bold text-[#0B111E]">{name}</h3>
                        {p!.description && <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{p!.description}</p>}
                        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold">
                          <a href={p!.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#0041CC] hover:underline">
                            Visit live site <ArrowUpRight aria-hidden="true" className="h-4 w-4" /><span className="sr-only">(opens in a new tab)</span>
                          </a>
                          {industry && (
                            <Link href={`/websites-for/${industry}`} className="text-slate-600 hover:text-[#0041CC] hover:underline">
                              {INDUSTRIES.find((i) => i.slug === industry)?.name} websites
                            </Link>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>
          )}

          {/* ── Industries ── */}
          <FadeIn>
            <section>
              <div className="mb-8 max-w-3xl">
                <Eyebrow>By industry</Eyebrow>
                <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#0B111E] sm:text-3xl">Built around how your business works</h2>
              </div>
              <ul className="grid gap-px overflow-hidden rounded-2xl border border-[#E2E5F1] bg-[#E2E5F1] sm:grid-cols-2 lg:grid-cols-3">
                {INDUSTRIES.map((i) => (
                  <li key={i.slug} className="bg-white">
                    <Link href={`/websites-for/${i.slug}`} className="group block h-full p-6 transition hover:bg-[#F5F6FF]">
                      <h3 className="text-base font-bold text-[#0B111E] group-hover:text-[#0041CC]">Websites for {i.name.toLowerCase()}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{i.intro.split('. ')[0]}.</p>
                    </Link>
                  </li>
                ))}
                <li className="bg-white">
                  <Link href="/contact" className="group block h-full p-6 transition hover:bg-[#F5F6FF]">
                    <h3 className="text-base font-bold text-[#0B111E] group-hover:text-[#0041CC]">Another kind of business?</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">Every website is custom. Tell us how yours works and we&apos;ll plan it around that.</p>
                  </Link>
                </li>
              </ul>
            </section>
          </FadeIn>

          {/* ── Edit yourself + price ── */}
          <FadeIn>
            <section className="grid gap-6 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl bg-[#0B111E] p-8 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7FB2FF]">Included with every website</p>
                  <h2 className="mt-3 text-2xl font-bold leading-tight">Change it yourself. No charge per change.</h2>
                  <p className="mt-3 text-base leading-7 text-slate-300">Update text, photos, products and prices from your phone and publish in seconds.</p>
                </div>
                <Link href="/try-editing" className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B111E] transition hover:bg-[#EEF0FF]">
                  <Pencil aria-hidden="true" className="h-4 w-4" /> Try the editor yourself
                </Link>
              </div>
              <div className="rounded-2xl border border-[#E2E5F1] bg-white p-8">
                <p className="text-sm font-bold text-slate-700">Business website</p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-[#0041CC]">{formatINR(website.min)} – {formatINR(website.max)}</p>
                <p className="text-sm text-slate-600">One-time. Online stores from {formatINR(store.min)}.</p>
                <ul className="mt-5 space-y-2">
                  {[...website.includes.slice(0, 3), ...COMMON_INCLUDES].map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-slate-700"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0051FF]" />{item}</li>
                  ))}
                </ul>
                <Link href="/estimate" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0041CC] hover:underline">
                  Get your exact range in the cost estimator <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </section>
          </FadeIn>

          {/* ── How it works ── */}
          <FadeIn>
            <section>
              <div className="mb-8 max-w-3xl">
                <Eyebrow>How it works</Eyebrow>
                <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#0B111E] sm:text-3xl">From first call to launch</h2>
              </div>
              <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {STEPS.map(([t, b], i) => (
                  <li key={t} className="rounded-2xl border border-[#E2E5F1] bg-white p-6">
                    <p className="text-xs font-bold text-[#0041CC]">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-2 text-base font-bold text-[#0B111E]">{t}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{b}</p>
                  </li>
                ))}
              </ol>
              <Link href="/process" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#0041CC] hover:underline">
                See our full process <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </section>
          </FadeIn>

          {/* ── FAQ ── */}
          <FadeIn>
            <section>
              <div className="mb-8 max-w-3xl">
                <Eyebrow>FAQ</Eyebrow>
                <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#0B111E] sm:text-3xl">Common questions</h2>
              </div>
              <div className="divide-y divide-[#E2E5F1] rounded-2xl border border-[#E2E5F1]">
                {faqs.map((f) => (
                  <details key={f.question} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#0B111E]">
                      <h3>{f.question}</h3>
                      <span aria-hidden="true" className="text-xl font-light text-slate-500 transition group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </FadeIn>

          {/* ── CTA ── */}
          <section className="rounded-2xl border border-[#E2E5F1] bg-[#F5F6FF] p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B111E] sm:text-3xl">Let&apos;s build your website</h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">Tell us about your business. You&apos;ll get a clear scope and a free proposal within 48 hours.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0051FF] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0041CC]">
                Get a Free Proposal <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <WhatsAppButton message={whatsapp} label="Ask on WhatsApp" className="text-sm font-bold" />
            </div>
          </section>

          {nearby.length > 0 && (
            <nav aria-label="Other cities">
              <p className="text-sm font-bold text-[#0B111E]">We also work with businesses in</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <li key={n.slug}>
                    <Link href={`/website-development/${n.slug}`} className="inline-block rounded-full border border-[#E2E5F1] bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#0051FF] hover:text-[#0041CC]">
                      {n.city}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </>
  );
}
