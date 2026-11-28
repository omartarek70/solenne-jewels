import Link from 'next/link';
import site from '@/content/site';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" className="brand">
              <span dangerouslySetInnerHTML={{ __html: site.mark }} />
              <span>{site.name}</span>
            </Link>
            <p>{site.footer.blurb}</p>
          </div>
          {site.footer.columns.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label + l.href}><Link href={l.href}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <span>{site.footer.legal}</span>
          <span>{site.footer.note}</span>
        </div>
      </div>
    </footer>
  );
}
