export const profileLinks = {
  email: 'mailto:contact@jonathanrocha.work',
  cv: '/jonathan-rocha-cv.pdf',
  cal: 'https://cal.com/jonathan541',
  github: 'https://github.com/jonathan-webflow',
  instagram: 'https://www.instagram.com/cavalcantijonathan/',
  linkedin: 'https://www.linkedin.com/in/jonathan-cavalcanti11/',
  dribbble: 'https://dribbble.com/JonathanCavalcanti',
  webflow: 'https://webflow.com/@jonathan-cavalcanti',
} as const;

export const profileSameAs = [
  profileLinks.github,
  profileLinks.instagram,
  profileLinks.linkedin,
  profileLinks.dribbble,
  profileLinks.webflow,
];

export const profileKnowsAbout = [
  'Webflow',
  'Shopify',
  'Astro',
  'TypeScript',
  'GSAP',
  'Design Engineering',
  'Creative Development',
  'Front-end Development',
  'Motion Design',
  'UI/UX Design',
] as const;
