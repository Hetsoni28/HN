/**
 * City landing pages (/website-development/[city]).
 *
 * Only list projects we actually built for businesses in that city — names must match the
 * "Live Website" entries in Sanity. The wording says "we work with businesses in …", not
 * "based in …", so it stays true wherever the team works from.
 */

export type Location = {
  slug: string;
  city: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string;
  /** Live project names in Sanity, with the area they're in (shown on the card). */
  projects: { name: string; area: string; industry?: string }[];
  /** Other city pages to link to. */
  nearby: string[];
};

export const LOCATIONS: Location[] = [
  {
    slug: 'ahmedabad',
    city: 'Ahmedabad',
    title: 'Website Development in Ahmedabad',
    description:
      'Custom websites for Ahmedabad businesses, with real projects in Satellite, Shahibaug and across the city. Sanity CMS included. Websites from ₹25,000.',
    keywords: ['website development Ahmedabad', 'web development company Ahmedabad', 'website designer Ahmedabad', 'web design Ahmedabad', 'website developer Ahmedabad'],
    intro:
      'We design and build custom websites for Ahmedabad businesses: salons, jewellers, cloud kitchens, pharma companies, interior designers and agencies. Every website comes with an editor, so you update it yourself. Ahmedabad is our main city, and we also work with businesses across Gujarat, all over India and worldwide.',
    projects: [
      { name: 'Angel Touch', area: 'Satellite, Ahmedabad', industry: 'salons-spas' },
      { name: 'Revora Healthcare', area: 'Ahmedabad', industry: 'healthcare-pharma' },
      { name: 'OVOW Foods', area: 'Ahmedabad', industry: 'restaurants-cloud-kitchens' },
      { name: 'Rajeshwari Jewellers', area: 'Shahibaug, Ahmedabad', industry: 'jewellers' },
      { name: 'RK Interior Design', area: 'Ahmedabad', industry: 'interior-designers' },
      { name: '8webcom', area: 'Ahmedabad' },
    ],
    nearby: [],
  },
];

export const getLocation = (slug: string) => LOCATIONS.find((l) => l.slug === slug);
