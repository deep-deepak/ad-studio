/* ============================================================
   AD Studio: saara content yahin edit karo.
   Naya project add karna ho to PROJECTS array me ek object jodo.
   url: null  => "Private build" dikhega (link nahi).
   kind: 'site' | 'dash' | 'app'  => card ka mockup style.
   ============================================================ */

export type Category = 'Website' | 'Platform' | 'Healthcare' | 'Dashboard' | 'Commerce';
export type Kind = 'site' | 'dash' | 'app';

export interface Project {
  name: string;
  cat: Category;
  kind: Kind;
  color: string;
  desc: string;
  stack: string[];
  url: string | null;
  more?: string[];
  /** Screenshot in /public/shots (1440×900). Missing => coloured mockup is shown. */
  shot?: string;
}

export const STUDIO = {
  name: 'AD Studio',
  tagline: 'Design. Develop. Deliver.',
  email: 'Abhishektripathi842@gmail.com',
  phone: '+91 73888 73065',
  location: 'India · working worldwide',
  founder: {
    name: 'Abhishek Tripathi',
    role: 'Founder (Project Manager)',
    photo: '/founder.jpg',
    bio: 'Abhishek runs every AD Studio project personally, from the first call and scope to design reviews, weekly demos and launch day. One point of contact, start to finish.',
  },
};

