import Link from 'next/link';
import { ArrowRight, Pencil } from 'lucide-react';
import { INDUSTRIES } from '@/lib/industries';

/* Homepage band: the self-editing demo + websites by industry. */
export function EditAndIndustries() {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="edit-industries-heading">
      <div className="container grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col justify-between rounded-3xl bg-[#0B111E] p-8 text-white sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7FB2FF]">Included with every website</p>
            <h2 id="edit-industries-heading" className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Change your website yourself.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-300">
              Update text, photos, products and prices from your phone, and publish in seconds. No developer, no charge per change.
            </p>
          </div>
          <Link href="/try-editing" className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B111E] transition hover:bg-[#EEF0FF]">
            <Pencil aria-hidden="true" className="h-4 w-4" /> Try the editor yourself
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#E2E5F1] bg-[#F5F6FF] p-8 sm:p-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0041CC]">Websites by industry</p>
            <h3 className="mt-3 text-3xl font-bold leading-tight text-[#0B111E] sm:text-4xl">Built for your kind of business.</h3>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-600">See real websites we&apos;ve built for businesses like yours, and what yours would cost.</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {INDUSTRIES.map((i) => (
              <li key={i.slug}>
                <Link href={`/websites-for/${i.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-[#D5DBF0] bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-[#0051FF] hover:text-[#0041CC]">
                  {i.name} <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
