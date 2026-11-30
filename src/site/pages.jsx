import {
  email, focusAreas, linkedin, opportunitySources, partnerLogos, partners, projects, resources, services
} from './content.js';
import { ContactBand, Landscape, PageIntro, PartnerStrip } from './layout.jsx';
import { privacySections, termsSections } from './policies.js';

export function AboutPage() {
  return (
    <>
      <PageIntro title={<>About <em>InSocia.</em></>} description="InSocia Development Consultancy works at the intersection of social research, public policy and programme delivery." />
      <section className="shell split-section editorial-section">
        <h2>How we work</h2>
        <div className="reading-copy">
          <p>We work with government agencies, nonprofits, businesses and philanthropic organisations. A collaboration can begin with a policy question, a programme that needs evaluating or an idea that needs a delivery plan.</p>
          <p>We start by clarifying the decision at hand and listening to the people affected by it. We then use fieldwork, analysis and independent evaluation to understand the situation and help teams decide what to do next.</p>
        </div>
      </section>
      <section className="shell paired-panels">
        <article className="panel tone-lilac"><h2>Our mission</h2><p>Help organisations and communities use evidence to design policy, improve programmes and put their plans to work.</p></article>
        <article className="panel tone-peach"><h2>Our vision</h2><p>More equitable access to opportunities and services through accountable institutions and decisions informed by evidence.</p></article>
      </section>
      <section className="shell collaborators">
        <div className="section-top"><h2>Past collaborations</h2><a href="/partnerships" className="text-link">Our partnerships</a></div>
        <PartnerStrip logos={partnerLogos} />
      </section>
      <ContactBand />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageIntro title={<>Our <em>services.</em></>} description="Research, independent evaluation and practical support for social programmes." tone="lilac">
        <nav className="jump-links" aria-label="Service areas">
          {services.map(({ title, slug }) => <a key={slug} href={`#${slug}`}>{title}</a>)}
        </nav>
      </PageIntro>
      {services.map(({ title, slug, description, entries }) => (
        <section className="shell split-section editorial-section" id={slug} key={slug}>
          <div><h2>{title}</h2><p className="section-note">{description}</p></div>
          <div className="detail-list">
            {entries.map(([name, summary]) => <article key={name}><h3>{name}</h3><p>{summary}</p></article>)}
          </div>
        </section>
      ))}
      <ContactBand />
    </>
  );
}

export function FocusAreasPage() {
  return (
    <>
      <PageIntro title={<>Focus <em>areas.</em></>} description="Six areas where our research, evaluation and delivery work can help." />
      <section className="shell sector-grid" aria-label="Browse focus areas">
        {focusAreas.map(({ slug, title, summary, image, imageDescription }) => (
          <a key={slug} className="sector-entry" href={`/focus-areas/${slug}`}>
            <img className="sector-image" src={`/images/focus-areas/${image}`} alt={imageDescription} width="1100" height="734" loading="lazy" />
            <h2>{title}</h2><p>{summary}</p><span className="row-indicator" aria-hidden="true" />
          </a>
        ))}
      </section>
      <ContactBand />
    </>
  );
}

export function FocusAreaPage({ area }) {
  return (
    <>
      <PageIntro title={area.title} description={area.summary} section={{ href: '/focus-areas', label: 'All focus areas' }} tone="lilac" />
      <section className="shell split-section editorial-section">
        <h2>Areas of work</h2>
        <div>
          <img className="detail-image" src={`/images/focus-areas/${area.image}`} alt={area.imageDescription} width="1100" height="734" loading="lazy" />
          <ul className="lined-list">{area.keyInitiatives.map((initiative) => <li key={initiative}>{initiative}</li>)}</ul>
        </div>
      </section>
      <section className="shell section-top reading-end">
        <a className="text-link" href="/services">Explore our services</a>
        <a className="text-link" href="/focus-areas">Browse all focus areas</a>
      </section>
      <ContactBand />
    </>
  );
}

