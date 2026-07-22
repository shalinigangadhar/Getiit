/* ==========================================================================
   GETIIT — Content / data layer
   Single source of truth for site copy. Edit here to change wording site-wide.
   Sourced from the business plan; inferred items are marked with a comment.
   ========================================================================== */

export const brand = {
  name: 'GETIIT',
  full: 'Global Electronic Transformation & Innovative Information Technology',
  founded: 2007,
  email: 'info@getiit.in',
  phone: '+91 94831 13333',
  phoneHref: '+919483113333',
  web: 'www.getiit.in',
  address: 'Judicial Layout, Bengaluru 560076, India',
  vision: { label: 'Enabling Freedom', text: 'Giving clients the insight and capability to achieve superior results.' },
  mission: { label: 'Enabling Transformation', text: 'Helping clients transform and perform through technology.' },
}

export const nav = [
  { label: 'Capabilities', to: '/capabilities' },
  { label: 'Industries & Education', to: '/industries' },
  { label: 'Approach', to: '/approach' },
  { label: 'Contact', to: '/contact' },
]

export const hero = {
  eyebrow: 'IT consulting for education & enterprise',
  title: 'Enabling transformation — from the classroom to the enterprise.',
  lead: 'GETIIT helps universities, colleges and growing organisations replace disconnected systems with business applications, analytics, cloud and mobile solutions that actually work together.',
  ctaPrimary: { label: 'Start a conversation', to: '/contact' },
  ctaSecondary: { label: 'Explore capabilities', to: '/capabilities' },
  support: ['Vendor-neutral advice', 'Collaborative delivery', 'ISO 9001 quality'],
}

export const trust = [
  { strong: 'Since 2007', label: 'Working in IT services' },
  { strong: 'Education-first', label: 'Sector specialists' },
  { strong: 'Onshore–offshore', label: 'Flexible delivery' },
  { strong: 'ISO 9001', label: 'Quality practices' },
]

export const educationSolutions = {
  title: 'Education technology',
  eyebrow: 'Our specialisation',
  intro: 'A connected platform for how institutions teach, enrol and operate — built for higher, professional, vocational and technical education.',
  items: [
    'E-learning & live streaming',
    'Digital library & asset management',
    'Assessment & attendance management',
    'Online qualifications',
    'Real-time reporting & dashboards',
    'Campus network & learning resources',
  ],
}

export const pillars = [
  {
    key: 'apps',
    title: 'Business Applications',
    body: 'Run finance, people, supply chain and operations on connected systems instead of silos.',
    detail: 'Financial management, human capital, supply chain, asset & procurement, and customer relationship management — integrated so information flows instead of stalling in silos.',
  },
  {
    key: 'analytics',
    title: 'Analytics',
    body: 'Turn operational data into decisions with reporting, business intelligence and performance dashboards.',
    detail: 'Applied analytics, business intelligence, data warehousing and performance management that make the numbers usable for the people who act on them.',
  },
  {
    key: 'cloud',
    title: 'Cloud',
    body: 'Move applications and infrastructure to the cloud with SaaS, managed platforms and virtualisation.',
    detail: 'Cloud business applications, managed platforms and virtualisation — adopted without a large upfront investment and scaled as you grow.',
  },
  {
    key: 'mobile',
    title: 'Mobile',
    body: 'Put services in people’s hands with mobile apps, managed mobility and secure device management.',
    detail: 'Line-of-business and consumer mobile apps, managed mobility and secure device management that reach students, staff and customers wherever they are.',
  },
]

export const educationDomains = [
  'Higher Education',
  'Professional Education',
  'Vocational Education',
  'Technical Education',
  'Not-for-profits',
  'Smart education in government',
]

export const industries = [
  'Automotive',
  'Distribution',
  'Energy, Utilities & Chemicals',
  'Financial Services',
  'Health Care',
  'Life Sciences',
  'Manufacturing',
  'Public Sector',
  'Retail',
  'Telecom, Media & Entertainment',
]

// Approach step packaging is inferred, but each is grounded in the plan's language.
export const approach = [
  { num: '01', title: 'Listen', body: 'Understand your situation and priorities before suggesting anything.' },
  { num: '02', title: 'Design', body: 'Blueprint a solution mapped to realistic, agreed goals.' },
  { num: '03', title: 'Build & implement', body: 'Deliver with best practices and ISO 9001 quality control.' },
  { num: '04', title: 'Optimise & manage', body: 'Support the full lifecycle of your applications.' },
]

// Model names are from the plan; one-line descriptions are inferred from their
// standard industry meaning to make the list useful to a visitor.
export const engagementModels = [
  { name: 'Onsite–Offshore', desc: 'A blended team — some with you on site, the rest delivering from our development centres.' },
  { name: 'Fixed Price', desc: 'An agreed scope for an agreed price, so the budget is known up front.' },
  { name: 'Time & Material', desc: 'Pay for effort as you go — best when the scope will evolve.' },
  { name: 'Offshore Dedicated Development Centre', desc: 'A ring-fenced team working exclusively on your roadmap.' },
  { name: 'Global Resourcing', desc: 'The right skills sourced across our locations, when you need them.' },
  { name: 'SaaS Infrastructure', desc: 'Consume the solution as a managed subscription service.' },
  { name: 'Virtual Development Centre', desc: 'A distributed team that operates as one extension of yours.' },
  { name: 'Build-Operate-Transfer', desc: 'We build and run the capability, then hand it over to you.' },
]

export const pricing = [
  'Flat fees for core consulting & advisory — not just hourly billing.',
  'Rates kept below the market average.',
  'Discounts for startups, non-profits, cooperatives and small social enterprises.',
]

export const differentiators = [
  { title: 'Education domain depth', body: 'Teams devoted to the real challenges of the education sector.' },
  { title: 'Vendor-neutral', body: 'Independent of software editors and hardware makers — so advice serves you, not a licence.' },
  { title: 'Flexible global delivery', body: 'Eight engagement models, onshore and offshore, sized to your project.' },
  { title: 'Predictable, fair pricing', body: 'Flat fees, below-market rates and discounts for smaller organisations.' },
]

export const contactSectors = [
  'Higher Education',
  'Professional, Vocational or Technical Education',
  'Government or Non-profit',
  'Other enterprise',
]
