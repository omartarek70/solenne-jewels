import Link from 'next/link';
import Reveal from './reveal';
import Accordion from './accordion';
import ContactForm from './contact-form';
import Hero3D from '@/components/hero-3d';

function Actions({ actions }) {
  if (!actions || !actions.length) return null;
  return (
    <div className="btn-row">
      {actions.map((a) => (
        <Link key={a.label} href={a.href} className={`btn${a.style === 'ghost' ? ' btn--ghost' : ''}`}>
          {a.label}
        </Link>
      ))}
    </div>
  );
}

function Head({ eyebrow, title, text, action }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {title && <h2>{title}</h2>}
      </div>
      {text && <p>{text}</p>}
      {action && <Link className="link-arrow" href={action.href}>{action.label}</Link>}
    </div>
  );
}

export function Section({ s }) {
  switch (s.type) {
    case 'hero': {
      if (s.variant === 'split') {
        return (
          <section className="hero hero--split">
            <div className="container hero__grid">
              <div>
                {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
                <h1>{s.title}</h1>
                {s.sub && <p className="lede" style={{ marginTop: 22 }}>{s.sub}</p>}
                <Actions actions={s.actions} />
                {s.meta && (
                  <div className="hero__meta" style={{ color: 'var(--muted)' }}>
                    {s.meta.map((m) => <span key={m}>{m}</span>)}
                  </div>
                )}
              </div>
              {s.image && (
                <div className="hero__media">
                  <img src={s.image} alt={s.imageAlt || ''} />
                  {s.scene && <Hero3D kind={s.scene} />}
                </div>
              )}
            </div>
          </section>
        );
      }
      if (s.variant === 'editorial') {
        return (
          <section className="hero hero--editorial">
            <div className="container">
              {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
              <h1>{s.title}</h1>
              {s.sub && <p className="lede" style={{ marginTop: 26 }}>{s.sub}</p>}
              <Actions actions={s.actions} />
              {s.image && (
                <div className="hero__media">
                  <img src={s.image} alt={s.imageAlt || ''} />
                  {s.scene && <Hero3D kind={s.scene} />}
                </div>
              )}
            </div>
          </section>
        );
      }
      return (
        <section className="hero hero--full">
          {s.image && (
            <div className="hero__media">
              <img src={s.image} alt={s.imageAlt || ''} />
            </div>
          )}
          {s.scene && <Hero3D kind={s.scene} />}
          <div className="container hero__body">
            {s.eyebrow && <span className="eyebrow" style={{ color: 'rgba(255,255,255,.75)' }}>{s.eyebrow}</span>}
            <h1>{s.title}</h1>
            {s.sub && <p className="hero__sub">{s.sub}</p>}
            <Actions actions={s.actions} />
            {s.meta && <div className="hero__meta">{s.meta.map((m) => <span key={m}>{m}</span>)}</div>}
          </div>
        </section>
      );
    }
    case 'stats':
      return (
        <div className="stats">
          {s.items.map((i) => (
            <div className="stat" key={i.label}>
              <div className="stat__value">{i.value}</div>
              <div className="stat__label">{i.label}</div>
            </div>
          ))}
        </div>
      );
    case 'ticker':
      return (
        <div className="ticker">
          <div className="ticker__row">
            {[...s.items, ...s.items].map((t, i) => <span key={i}>{t}</span>)}
          </div>
        </div>
      );
    case 'cards':
      return (
        <section className={`section${s.alt ? ' section--alt' : ''}${s.line ? ' section--line' : ''}`}>
          <div className="container">
            <Head eyebrow={s.eyebrow} title={s.title} text={s.text} action={s.action} />
            <div className={`grid grid--${s.cols || 3}`}>
              {s.items.map((c, i) => (
                <Reveal key={c.title} delay={i * 60}>
                  {c.image ? (
                    <Link href={c.href || '#'} className="card card--media" style={{ display: 'block' }}>
                      <div className="card__media"><img src={c.image} alt={c.imageAlt || c.title} /></div>
                      <div className="card__body">
                        {c.num && <span className="card__num">{c.num}</span>}
                        <h3>{c.title}</h3>
                        <p>{c.text}</p>
                        {c.href && <div className="card__foot"><span className="link-arrow">{c.cta || 'Explore'}</span></div>}
                      </div>
                    </Link>
                  ) : (
                    <div className="card" style={{ height: '100%' }}>
                      {c.num && <span className="card__num">{c.num}</span>}
                      <h3>{c.title}</h3>
                      <p>{c.text}</p>
                      {c.href && <div className="card__foot"><Link className="link-arrow" href={c.href}>{c.cta || 'Learn more'}</Link></div>}
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      );
    case 'split':
      return (
        <section className={`section${s.alt ? ' section--alt' : ''}${s.line ? ' section--line' : ''}`}>
          <div className="container">
            <div className={`split${s.reverse ? ' split--reverse' : ''}`}>
              {s.image && (
                <div className="split__media"><img src={s.image} alt={s.imageAlt || ''} /></div>
              )}
              <div>
                {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
                <h2>{s.title}</h2>
                {(s.body || []).map((p, i) => <p key={i} className={i === 0 ? 'lede' : ''} style={{ marginTop: i ? 16 : 0 }}>{p}</p>)}
                {s.bullets && (
                  <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                )}
                {s.action && <div className="btn-row"><Link className="link-arrow" href={s.action.href}>{s.action.label}</Link></div>}
              </div>
            </div>
          </div>
        </section>
      );
    case 'steps':
      return (
        <section className={`section${s.alt ? ' section--alt' : ''}`}>
          <div className="container">
            <Head eyebrow={s.eyebrow} title={s.title} text={s.text} />
            <div className="steps">
              {s.items.map((it, i) => (
                <div className="step" key={it.title}>
                  <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'gallery':
      return (
        <section className={`section${s.tight ? ' section--tight' : ''}`}>
          <div className="container">
            {(s.title || s.eyebrow) && <Head eyebrow={s.eyebrow} title={s.title} text={s.text} />}
            <div className="gallery">
              {s.items.map((g, i) => (
                <figure key={i} className={`g-${g.span || 6}`}>
                  <img src={g.src} alt={g.alt || ''} />
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    case 'statement':
      return (
        <section className="statement">
          <div className="container">
            <blockquote>{s.quote}</blockquote>
            {s.cite && <cite>{s.cite}</cite>}
          </div>
        </section>
      );
    case 'pricing':
      return (
        <section className={`section${s.alt ? ' section--alt' : ''}`}>
          <div className="container">
            <Head eyebrow={s.eyebrow} title={s.title} text={s.text} />
            <div className="plans">
              {s.items.map((p) => (
                <div className={`plan${p.featured ? ' plan--featured' : ''}`} key={p.name}>
                  <div className="plan__name">{p.name}</div>
                  <div className="plan__price">{p.price} {p.unit && <span>{p.unit}</span>}</div>
                  <p className="small muted">{p.text}</p>
                  <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <Link href={p.href || '/contact'} className={`btn${p.featured ? '' : ' btn--ghost'}`}>{p.cta || 'Enquire'}</Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'table':
      return (
        <section className={`section${s.tight ? ' section--tight' : ''}`}>
          <div className="container">
            {(s.title || s.eyebrow) && <Head eyebrow={s.eyebrow} title={s.title} text={s.text} />}
            <div className="table-wrap">
              <table className="spec">
                <thead><tr>{s.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                <tbody>
                  {s.rows.map((r, i) => (
                    <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      );
    case 'faq':
      return (
        <section className={`section${s.alt ? ' section--alt' : ''}`}>
          <div className="container container--narrow">
            {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
            {s.title && <h2 style={{ fontSize: 'clamp(30px,4vw,46px)', marginBottom: 28 }}>{s.title}</h2>}
            <Accordion items={s.items} />
          </div>
        </section>
      );
    case 'index':
      return (
        <section className="section">
          <div className="container">
            {(s.title || s.eyebrow) && <Head eyebrow={s.eyebrow} title={s.title} text={s.text} />}
            <div className="index-list">
              {s.items.map((it, i) => (
                <Link href={it.href} key={it.title}>
                  <span className="idx">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ttl">{it.title}</span>
                  <span className="meta">{it.meta}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      );
    case 'info':
      return (
        <section className="section section--tight">
          <div className="container">
            <div className="info">
              {s.items.map((it) => (
                <div key={it.label}>
                  <h4>{it.label}</h4>
                  {it.lines.map((l) => <p key={l}>{l}</p>)}
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'form':
      return (
        <section className="section">
          <div className="container">
            <div className="split" style={{ alignItems: 'start' }}>
              <div>
                {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
                <h2>{s.title}</h2>
                {(s.body || []).map((p, i) => <p key={i} style={{ marginTop: i ? 14 : 18 }} className={i === 0 ? 'lede' : ''}>{p}</p>)}
                {s.details && (
                  <div style={{ marginTop: 32, display: 'grid', gap: 18 }}>
                    {s.details.map((d) => (
                      <div key={d.label}>
                        <h4 className="mono muted" style={{ marginBottom: 4 }}>{d.label}</h4>
                        <p>{d.value}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div><ContactForm fields={s.fields} /></div>
            </div>
          </div>
        </section>
      );
    case 'cta':
      return (
        <section className="cta">
          <div className="container cta__inner">
            <div>
              <h2>{s.title}</h2>
              {s.text && <p>{s.text}</p>}
            </div>
            <Actions actions={s.actions} />
          </div>
        </section>
      );
    case 'prose':
      return (
        <section className="section">
          <div className="container">
            <div className="prose">
              {s.blocks.map((b, i) => {
                if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
                if (b.type === 'h3') return <h3 key={i}>{b.text}</h3>;
                if (b.type === 'quote') return <blockquote key={i}>{b.text}</blockquote>;
                if (b.type === 'ul') return <ul key={i}>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
                if (b.type === 'img') return <img key={i} src={b.src} alt={b.alt || ''} />;
                return <p key={i}>{b.text}</p>;
              })}
            </div>
          </div>
        </section>
      );
    case 'pageHead':
      return (
        <section className="page-head">
          <div className="container">
            {s.crumbs && (
              <div className="crumbs">
                {s.crumbs.map((c, i) => (
                  <span key={c.href + i}>
                    {c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
                    {i < s.crumbs.length - 1 ? ' /' : ''}
                  </span>
                ))}
              </div>
            )}
            <h1>{s.title}</h1>
            {s.text && <p>{s.text}</p>}
          </div>
        </section>
      );
    default:
      return null;
  }
}

export default function Sections({ items }) {
  return items.map((s, i) => <Section key={i} s={s} />);
}