export const PROJECTS: Project[] = [
  { name: 'Orvo', shot: '/shots/orvo.jpg', cat: 'Healthcare', kind: 'dash', color: '#0f9d8a',
    desc: 'Full healthcare suite: EMR workspace, clinic hub, patient kiosk, doctor profiles, lab stack, billing, super-admin and analytics, all under one login.',
    stack: ['React 19', 'Next.js 16', 'Node', 'Socket.io', 'Agora', 'Drizzle'],
    url: 'https://dr.orvo.app', more: ['orvo.app', 'profile.orvo.app', 'elabs.orvo.app'] },

  { name: 'FollowMyBrand', shot: '/shots/followmybrand.jpg', cat: 'Website', kind: 'site', color: '#ff5b3a',
    desc: 'Marketing site for a social media agency: packages, lead capture, SEO-first pages and a small JSON-backed API.',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind v4', 'Express 5'],
    url: 'https://www.followmybrand.com' },

  { name: 'Hear The Crowd', shot: '/shots/hear-the-crowd.jpg', cat: 'Platform', kind: 'app', color: '#7b3fe4',
    desc: 'Gig reviews by fans, for fans. Live-music review platform with the CrowdScore rating, artist and venue pages.',
    stack: ['Next.js 16', 'Express 5', 'Prisma', 'PostgreSQL', 'S3'],
    url: 'https://www.hearthecrowd.com' },

  { name: 'Holism', shot: '/shots/holism.jpg', cat: 'Healthcare', kind: 'dash', color: '#3f8f5f',
    desc: 'Practice management for holistic health practitioners: bookings, client records, group sessions and in-app video calls.',
    stack: ['Next.js 16', 'React 19', 'Agora RTC', 'Google Maps', 'React Query'],
    url: 'https://theholismhealth.com' },

  { name: 'Thalos', cat: 'Platform', kind: 'site', color: '#1d4ed8',
    desc: 'Secure wholesale resource portal for healthcare professionals, with training library, ordering and Square invoicing.',
    stack: ['Next.js 16', 'Express 5', 'MongoDB', 'Square', 'S3'],
    url: 'https://secure.thaloshq.com' },

  { name: 'KinectCredit', shot: '/shots/kinect-credit.jpg', cat: 'Platform', kind: 'dash', color: '#0e7490',
    desc: 'Lending platform with broker portal, risk and default analysis, cohort reports and P&L summaries. AWS with CI/CD.',
    stack: ['Next.js 16', 'NestJS', 'Prisma', 'PostgreSQL', 'AWS'],
    url: 'https://kinectcredit.com' },

  { name: 'Vantage Capital OS', cat: 'Dashboard', kind: 'dash', color: '#111827',
    desc: 'Private deal and investor platform: deal profitability ledger, capital deployed vs returned, investor statements and bonuses.',
    stack: ['Next.js 15', 'Redux', 'Recharts', 'Express 5', 'MongoDB'],
    url: null },

  { name: 'Hubtiger Directory', cat: 'Platform', kind: 'site', color: '#e11d48',
    desc: 'Directory of bike repair shops across Australia. Google Places listings that owners can claim, edit and make bookable.',
    stack: ['Next.js 16', 'PostgreSQL', 'Google Places', 'Azure'],
    url: null },

  { name: 'BNBNET', shot: '/shots/bnbnet.jpg', cat: 'Platform', kind: 'dash', color: '#f59e0b',
    desc: 'Estimate-to-invoice software for contractors: vendor estimates, approvals, job tracking and AI-assisted conversions.',
    stack: ['React 19', 'Vite', 'Express 5', 'MongoDB', 'OpenAI'],
    url: 'https://bnbnet.co' },

  { name: 'Rocket Rebates', cat: 'Platform', kind: 'site', color: '#ea580c',
    desc: 'Subscription platform that keeps energy consultants and installers on top of rebate programs and updates.',
    stack: ['React', 'Vite', 'Node', 'Payments'],
    url: null }, // rocketrebates.com DNS resolve nahi ho raha (20 Dec 2026)

  { name: 'Uplevelit', shot: '/shots/uplevelit.jpg', cat: 'Platform', kind: 'app', color: '#4f46e5',
    desc: 'Learning platform with live courses, AI skills tracks, paid questions and expert feedback.',
    stack: ['React 19', 'Framer Motion', 'Firebase', 'React Query'],
    url: 'https://uplevelit.com' },

  { name: 'High Yield Rheumatology', shot: '/shots/rheumatology.jpg', cat: 'Platform', kind: 'app', color: '#be185d',
    desc: 'Exam-prep platform for rheumatology: timed exams, progress tracking, subscription plans and admin console.',
    stack: ['React 19', 'Express 5', 'MongoDB', 'Stripe'],
    url: 'https://www.highyieldrheumatology.com' },

  { name: 'Dressing Life', shot: '/shots/dressing-life.jpg', cat: 'Commerce', kind: 'site', color: '#a16207',
    desc: 'Fashion store "Wear Your Story" with admin panel, order alerts, low-stock alerts and Razorpay checkout.',
    stack: ['React 19', 'Zustand', 'Express', 'MongoDB', 'Razorpay'],
    url: 'https://dressing-life.vercel.app' },

  { name: 'Snowgum', shot: '/shots/snowgum.jpg', cat: 'Commerce', kind: 'site', color: '#7a1f2b',
    desc: 'Shopify storefront for an Australian travel and adventurewear brand: collections, club pricing, clearance and seasonal sale campaigns.',
    stack: ['Shopify', 'Liquid', 'JavaScript'],
    url: 'https://snowgum.com.au/collections/mens-shirts' },

  { name: 'Gavan Graham', shot: '/shots/gavan-graham.jpg', cat: 'Website', kind: 'site', color: '#0f766e',
    desc: 'Corporate site with a custom admin CMS for services, industries, customers and blogs.',
    stack: ['React 19', 'NestJS', 'TypeORM', 'PostgreSQL'],
    url: 'https://gavangraham.com' },

  { name: 'Dockside Management', cat: 'Dashboard', kind: 'dash', color: '#0369a1',
    desc: 'Yacht agency system for the Caribbean: clearance, concierge, logistics, quoting, packing and accounting.',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Zustand'],
    url: null },

  { name: 'Construction Tracking Portal', cat: 'Dashboard', kind: 'dash', color: '#b45309',
    desc: 'Multi-tenant construction tracking with tenant onboarding, verification flows and live reports.',
    stack: ['Next.js 15', 'Redux', 'Firebase', 'Cypress'],
    url: null },

  { name: 'Millerton Pastry Forecasting', cat: 'Dashboard', kind: 'dash', color: '#9a3412',
    desc: 'Toast POS sales import, inventory positions and demand forecasting for a café and bakery group.',
    stack: ['Next.js 15', 'PostgreSQL', 'Python', 'Chart.js'],
    url: null },

  { name: 'Community Services Command Centre', cat: 'Dashboard', kind: 'dash', color: '#334155',
    desc: 'Business command centre: payroll funding gaps, aged receivables, incidents and staffing status at a glance.',
    stack: ['React', 'TypeScript', 'Python'],
    url: null },

  { name: 'Patrick & Son Provisions', cat: 'Commerce', kind: 'site', color: '#15803d',
    desc: 'Wholesale food ordering: beverage, frozen and warehouse catalogues with partner accounts.',
    stack: ['Next.js 15', 'Redux', 'Express', 'MongoDB', 'S3'],
    url: null },

  { name: 'Design Cake', cat: 'Commerce', kind: 'app', color: '#db2777',
    desc: 'Custom cookie and cake design software: customers design, the bakery quotes and produces.',
    stack: ['React', 'Redux', 'Express', 'MongoDB'],
    url: null },

  { name: 'Cardboard Cove Hunt', shot: '/shots/cardboard-cove.jpg', cat: 'Platform', kind: 'app', color: '#d97706',
    desc: 'Live QR-code scavenger hunt: players scan checkpoints, scores update in real time.',
    stack: ['React', 'Framer Motion', 'Socket.io', 'MongoDB'],
    url: 'https://cardboardcovehunt-1.onrender.com' },

  { name: 'Penbook', cat: 'Platform', kind: 'app', color: '#6d28d9',
    desc: "Social reading and writing community: publish books, read members' work, follow writers.",
    stack: ['React 19', 'GSAP', 'NestJS', 'MongoDB', 'Docker'],
    url: null },

  { name: 'KD Shopfronts & Shutters', shot: '/shots/kd-shopfronts.jpg', cat: 'Website', kind: 'site', color: '#1e3a8a',
    desc: 'Service website for shopfronts, roller shutters and sliding doors, built for local SEO.',
    stack: ['Next.js 15', 'SEO', 'Sitemap'],
    url: 'https://kdshopfrontandshutters.com' },

  { name: 'KPI Shopfitter', shot: '/shots/kpi-shopfitter.jpg', cat: 'Website', kind: 'site', color: '#0c4a6e',
    desc: 'UK shopfitting and security shutters website with service pages and a lead-first process section.',
    stack: ['Next.js 15', 'SEO', 'Sitemap'],
    url: 'https://kpishopfitter.co.uk' },

  { name: 'Ascendly Digital', cat: 'Website', kind: 'site', color: '#2563eb',
    desc: 'Full-service growth agency site: SEO, paid media, social, content and CRO services.',
    stack: ['Next.js 15', 'React 19', 'SEO'],
    url: null }, // ascendlydigital.com DNS resolve nahi ho raha (20 Dec 2026)

  { name: 'Skyexch', shot: '/shots/skyexch.jpg', cat: 'Website', kind: 'site', color: '#047857',
    desc: 'Content-heavy sports and gaming information site with dozens of SEO landing pages.',
    stack: ['Next.js 15', 'SEO', 'Sitemap'],
    url: 'https://skyexchin.com' },

  { name: 'NPC Regionals Chandigarh', cat: 'Website', kind: 'site', color: '#b91c1c',
    desc: 'Event site for a 2026 bodybuilding championship: categories, schedule and registrations.',
    stack: ['React 19', 'Vite'],
    url: null },

  { name: 'ApexFit Gym', cat: 'Website', kind: 'site', color: '#18181b',
    desc: 'Gym website with programmes, trainers and membership plans.',
    stack: ['React 19', 'Vite'],
    url: null },
];

