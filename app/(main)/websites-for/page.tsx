import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/lib/industries';
import { getLiveProjects } from '@/lib/live-projects';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { Breadcrumb } from '@/components/molecules/breadcrumb';
import { BreadcrumbJsonLd } from '@/components/molecules/structured-data';

export const revalidate = 86400;

export const metadata: Metadata = pageMetadata({
  title: 'Websites by Industry',
  description:
    'Custom websites for jewellers, salons and spas, restaurants and cloud kitchens, healthcare and pharma companies, and interior designers, with real projects for each.',
  path: '/websites-for',
});

export default async function IndustriesPage() {
  const live = await getLiveProjects().catch(() => []);

  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: SITE_URL },
        { name: 'Websites by Industry', url: `${SITE_URL}/websites-for` },
      ]} />

      <section className="border-b border-[#E2E5F1] bg-[#F5F6FF]">
        <div className="container py-16 sm:py-20">
          <Breadcrumb className="mb-6" />
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#0B111E] sm:text-5xl">
            Websites built for <span className="text-[#0051FF]">your kind of business</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Every business works differently. Pick yours to see real websites we&apos;ve built, what yours can include and what it costs.
          </p>
        </div>
      </section>

      <div className="container py-16 sm:py-20">
        <ul className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {INDUSTRIES.map((ind) => {
            const shot = live.find((p) => ind.projects.includes(p.name));
            return (
              <li key={ind.slug}>
                <Link href={`/websites-for/${ind.slug}`} className="group block h-full overflow-hidden rounded-2xl border border-[#E2E5F1] bg-white transition hover:border-[#0051FF]">
                  {shot && (
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-[#E2E5F1] bg-slate-100">
                      <Image src={shot.image} alt="" fill sizes="(min-width: 640px) 512px, 100vw" className="object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
                    </div>
                  )}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-[#0B111E]">{ind.name}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{ind.intro}</p>
                    <p className="mt-3 text-xs font-semibold text-slate-500">Real work: {ind.projects.join(', ')}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0041CC] group-hover:underline">
                      See websites for {ind.name.toLowerCase()} <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
          <li>
            <div className="flex h-full flex-col justify-center rounded-2xl bg-[#0B111E] p-8 text-white">
              <h2 className="text-2xl font-bold leading-tight">Don&apos;t see your business?</h2>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Every website we build is custom, so it works for any kind of business. Tell us how yours runs and we&apos;ll plan the website around it.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B111E] transition hover:bg-[#EEF0FF]">
                  Tell us about yours <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
                <Link href="/try-editing" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                  Try the editor demo
                </Link>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
}