export function ProjectsPage() {
  return (
    <>
      <PageIntro title={<>Project <em>briefs.</em></>} description="Explore proposed studies and programmes in health, livelihoods and climate adaptation." tone="peach" />
      <section className="shell feature-story" aria-label="Featured project concept">
        <Landscape />
        <div>
          <p className="eyebrow">{projects[0].area}</p>
          <h2>{projects[0].title}</h2>
          <p>{projects[0].description}</p>
          <a className="text-link" href={`/projects/${projects[0].slug}`}>Read the project brief</a>
        </div>
      </section>
      <section className="shell split-section editorial-section">
        <h2>More project briefs</h2>
        <div className="index-list">
          {projects.slice(1).map((project) => (
            <a key={project.slug} href={`/projects/${project.slug}`}>
              <div><h3>{project.title}</h3><p>{project.description}</p></div>
              <span className="row-indicator" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}

export function ProjectPage({ project }) {
  return (
    <>
      <PageIntro title={project.title} description={project.description} section={{ href: '/projects', label: 'All project briefs' }} tone="peach">
        <a className="text-link" href={`/focus-areas/${project.focus}`}>{project.area}</a>
      </PageIntro>
      <section className="shell split-section editorial-section">
        <h2>Questions to explore</h2>
        <ul className="lined-list">{project.questions.map((question) => <li key={question}>{question}</li>)}</ul>
      </section>
      <ContactBand title="Interested in this area of work?" description="Get in touch to discuss the concept or share a related brief." />
    </>
  );
}

export function PartnershipsPage() {
  return (
    <>
      <PageIntro title={<>Our <em>partnerships.</em></>} description="InSocia collaborates with organisations working in research, education, community development and environmental sustainability." tone="lilac" />
      <section className="shell paired-panels" aria-label="Partner organisations">
        {partners.map((partner) => (
          <article className="panel partner-panel" key={partner.name}>
            <img src={`/images/partners/${partner.file}`} width="136" height="68" alt="" loading="lazy" />
            <p className="eyebrow">{partner.focus}</p>
            <h2>{partner.name}</h2>
            <p>{partner.description}</p>
            <a className="text-link" href={partner.website}>Visit {partner.name}</a>
          </article>
        ))}
      </section>
      <section className="shell collaborators"><h2>Past collaborations</h2><PartnerStrip logos={partnerLogos} /></section>
      <ContactBand title="Work with us" description="Tell us about your organisation and the work we could do together." />
    </>
  );
}

export function ResourcesPage() {
  return (
    <>
      <PageIntro title={<>Practical <em>resources.</em></>} description="A short checklist for commissioning social research or evaluating a programme." tone="lilac" />
      <section className="shell split-section editorial-section">
        <h2>Before you start</h2>
        <div className="detail-list">
          {resources.map(({ id, title, description }) => <article id={id} key={id}><h3>{title}</h3><p>{description}</p></article>)}
        </div>
      </section>
      <ContactBand title="Planning a study?" description="Talk to us about the questions you need answered." />
    </>
  );
}

export function NewsPage() {
  return (
    <>
      <PageIntro title={<>News &amp; <em>insights.</em></>} description="Updates from InSocia and links to resources for the development sector." />
      <section className="shell split-section editorial-section">
        <h2>Follow our work</h2>
        <div className="detail-list">
          <article><h3>InSocia on LinkedIn</h3><p>Follow our organisation for announcements and updates.</p><a className="text-link" href={linkedin}>Visit LinkedIn</a></article>
          <article><h3>Research and evaluation resources</h3><p>Read practical guidance on planning a study or commissioning an evaluation.</p><a className="text-link" href="/resources">Explore resources</a></article>
        </div>
      </section>
    </>
  );
}

export function OpportunitiesPage() {
  return (
    <>
      <PageIntro title={<>Development <em>opportunities.</em></>} description="Find requests for proposals, tenders and consultancy assignments from India and international development organisations." tone="lilac" />
      <section className="shell split-section editorial-section">
        <div><h2>Where to look</h2><p className="section-note">Check the publisher’s listing for eligibility, deadlines and submission details.</p></div>
        <div className="detail-list opportunity-list">
          {opportunitySources.map(({ name, scope, description, url }) => (
            <article key={url}>
              <p className="eyebrow">{scope}</p>
              <h3>{name}</h3>
              <p>{description}</p>
              <a className="text-link" href={url}>Browse {name}</a>
            </article>
          ))}
        </div>
      </section>
      <section className="shell split-section editorial-section">
        <h2>Working with InSocia</h2>
        <div className="reading-copy">
          <p>Explore InSocia career enquiries and partnership opportunities.</p>
          <div className="actions opportunity-actions"><a href="/careers" className="text-link">Careers</a><a href="/partnerships" className="text-link">Partnerships</a></div>
        </div>
      </section>
    </>
  );
}

export function CareersPage() {
  return (
    <>
      <PageIntro title={<>Work with <em>InSocia.</em></>} description="Interested in field research, programme evaluation or policy work? Get in touch about future opportunities." tone="lilac">
        <a className="button" href={`mailto:${email}?subject=Careers%20enquiry`}>Send a careers enquiry</a>
      </PageIntro>
      <section className="shell split-section editorial-section">
        <h2>Career enquiries</h2>
        <div className="reading-copy">
          <p>Tell us what kind of work you’re interested in, where you’re based and what experience or skills you would bring. You can include a link to your professional profile or relevant work.</p>
          <a className="text-link" href="/opportunities">Browse development opportunities</a>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  return (
    <>
      <PageIntro title={<>Let’s <em>talk.</em></>} description="Have a project, research question or partnership in mind? Tell us what you’re working on." tone="peach">
        <a className="button button-dark" href={`mailto:${email}`}>{email}</a>
      </PageIntro>
      <section className="shell split-section editorial-section">
        <h2>What to include</h2>
        <ul className="lined-list">
          <li>Your name and organisation</li>
          <li>The question or problem you’d like to work on</li>
          <li>Where the work will take place and your proposed timeline</li>
        </ul>
      </section>
      <section className="shell split-section editorial-section" id="office-location">
        <h2>Our locations</h2>
        <div className="detail-list">
          <article><h3>Bengaluru</h3><p>AECS Layout, Sanjayanagara<br />Bengaluru, Karnataka 560094</p></article>
          <article><h3>Kozhikode</h3><p>Kozhikode, Kerala 673573</p></article>
          <article><h3>Online</h3><a className="text-link" href={linkedin}>InSocia on LinkedIn</a></article>
        </div>
      </section>
    </>
  );
}

function PolicyPage({ title, description, sections, contact = email }) {
  return (
    <>
      <PageIntro title={title} description={description}><p className="policy-date">Effective 1 January 2025</p></PageIntro>
      <div className="shell policy-layout">
        <nav aria-label="On this page"><ul>{sections.map(({ id, title: heading }) => <li key={id}><a href={`#${id}`}>{heading}</a></li>)}</ul></nav>
        <div className="reading-copy">
          {sections.map(({ id, title: heading, content }) => (
            <section className="policy-section" id={id} key={id}>
              <h2>{heading}</h2>
              {content.map((block, index) => (
                typeof block === 'string'
                  ? <p key={index}>{block}</p>
                  : <ul key={index}>{block.map((item) => <li key={item}>{item}</li>)}</ul>
              ))}
            </section>
          ))}
          <section className="policy-section"><h2>Contact</h2><p>Send questions to <a className="text-link" href={`mailto:${contact}`}>{contact}</a>.</p></section>
        </div>
      </div>
    </>
  );
}

export function PrivacyPage() {
  return <PolicyPage title="Privacy policy" description="How InSocia handles information when you visit our website or contact us." sections={privacySections} contact="privacy@insocia.in" />;
}

export function TermsPage() {
  return <PolicyPage title="Terms of use" description="Terms for using the InSocia website and its materials." sections={termsSections} />;
}

export function AccessibilityPage() {
  return (
    <>
      <PageIntro title="Accessibility" description="InSocia wants its website to work for visitors with different access needs." />
      <section className="shell split-section editorial-section">
        <h2>Using this site</h2>
        <div className="reading-copy">
          <p>You can navigate with a keyboard, use the skip link to reach the main content and change your browser’s text size. The layout adapts to narrow screens and respects reduced-motion preferences.</p>
          <p>If you have trouble accessing a page, email <a className="text-link" href={`mailto:${email}?subject=Website%20accessibility`}>{email}</a> with the page address and a description of the issue.</p>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return <PageIntro title="Page not found" description="The page may have moved or the address may be incorrect."><a className="button" href="/">Back to home</a></PageIntro>;
}
