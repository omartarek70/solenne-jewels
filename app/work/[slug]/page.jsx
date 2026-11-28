import Sections from '@/components/sections';
import site from '@/content/site';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return (site.work || []).map((w) => ({ slug: w.slug }));
}

export function generateMetadata({ params }) {
  const item = (site.work || []).find((w) => w.slug === params.slug);
  return { title: item ? item.title : 'Not found', description: item ? item.summary : '' };
}

export default function Page({ params }) {
  const item = (site.work || []).find((w) => w.slug === params.slug);
  if (!item) notFound();
  return <Sections items={item.sections} />;
}
