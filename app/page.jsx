import Sections from '@/components/sections';
import site from '@/content/site';

export default function Home() {
  return <Sections items={site.pages.home} />;
}
