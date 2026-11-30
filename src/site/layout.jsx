import { email, linkedin, navigation, photo } from './content.js';

const footerLinks = [
  ['Partnerships', '/partnerships'],
  ['Resources', '/resources'],
  ['News', '/news'],
  ['Careers', '/careers']
];

function Brand() {
  return (
    <a className="brand" href="/" aria-label="InSocia home">
      <img src="/images/logo.svg" alt="" width="127" height="40" />
    </a>
  );
}

function NavLinks({ path }) {
  return navigation.map(({ label, path: href }) => (
    <a key={href} href={href} aria-current={path === href ? 'page' : undefined}
      className={path.startsWith(href + '/') ? 'section-current' : undefined}>
      {label}
    </a>
  ));
}

export function SiteLayout({ path, children }) {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header shell">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation"><NavLinks path={path} /></nav>
        <a className="button button-small header-contact" href="/contact" aria-current={path === '/contact' ? 'page' : undefined}>Get in touch</a>
        <details className="mobile-menu">
          <summary><span className="menu-icon" aria-hidden="true" />Menu</summary>
          <nav aria-label="Main navigation" className="mobile-nav">
            <NavLinks path={path} />
            <a href="/contact" aria-current={path === '/contact' ? 'page' : undefined}>Get in touch</a>
          </nav>
        </details>
      </header>
      <main id="content" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-main">
            <div className="footer-brand">
              <Brand />
              <p>InSocia Development Consultancy LLP</p>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
            <nav aria-label="Services and work">
              {navigation.map(({ label, path: href }) => <a key={href} href={href}>{label}</a>)}
            </nav>
            <nav aria-label="More about InSocia">
              {footerLinks.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
              <a href={linkedin}>LinkedIn</a>
            </nav>
            <div className="footer-location">
              <p>Bengaluru, Karnataka<br />Kozhikode, Kerala</p>
              <a href="/contact">Contact InSocia</a>
            </div>
          </div>
          <div className="footer-base">
            <span>© {new Date().getUTCFullYear()} InSocia</span>
            <nav aria-label="Site policies">
              <a href="/privacy-policy">Privacy</a>
              <a href="/terms-of-use">Terms</a>
              <a href="/accessibility">Accessibility</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

export function PageIntro({ title, description, section, tone = 'plain', children }) {
  return (
    <section className={`shell page-intro tone-${tone}`}>
      {section && <a className="eyebrow back-link" href={section.href}>{section.label}</a>}
      <h1>{title}</h1>
      <p className="lede">{description}</p>
      {children}
    </section>
  );
}

export function ContactBand({ title = 'Have a project in mind?', description = 'Tell us what you’re working on and where you could use support.' }) {
  return (
    <section className="shell contact-band">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a className="button button-dark" href="/contact">Get in touch</a>
    </section>
  );
}

export function Landscape({ priority = false }) {
  return (
    <figure className="landscape">
      <img src={photo.src} srcSet={photo.srcSet} sizes={priority ? '(max-width: 800px) 92vw, 48vw' : '(max-width: 620px) 92vw, 55vw'}
        alt={photo.alt} width={photo.width} height={photo.height}
        loading={priority ? undefined : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
      <figcaption>
        <span>Tea country, Kerala</span>
        <span><a href={photo.credit}>shankar s.</a><span aria-hidden="true"> · </span><a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></span>
      </figcaption>
    </figure>
  );
}

export function PartnerStrip({ logos }) {
  return (
    <ul className="partner-strip">
      {logos.map(({ name, file }) => (
        <li key={file}><img src={`/images/partners/${file}`} alt={name} width="132" height="58" loading="lazy" /></li>
      ))}
    </ul>
  );
}
