import Sections from '@/components/sections';
import site from '@/content/site';

export const metadata = { title: site.meta.contact };

export default function Page() {
  return <Sections items={site.pages.contact} />;
}
