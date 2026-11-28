import Sections from '@/components/sections';
import site from '@/content/site';

export const metadata = { title: site.meta.work };

export default function Page() {
  const base = site.pages.work;
  const cards = site.work && site.work.length ? {
    type: 'cards',
    cols: 2,
    items: site.work.map((w) => ({
      title: w.title,
      text: w.summary,
      href: `/work/${w.slug}`,
      image: w.cardImage,
      imageAlt: w.title,
      cta: 'Read the story',
    })),
  } : null;
  const items = cards ? [base[0], cards, ...base.slice(1)] : base;
  return <Sections items={items} />;
}
