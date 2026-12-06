import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Calculator, Check, Pencil } from 'lucide-react';
import { INDUSTRIES, getIndustry } from '@/lib/industries';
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
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry } = await params;
  const ind = getIndustry(industry);
  if (!ind) return { title: 'Not found' };
  return pageMetadata({ title: ind.title, description: ind.description, path: `/websites-for/${ind.slug}`, keywords: ind.keywords });
}

function SectionTitle({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mb-8 max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#0B111E] sm:text-3xl">{title}</h2>
      {intro && <p className="mt-3 text-base leading-7 text-slate-600">{intro}</p>}
    </div>
  );
}

export default async function IndustryPage({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const ind = getIndustry(industry);
  if (!ind) notFound();

  const live = await getLiveProjects().catch(() => []);
  const projects = ind.projects.map((n) => live.find((p) => p.name === n)).filter((p) => p !== undefined);
  const base = PROJECT_BASES.find((b) => b.id === ind.base)!;
  const url = `${SITE_URL}/websites-for/${ind.slug}`;
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <ServiceJsonLd name={ind.title} description={ind.description} url={url} />
      <FAQPageJsonLd faqs={ind.faqs} />
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: SITE_URL },
        { name: 'Websites by Industry', url: `${SITE_URL}/websites-for` },
        { name: ind.name, url },
      ]} />

      {/* ── Hero ── */}
      <section className="border-b border-[#E2E5F1] bg-[#F5F6FF]">
        <div className="container py-16 sm:py-20">
          <Breadcrumb className="mb-6" label={ind.name} />
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#0B111E] sm:text-5xl">{ind.h1}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{ind.intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0051FF] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0041CC]">
              Get a Free Proposal <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <WhatsAppButton message={ind.whatsapp} label="Ask on WhatsApp" className="text-sm font-bold" />
          </div>
          <p className="mt-6 text-sm font-semibold text-slate-600">
            Websites for {ind.business}s start from <span className="text-[#0041CC]">{formatINR(base.min)}</span>, one-time.
          </p>
        </div>
      </section>

      <div className="container py-16 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-20">

          {/* ── Real work ── */}
          {projects.length > 0 && (
            <FadeIn>
              <section>
                <SectionTitle
                  eyebrow="Real work"
                  title={projects.length > 1 ? `Real ${ind.business} websites we've built` : `A real ${ind.business} website we've built`}
                  intro={`${ind.local ? `${ind.local} ` : ''}Live websites, not mock-ups. Open them on your phone and try them.`}
                />
                {ind.local && (
                  <p className="-mt-4 mb-8 text-sm font-semibold text-slate-600">
                    See our work in{' '}
                    <Link href="/website-development/ahmedabad" className="text-[#0041CC] hover:underline">Ahmedabad</Link>
                  </p>
                )}
                <ul className={`grid gap-6 ${projects.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {projects.map((p) => (
                    <li key={p.url} className="overflow-hidden rounded-2xl border border-[#E2E5F1] bg-white">
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="group block">
                        <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E2E5F1] bg-slate-100">
                          <Image src={p.image} alt={p.alt ?? `${p.name} website`} fill sizes="(min-width: 768px) 512px, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
                        </div>
                        <div className="p-6">
                          {p.category && <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0041CC]">{p.category}</p>}
                          <h3 className="mt-2 text-lg font-bold text-[#0B111E]">{p.name}</h3>
                          {p.description && <p className="mt-2 text-sm leading-6 text-slate-600">{p.description}</p>}
                          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0041CC] group-hover:underline">
                            Visit live site <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                            <span className="sr-only">(opens in a new tab)</span>
                          </span>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>
          )}

          {/* ── Features ── */}
          <FadeIn>
            <section>
              <SectionTitle eyebrow="What it can include" title={`Built around how a ${ind.business} works`} intro="Every website is designed and built for your business, not adapted from a template. Pick what you need." />
              <ul className="grid gap-px overflow-hidden rounded-2xl border border-[#E2E5F1] bg-[#E2E5F1] sm:grid-cols-2 lg:grid-cols-3">
                {ind.features.map((f) => (
                  <li key={f.title} className="bg-white p-6">
                    <h3 className="text-base font-bold text-[#0B111E]">{f.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{f.body}</p>
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>

          {/* ── Edit yourself ── */}
          <FadeIn>
            <section className="grid gap-8 rounded-2xl bg-[#0B111E] p-8 text-white sm:p-10 md:grid-cols-[1.2fr_1fr] md:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7FB2FF]">Included with every website</p>
                <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">Change it yourself. No extra charge per change.</h2>
                <p className="mt-3 text-base leading-7 text-slate-300">
                  Your website comes with a content editor (Sanity CMS). You update it from your phone or laptop and publish in seconds, without waiting for a developer.
                </p>
                <Link href="/try-editing" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B111E] transition hover:bg-[#EEF0FF]">
                  <Pencil aria-hidden="true" className="h-4 w-4" /> Try the editor yourself
                </Link>
              </div>
              <ul className="space-y-3">
                {ind.edits.map((e) => (
                  <li key={e} className="flex gap-3 text-base text-slate-200">
                    <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#00D2FF]" />{e}
                  </li>
                ))}
              </ul>
            </section>
          </FadeIn>

          {/* ── Price ── */}
          <FadeIn>
            <section>
              <SectionTitle eyebrow="Price" title={`What a ${ind.business} website costs`} />
              <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
                <div className="rounded-2xl border border-[#0051FF]/20 bg-[#F5F6FF] p-6 sm:p-8">
                  <p className="text-sm font-bold text-slate-700">{base.name}</p>
                  <p className="mt-2 text-3xl font-bold tracking-tight text-[#0041CC]">{formatINR(base.min)} – {formatINR(base.max)}</p>
                  <p className="mt-1 text-sm text-slate-600">One-time price for the core build.</p>
                  {ind.upgrade && <p className="mt-5 text-sm leading-6 text-slate-700">{ind.upgrade}</p>}
                  <Link href="/estimate" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0041CC] hover:underline">
                    <Calculator aria-hidden="true" className="h-4 w-4" /> Get your exact range in the cost estimator
                  </Link>
                </div>
                <div className="rounded-2xl border border-[#E2E5F1] bg-white p-6 sm:p-8">
                  <p className="text-sm font-bold text-[#0B111E]">Included</p>
                  <ul className="mt-4 space-y-2.5">
                    {[...base.includes, ...COMMON_INCLUDES].map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-slate-700">
                        <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#0051FF]" />{item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm text-slate-600">
                    Usually paid 50% upfront and 50% on delivery. See our <Link href="/terms" className="font-semibold text-[#0041CC] hover:underline">terms</Link>.
                  </p>
                </div>
              </div>
            </section>
          </FadeIn>

          {/* ── FAQ ── */}
          <FadeIn>
            <section>
              <SectionTitle eyebrow="FAQ" title="Common questions" />
              <div className="divide-y divide-[#E2E5F1] rounded-2xl border border-[#E2E5F1]">
                {ind.faqs.map((f) => (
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

          {/* ── Final CTA ── */}
          <section className="rounded-2xl border border-[#E2E5F1] bg-[#F5F6FF] p-8 text-center sm:p-12">
            <h2 className="text-2xl font-bold tracking-tight text-[#0B111E] sm:text-3xl">Let&apos;s build your {ind.business}&apos;s website</h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
              Tell us about your business. You&apos;ll get a clear scope and a free proposal within 48 hours.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0051FF] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0041CC]">
                Get a Free Proposal <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <WhatsAppButton message={ind.whatsapp} label="Ask on WhatsApp" className="text-sm font-bold" />
            </div>
          </section>

          {/* ── Other industries ── */}
          <nav aria-label="Other industries">
            <p className="text-sm font-bold text-[#0B111E]">Websites for other businesses</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/websites-for/${o.slug}`} className="inline-block rounded-full border border-[#E2E5F1] bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-[#0051FF] hover:text-[#0041CC]">
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