export const SERVICES = [
  { t: 'Design.', p: 'Brand-led interfaces that look sharp on day one and stay easy to use on day one hundred.',
    items: ['UI / UX design', 'Design systems', 'Landing pages', 'Prototypes'] },
  { t: 'Develop.', p: 'Fast, typed, tested code across the stack, from marketing sites to multi-tenant SaaS.',
    items: ['Next.js & React', 'Node, NestJS, Express', 'PostgreSQL & MongoDB', 'Payments, video, realtime'] },
  { t: 'Deliver.', p: 'Shipped, monitored and handed over cleanly, with CI/CD and docs your team can run with.',
    items: ['AWS, Azure, Vercel', 'CI/CD pipelines', 'SEO & performance', 'Support & handover'] },
];

export const STEPS = [
  { t: 'Discover', p: 'We map goals, users and scope into a clear brief.', s: 'Week 1' },
  { t: 'Design', p: 'Wireframes, then polished screens you can click through.', s: 'Week 1–2' },
  { t: 'Build', p: 'Weekly demos on a live staging link, no black boxes.', s: 'Week 2–6' },
  { t: 'Launch', p: 'Go-live with tests, analytics, SEO and monitoring in place.', s: 'Launch day' },
  { t: 'Grow', p: 'Iterate on real usage data, add features, keep it fast.', s: 'Ongoing' },
];

/** Live + screenshot first, then live only, then private builds; file order kept within each group. */
const rank = (p: Project) => (p.url && p.shot ? 0 : p.url ? 1 : 2);
export const ORDERED: Project[] = PROJECTS.map((p, i) => ({ p, i }))
  .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
  .map(({ p }) => p);

/* ============================================================
   Testimonials: sirf asli clients ke words, unki permission ke saath.
   Naya review aaye to yahan ek object jodo.
   ============================================================ */
export interface Testimonial {
  quote: string;
  name: string;
  /** Short line under the name, e.g. company or project type. */
  meta: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'I had a great experience working with your team. I am very satisfied with the quality of the work delivered, as assured during the discovery process. Final website definitely meets expectations which is way better than I expected, which shows how perfectly your team works and delivers real outcome within the given time frame. I would definitely like to work with your team for my future projects.',
    name: 'Avikunj M.',
    meta: 'Website client · via email',
  },
  {
    quote:
      'AD Studio built websites for both of our businesses, KD Shopfronts & Shutters and KPI Shopfitter. They understood our services quickly and turned them into clean, fast sites that are easy for customers to find and contact us through. Communication was clear throughout and they delivered on time. Happy to recommend them.',
    name: 'Anmol Madan',
    meta: 'KD Shopfronts & Shutters · KPI Shopfitter',
  },
  {
    quote:
      "AD Studio designed and built our new Gavan Graham website along with a custom admin panel, so our team can update products, services and blogs ourselves. They took the time to understand our industry, kept us updated at every step, and delivered a professional site we're proud to share with customers.",
    name: 'Ajit Jaryal',
    meta: 'Gavan Graham',
  },
];
