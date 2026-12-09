// Site-wide settings and navigation. Page content lives in src/content/.
export const site = {
  name: 'NPG Tech Solutions',
  tagline: 'Practical technology. Real-world solutions.',
  description:
    'NPG Tech Solutions works with individuals, businesses and organisations to identify problems, develop practical digital solutions and deliver technology and design that make work simpler, smarter and more effective.',
};

// How to reach the company. Used by the Contact page and the footer.
export const contact = {
  email: 'npgsolutions2026@outlook.com',
  phone: '+234 813 386 9304',
  tel: '+2348133869304',
  whatsapp: 'https://wa.me/2348133869304',
  location: 'Remotely',
};

export interface NavLink {
  label: string;
  href: string;
  /** Shown only once src/content/projects has at least one entry (see src/lib/nav.ts). */
  requiresProjects?: boolean;
}

// The Team page is hidden for now (src/pages/_team.astro). To restore it, re-add
// { label: 'Our Team', href: '/team' } after Our Work here, and 'Our team' to the footer Company column.
export const mainNav: NavLink[] = [
  { label: 'Services', href: '/services' },
  { label: 'How We Work', href: '/how-we-work' },
  { label: 'Our Work', href: '/our-work', requiresProjects: true },
  { label: 'About', href: '/about' },
];

export const ctaLinks = {
  request: { label: 'Discuss a Project', href: '/contact' },
  conversation: { label: 'Start a Conversation', href: '/contact' },
  join: { label: 'Join our team', href: '/join-our-team' },
};

export const legalLinks = [{ label: 'Privacy Notice', href: '/privacy' }];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Services', href: '/services' },
      { label: 'How We Work', href: '/how-we-work' },
      { label: 'Our Work', href: '/our-work', requiresProjects: true },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Join us', href: '/join-our-team' },
    ],
  },
];
