import { focusAreas, partnerLogos, projects, services } from './content.js';
import { ContactBand, Landscape, PartnerStrip } from './layout.jsx';

function FeaturedProject() {
  const project = projects[0];

  return (
    <section className="shell featured-project" aria-labelledby="featured-heading">
      <div className="featured-copy">
        <p className="eyebrow">Featured project concept</p>
        <h2 id="featured-heading">{project.title}</h2>
        <p>{project.description}</p>
        <a className="text-link" href={`/projects/${project.slug}`}>Read the project brief</a>
      </div>
      <img className="featured-image" src="/images/focus-areas/environmental-sustainability.webp"
        alt="Trees and rows of bushes on a tea plantation slope" width="1100" height="734" loading="lazy" />
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <section className="shell home-hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="brand-dot" aria-hidden="true" />Social development consultancy</p>
          <h1>Research for<br /><em>better decisions.</em></h1>
          <p className="lede">InSocia helps governments, nonprofits and businesses understand what works, who it reaches and how to improve it.</p>
          <div className="actions">
            <a className="button" href="/services">Explore our services</a>
            <a className="text-link" href="/about">About InSocia</a>
          </div>
        </div>
        <Landscape priority />
      </section>

      <section className="shell split-section service-preview" aria-labelledby="home-services">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 id="home-services">From research<br /><em>to delivery.</em></h2>
        </div>
        <div className="index-list">
          {services.map((service) => (
            <a href={`/services#${service.slug}`} key={service.slug}>
              <div><h3>{service.title}</h3><p>{service.description}</p></div>
              <span className="row-indicator" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <FeaturedProject />

      <section className="shell split-section home-focus" aria-labelledby="home-focus">
        <div>
          <p className="eyebrow">Sectors</p>
          <h2 id="home-focus">Where we work</h2>
          <p className="section-note">From primary care and schools to climate adaptation and rural livelihoods.</p>
        </div>
        <ul className="focus-index">
          {focusAreas.map((area) => (
            <li key={area.slug}><a href={`/focus-areas/${area.slug}`}>{area.title}</a></li>
          ))}
        </ul>
      </section>

      <section className="shell collaborators" aria-labelledby="home-collaborators">
        <div className="section-top"><h2 id="home-collaborators">Past collaborations</h2><a href="/partnerships" className="text-link">Our partnerships</a></div>
        <PartnerStrip logos={partnerLogos} />
      </section>
      <ContactBand />
    </>
  );
}
