import './globals.css';
import { displayFont, bodyFont, monoFont } from './fonts';
import SiteHeader from '@/components/site-header';
import ThemeToggle from '@/components/theme-toggle';
import SiteFooter from '@/components/site-footer';
import site from '@/content/site';

export const metadata = {
  title: { default: site.meta.title, template: `%s — ${site.name}` },
  description: site.meta.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: "(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})();" }} /></head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ThemeToggle />
      </body>
    </html>
  );
}
