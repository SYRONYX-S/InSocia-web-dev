# InSocia Development Consultancy

A static React website. Vite builds the styles and mobile navigation script, and React renders a complete HTML file for each public route. The site can be hosted on Vercel using the included configuration.

## Run locally

Requires Node.js 20.19+ within the 20.x release line, or Node.js 22.12+.

```sh
npm ci
npm start
```

Open http://127.0.0.1:3000. Run `npm test` to build the site and check route metadata, links, assets and indexing. Run `npm run preview` after building to serve the production output at http://127.0.0.1:4173.

The build writes production files to `dist/`. Set `INSOCIA_SITE_ORIGIN` to the production HTTPS origin if it differs from `https://insocia.in`. Vercel serves the generated pages at clean URLs and uses the included 404 page.

## Content and design audit

| Area | Findings and corrections |
| --- | --- |
| Site-wide design | The original repeated gradients, translucent cards, badges and animations throughout the site. The redesign uses a shared editorial grid, the supplied InSocia logo, native menus and self-hosted typography. The homepage opens with a split, photo-led hero and a featured project brief. [Arc](https://arc.net/), [Neutra VDL](https://neutra-vdl.org/) and [Awwwards’ design guidance](https://assets.awwwards.com/awards/gallery/2023/07/HOT-RIGHT-NOW-BOOK-2023.pdf#page=113) informed navigation and editorial hierarchy. |
| Home, About and Partnerships | Removed inconsistent impact totals, sample staff portraits and unsupported testimonials. Retained the existing organisation description and collaborator artwork. |
| Services and Focus areas | Consolidated repeated copy and kept the existing practice areas. Added accessible service jump links and six focus-area pages to resolve dead links. |
| Projects | Restored three project links as briefs with questions to explore. The supplied material did not document completed outcomes for these projects. |
| Resources, News and Careers | Replaced missing downloads, example stories and placeholder subscription actions with usable guidance, an update source and a careers enquiry link. |
| Opportunities | Links to the original request-for-proposal and tender listings at DevNetJobs India, UNGM and UNDP. Publishers control the live notices and deadlines. [DevNetJobs India’s terms](https://www.devnetjobsindia.org/termsofuse.aspx) allow links and require prior permission to reproduce listing content. |
| Contact | The previous form simulated submission and logged visitor input. Contact now opens a draft in the visitor’s email client. Removed conflicting sample telephone numbers. |
| SEO and accessibility | Generates semantic HTML, unique titles and descriptions, canonical URLs, social cards, organisation structured data, a sitemap and robots directives. Added a keyboard-operable mobile menu, skip link, visible focus states and a real 404 response. |
| Dependencies and security | The old lockfile had 68 npm advisories. Replaced Create React App and unused UI packages with React 19.3.1, React DOM 19.3.1 and Vite 8.4.0. The replacement lockfile reports zero npm advisories. Removed the legacy third-party form code and configured a restrictive content security policy and security headers for Vercel. |

Edit route metadata in `src/site/server.jsx`, service and opportunity content in `src/site/content.js`, and shared styles in `src/site/site.css`. Real team profiles, case-study results, downloadable publications and openings require source material from InSocia before inclusion.

## Asset credits

The homepage landscape, project landscape and social preview use [Tea plantations as far as eye can see](https://commons.wikimedia.org/wiki/File:Tea_plantations_as_far_as_eye_can_see_(28656050782).jpg) by shankar s., licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). The displayed and social versions are resized and cropped. Instrument Serif and Manrope use the SIL Open Font License. The license files are in `public/fonts/`.
