import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { pageMetadata, SITE_URL } from '@/lib/seo';
import { Breadcrumb } from '@/components/molecules/breadcrumb';
import { BreadcrumbJsonLd } from '@/components/molecules/structured-data';
import { CmsDemo } from '@/components/organisms/cms-demo';

export const metadata: Metadata = pageMetadata({
  title: 'Try Editing a Website Yourself',
  description:
    'Change the name, prices, photos and offers on a sample website and publish it. Every HN Tech website comes with a content editor, so you update it yourself.',
  path: '/try-editing',
});

const POINTS = [
  { title: 'No developer needed', body: 'Change text, photos, products and prices yourself, from your phone or laptop.' },
  { title: 'No charge per change', body: 'The editor is part of your website. Updating your own content never costs extra.' },
  { title: 'Live in seconds', body: 'Press Publish and visitors see the change straight away. Nothing to upload or redeploy.' },
];

export default function TryEditingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: 'Home', url: SITE_URL },
        { name: 'Try the Editor', url: `${SITE_URL}/try-editing` },
      ]} />

      <section className="border-b border-[#E2E5F1] bg-[#F5F6FF]">
        <div className="container py-14 sm:py-16">
          <Breadcrumb className="mb-6" />
          <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-[#0B111E] sm:text-5xl">
            Edit a website <span className="text-[#0051FF]">yourself.</span> Try it now.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Change the name, a price or a photo below and watch the website update. Then press Publish. This is how our clients run their websites after launch.
          </p>
        </div>
      </section>

      <div className="container py-12 sm:py-16">
        <CmsDemo />
        <p className="mt-8 text-sm text-slate-500">
          A simplified demo with sample content; nothing you type is saved. Your real editor is Sanity Studio, set up around your own pages, products and photos.
        </p>

        <section className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-[#E2E5F1] bg-[#E2E5F1] sm:grid-cols-3">
          {POINTS.map((p) => (
            <div key={p.title} className="bg-white p-6">
              <h2 className="text-base font-bold text-[#0B111E]">{p.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{p.body}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 flex flex-col items-start gap-5 rounded-2xl bg-[#0051FF] p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">Want a website you can update yourself?</h2>
            <p className="mt-1 text-sm text-white/90">Every website we build comes with this kind of editor, at no extra cost.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B111E] transition hover:bg-[#EEF0FF]">
              Get a Free Proposal <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href="/websites-for" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
              See websites for your business
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
