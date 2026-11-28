import Sections from '@/components/sections';
import site from '@/content/site';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return (site.services || []).map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const item = (site.services || []).find((s) => s.slug === params.slug);
  return { title: item ? item.title : 'Not found', description: item ? item.summary : '' };
}

export default function Page({ params }) {
  const item = (site.services || []).find((s) => s.slug === params.slug);
  if (!item) notFound();
  return <Sections items={item.sections} />;
}
