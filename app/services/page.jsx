import Sections from '@/components/sections';
import site from '@/content/site';

export const metadata = { title: site.meta.services };

export default function Page() {
  const base = site.pages.services;
  const cards = site.services && site.services.length ? {
    type: 'cards',
    cols: 3,
    items: site.services.map((s, i) => ({
      num: String(i + 1).padStart(2, '0'),
      title: s.title,
      text: s.summary,
      href: `/services/${s.slug}`,
      image: s.cardImage,
      imageAlt: s.title,
      cta: 'View details',
    })),
  } : null;
  const items = cards ? [base[0], cards, ...base.slice(1)] : base;
  return <Sections items={items} />;
}
