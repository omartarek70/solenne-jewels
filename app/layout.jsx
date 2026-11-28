import './globals.css';
import { displayFont, bodyFont, monoFont } from './fonts';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import site from '@/content/site';

export const metadata = {
  title: { default: site.meta.title, template: `%s — ${site.name}` },
  description: site.meta.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
