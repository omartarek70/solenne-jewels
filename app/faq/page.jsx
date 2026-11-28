import Sections from '@/components/sections';
import site from '@/content/site';

export const metadata = { title: site.meta.faq };

export default function Page() {
  return <Sections items={site.pages.faq} />;
}
