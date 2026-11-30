import { focusAreas as originalFocusAreas } from '../data/focusAreas.js';

export const email = 'connect@insocia.in';
export const linkedin = 'https://www.linkedin.com/company/insocia-consultancy/';
export const opportunitySources = [
  {
    name: 'DevNetJobs India', scope: 'India',
    description: 'Requests for proposals, tenders and assignments from organisations in India’s development sector.',
    url: 'https://www.devnetjobsindia.org/rfp_assignments.aspx'
  },
  {
    name: 'United Nations Global Marketplace', scope: 'International',
    description: 'Procurement notices across UN agencies. Filter by beneficiary country, agency and notice type.',
    url: 'https://www.ungm.org/Public/Notice'
  },
  {
    name: 'UNDP Procurement Notices', scope: 'International',
    description: 'Search UNDP’s requests for proposals, expressions of interest and individual contractor notices.',
    url: 'https://procurement-notices.undp.org/'
  }
];

export const navigation = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Focus areas', path: '/focus-areas' },
  { label: 'Projects', path: '/projects' },
  { label: 'Opportunities', path: '/opportunities' }
];

export const services = [
  {
    slug: 'research-policy',
    title: 'Research & policy',
    description: 'Field research, policy analysis and advocacy to guide decisions about social programmes.',
    entries: [
      ['Policy research and analysis', 'Review regulations, assess risks and examine how policy options could play out in practice.'],
      ['Social impact research', 'Design baseline and endline studies, needs assessments and fieldwork with methods suited to the communities involved.'],
      ['Advocacy and policy development', 'Build the case for policy change through briefs, stakeholder engagement and coalition building.']
    ]
  },
  {
    slug: 'monitoring-evaluation',
    title: 'Monitoring & evaluation',
    description: 'Independent assessments of what a programme achieved, who it reached and where it can improve.',
    entries: [
      ['Monitoring and evaluation', 'Define outcomes, select indicators and build reporting tools that programme teams can use.'],
      ['CSR impact evaluation', 'Assess corporate social responsibility programmes and identify where resources can have a greater effect.'],
      ['ESG evaluation and reporting', 'Assess environmental, social and governance performance using public data and documented methods.'],
      ['Philanthropic programme assessment', 'Review grant design, funding allocation and outcomes to inform future funding decisions.'],
      ['Government project evaluation', 'Examine delivery, costs and outcomes and identify gaps between policy and implementation.']
    ]
  },
  {
    slug: 'programme-management',
    title: 'Programme management',
    description: 'Practical support to design programmes, coordinate partners and track delivery.',
    entries: [
      ['Programme design', 'Turn research findings into a practical delivery plan with responsibilities, milestones and measures of success.'],
      ['Implementation support', 'Coordinate partners, monitor progress and help teams respond to risks as they emerge.']
    ]
  }
];

const focusSlugs = ['health-wellbeing', 'education-skills', 'sustainable-livelihoods', 'gender-equality', 'environmental-sustainability', 'rural-development'];
const focusImageDescriptions = [
  'Two runners on a beach at sunset',
  'Students gathered in a school courtyard',
  'Workers sorting produce outdoors',
  'People gathered in a village courtyard',
  'A wooded slope above rows of tea bushes',
  'Workers spreading a harvest to dry'
];
const focusSummaries = [
  'Health access, primary care and community health systems.',
  'Education access, classroom outcomes and pathways into employment.',
  'Enterprise, financial inclusion and ways to build more secure livelihoods.',
  'Policies and programmes that widen access to resources and opportunities.',
  'Climate adaptation, water management and environmental equity.',
  'Agriculture, rural economies and the institutions that support them.'
];

export const focusAreas = originalFocusAreas.map((area, index) => ({
  ...area,
  slug: focusSlugs[index],
  imageDescription: focusImageDescriptions[index],
  summary: focusSummaries[index]
}));

export const projects = [
  {
    slug: 'water-sanitation-tea-plantation',
    title: 'Water and sanitation for tea plantation workers',
    area: 'Health & wellbeing',
    focus: 'health-wellbeing',
    description: 'A study concept on access to safe drinking water and sanitation in tea plantation communities.',
    questions: [
      'How reliably can workers and their households access safe water?',
      'What barriers affect access to sanitation at work and at home?',
      'Which improvements should employers and local institutions prioritise?'
    ]
  },
  {
    slug: 'rural-women-entrepreneurship',
    title: 'Rural women’s entrepreneurship',
    area: 'Gender equality & inclusion',
    focus: 'gender-equality',
    description: 'A programme concept on the barriers rural women face when starting and growing enterprises.',
    questions: [
      'Which barriers to finance and markets matter most to local entrepreneurs?',
      'Where could mentoring or skills training make a difference?',
      'How would programme teams track participation and changes in income?'
    ]
  },
  {
    slug: 'climate-resilient-agriculture',
    title: 'Climate-resilient agriculture',
    area: 'Environmental sustainability',
    focus: 'environmental-sustainability',
    description: 'A research concept on adaptation practices for farmers facing changing rainfall and growing conditions.',
    questions: [
      'Which climate risks do farmers report across planting and harvest seasons?',
      'Which water and soil management practices are financially workable?',
      'What support do farmers need to test and adopt those practices?'
    ]
  }
];

export const partnerLogos = [
  { name: 'ImpactDash', file: 'impact-dash.png' },
  { name: 'CIGI', file: 'cigi.png' },
  { name: 'M. S. Swaminathan Research Foundation', file: 'mssrf.png' },
  { name: 'People’s Foundation', file: 'peoples-foundation.png' },
  { name: 'IIMAD', file: 'iimad.png' },
  { name: 'Magic Bus', file: 'magic-bus.png' },
  { name: 'StepBeta', file: 'stepbeta.png' }
];

export const partners = [
  {
    name: 'TrashTrek Ecosolutions', file: 'trash-trek.webp', focus: 'Waste management',
    description: 'Waste management, environmental awareness and community engagement.',
    website: 'https://trashtrekes.com/'
  },
  {
    name: 'TutKiD', file: 'tutkid.webp', focus: 'Education and child development',
    description: 'Educational programme delivery, learning outcomes and child development.',
    website: 'https://tutkid.com/'
  }
];

export const resources = [
  {
    id: 'knowledge-hub', title: 'Start with the decision',
    description: 'Before commissioning research, write down the decision it will inform, who will make it and when the evidence is needed.'
  },
  {
    id: 'data-repository', title: 'Check the data you already have',
    description: 'List the data your team collects, who owns it and how often it is updated. Look for gaps in coverage before planning new fieldwork.'
  },
  {
    id: 'methodology-center', title: 'Choose methods that fit the question',
    description: 'Use interviews to investigate how people experience a programme. Use surveys or administrative records to estimate how common an experience is.'
  },
  {
    id: 'policy-lab', title: 'Make recommendations usable',
    description: 'Connect each recommendation to the finding behind it, the team responsible for acting and the practical constraints they will face.'
  },
  {
    id: 'training', title: 'Plan how the team will use the findings',
    description: 'Set aside time to discuss the findings with programme staff and agree which decisions, indicators or routines will change.'
  }
];

export const photo = {
  alt: 'Tea bushes and trees across the rolling hills of Kerala',
  src: '/images/editorial/kerala-tea-hills.webp',
  srcSet: '/images/editorial/kerala-tea-hills-small.webp 720w, /images/editorial/kerala-tea-hills.webp 1600w',
  width: 1600, height: 1063,
  credit: 'https://commons.wikimedia.org/wiki/File:Tea_plantations_as_far_as_eye_can_see_(28656050782).jpg'
};
