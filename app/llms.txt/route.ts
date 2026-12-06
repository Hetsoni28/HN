import { getProjects, getServices } from '@/lib/content';
import { INDUSTRIES } from '@/lib/industries';
import { COMMON_INCLUDES, PROJECT_BASES, formatINR } from '@/lib/estimator';
import { SITE_URL } from '@/lib/seo';

/* /llms.txt — a plain-text summary of HN Tech for AI assistants and answer engines (llmstxt.org). */
export const revalidate = 86400;

const range = (min: number, max: number) => `${formatINR(min)} – ${formatINR(max)}`;

export async function GET() {
  const [services, projects] = await Promise.all([getServices().catch(() => []), getProjects().catch(() => [])]);

  const lines = [
    '# HN Tech (Human Network Tech)',
    '',
    '> HN Tech is a web and app development company in Ahmedabad, Gujarat, India, working with clients across India and worldwide. It was founded in 2026 by Het Soni and Neel Patel. It designs and builds custom websites, online stores, web apps, SaaS platforms, mobile apps and AI solutions. Every website comes with a content editor (Sanity CMS), so clients update their own text, photos, products and prices without paying for each change.',
    '',
    '## Contact',
    '',
    '- Het Soni (Founder): +91 72020 31164 (phone and WhatsApp)',
    '- Neel Patel (Co-Founder): +91 79907 43263',
    '- Email: contact.hntech.in@gmail.com',
    `- Free proposal: ${SITE_URL}/contact`,
    '',
    '## Pricing (one-time, starting ranges in INR)',
    '',
    ...PROJECT_BASES.map((b) => `- ${b.name}: ${range(b.min, b.max)}`),
    `- Every project includes: ${COMMON_INCLUDES.join('; ')}.`,
    '- Payment: usually 50% upfront and 50% on delivery, by UPI or bank transfer. Fixed price for a defined scope.',
    `- Instant estimate: ${SITE_URL}/estimate`,
    `- Full cost guide: ${SITE_URL}/website-cost-india`,
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.title}](${SITE_URL}/services/${s.slug.current})${s.shortDescription ? `: ${s.shortDescription}` : ''}`),
    '',
    '## Websites by industry',
    '',
    ...INDUSTRIES.map((i) => `- [${i.title}](${SITE_URL}/websites-for/${i.slug}): real work includes ${i.projects.join(', ')}`),
    '',
    '## Case studies',
    '',
    ...projects.map((p) => `- [${p.title}](${SITE_URL}/work/${p.slug.current})${p.shortDescription ? `: ${p.shortDescription}` : ''}`),
    '',
    '## Key pages',
    '',
    `- [Our process](${SITE_URL}/process): Discover, Plan, Design, Build, Launch, Evolve. Starts with a free 60-minute discovery call.`,
    `- [Try the editor](${SITE_URL}/try-editing): interactive demo of editing a website yourself.`,
    `- [HN Tech vs freelancers and agencies](${SITE_URL}/compare)`,
    `- [Maintenance plans](${SITE_URL}/maintenance)`,
    `- [About the team](${SITE_URL}/about)`,
    `- [Terms, payments and ownership](${SITE_URL}/terms): clients own the design files, source code and content after final payment.`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600, s-maxage=86400' },
  });
}
