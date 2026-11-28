import Sections from '@/components/sections';
import site from '@/content/site';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return (site.posts || []).map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const item = (site.posts || []).find((p) => p.slug === params.slug);
  return { title: item ? item.title : 'Not found', description: item ? item.excerpt : '' };
}

export default function Page({ params }) {
  const item = (site.posts || []).find((p) => p.slug === params.slug);
  if (!item) notFound();
  return <Sections items={item.sections} />;
}
