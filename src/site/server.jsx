import { renderToStaticMarkup } from 'react-dom/server';
import { email, focusAreas, linkedin, projects } from './content.js';
import { HomePage } from './home.jsx';
import { SiteLayout } from './layout.jsx';
import {
  AboutPage, AccessibilityPage, CareersPage, ContactPage, FocusAreaPage, FocusAreasPage,
  NewsPage, NotFoundPage, OpportunitiesPage, PartnershipsPage, PrivacyPage, ProjectPage,
  ProjectsPage, ResourcesPage, ServicesPage, TermsPage
} from './pages.jsx';

const origin = new URL(process.env.INSOCIA_SITE_ORIGIN || 'https://insocia.in');
if (origin.protocol !== 'https:' || origin.href !== origin.origin + '/') {
  throw new Error('INSOCIA_SITE_ORIGIN must be an HTTPS origin without a path.');
}

export const siteOrigin = origin.origin;
export const urlFor = (path) => new URL(path, siteOrigin).href;
const siteName = 'InSocia Development Consultancy';

export const pages = [
  { path: '/', title: 'Social development research and consulting', description: 'InSocia provides social research, independent evaluation, policy analysis and programme delivery support for governments, nonprofits and businesses.', content: <HomePage /> },
  { path: '/about', title: 'About InSocia', description: 'Learn about InSocia Development Consultancy and how we use social research, public policy and evaluation to support programme decisions.', content: <AboutPage /> },
  { path: '/services', title: 'Research, evaluation and programme services', description: 'Explore InSocia’s policy research, CSR and government evaluation, ESG reporting, monitoring and social programme management services.', content: <ServicesPage /> },
  { path: '/focus-areas', title: 'Social development focus areas', description: 'Explore InSocia’s work in health, education, livelihoods, gender equality, environmental sustainability and rural development.', content: <FocusAreasPage /> },
  ...focusAreas.map((area) => ({
    path: `/focus-areas/${area.slug}`, title: area.title, description: area.summary, content: <FocusAreaPage area={area} />
  })),
  { path: '/projects', title: 'Social development project briefs', description: 'Read InSocia’s project concepts for plantation worker sanitation, rural women’s entrepreneurship and climate-resilient agriculture.', content: <ProjectsPage /> },
  ...projects.map((project) => ({
    path: `/projects/${project.slug}`, title: project.title, description: project.description, content: <ProjectPage project={project} />
  })),
  { path: '/partnerships', title: 'Partnerships and past collaborations', description: 'Meet InSocia’s collaborators across research, education, social development and environmental sustainability.', content: <PartnershipsPage /> },
  { path: '/resources', title: 'Social research and evaluation resources', description: 'A practical guide to defining research questions, assessing data, choosing methods and preparing recommendations for social programmes.', content: <ResourcesPage /> },
  { path: '/news', title: 'News and insights', description: 'Find updates from InSocia and practical resources for research, evaluation and policy in the development sector.', content: <NewsPage /> },
  { path: '/opportunities', title: 'Development opportunities and tenders in India', description: 'Find development-sector requests for proposals, tenders and consultancy assignments from DevNetJobs India, UNGM and UNDP.', content: <OpportunitiesPage /> },
  { path: '/careers', title: 'Careers and research enquiries', description: 'Contact InSocia about opportunities in field research, social policy, programme evaluation and development consulting.', content: <CareersPage /> },
  { path: '/contact', title: 'Contact InSocia', description: 'Contact InSocia Development Consultancy for research, evaluation and partnership enquiries in Bengaluru and Kozhikode, India.', content: <ContactPage /> },
  { path: '/privacy-policy', title: 'Privacy policy', description: 'Read how InSocia Development Consultancy handles information from website visitors, clients and partners.', content: <PrivacyPage /> },
  { path: '/terms-of-use', title: 'Terms of use', description: 'Read the terms for using the InSocia Development Consultancy website.', content: <TermsPage /> },
  { path: '/accessibility', title: 'Website accessibility', description: 'Learn about accessibility features on the InSocia website and how to report an accessibility issue.', content: <AccessibilityPage /> }
];

const notFound = { path: '/404', title: 'Page not found', description: 'Find the page you need on the InSocia website.', status: 404, noindex: true, content: <NotFoundPage /> };
const redirects = new Map([['/terms', '/terms-of-use'], ['/dev-preview-k7x9m2p8', '/']]);
const pagesByPath = new Map(pages.map((page) => [page.path, page]));

export function getPage(path) {
  const redirect = redirects.get(path);
  if (redirect) return { redirect };
  return pagesByPath.get(path) ?? notFound;
}

function PageMetadata({ page }) {
  const title = `${page.title} | ${siteName}`;
  if (page.noindex) {
    return <><title>{title}</title><meta name="robots" content="noindex,follow" /></>;
  }

  const canonical = urlFor(page.path);
  const image = urlFor('/images/editorial/social.jpg');
  const organisation = {
    '@type': 'Organization',
    '@id': urlFor('/#organisation'),
    name: siteName,
    legalName: `${siteName} LLP`,
    url: urlFor('/'),
    logo: urlFor('/images/logo.svg'),
    email,
    sameAs: [linkedin]
  };
  const pageData = {
    '@context': 'https://schema.org',
    '@graph': [
      organisation,
      { '@type': 'WebSite', '@id': urlFor('/#website'), url: urlFor('/'), name: siteName, publisher: { '@id': organisation['@id'] } },
      { '@type': 'WebPage', '@id': canonical + '#page', url: canonical, name: page.title, description: page.description, isPartOf: { '@id': urlFor('/#website') }, inLanguage: 'en-IN' }
    ]
  };

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Tea-growing hills in Kerala" />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageData).replace(/</g, '\\u003c') }} />
    </>
  );
}

export function renderPage(template, page) {
  const head = renderToStaticMarkup(<PageMetadata page={page} />);
  const body = renderToStaticMarkup(<SiteLayout path={page.path}>{page.content}</SiteLayout>);
  return template.replace('<!--site-head-->', () => head).replace('<!--site-body-->', () => body);
}
