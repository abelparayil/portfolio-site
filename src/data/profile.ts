import type { Profile } from './types';

export const profile: Profile = {
  name: 'Abel Abraham',
  tagline:
    'Full-stack engineer. I take a feature through every layer, from the database schema to the screen people use.',
  links: {
    resume: { label: 'Resume', href: '/Abel_Abraham_Resume.pdf' },
    github: { label: 'GitHub', href: 'https://github.com/abelparayil', external: true },
    linkedin: {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abel-abraham-b93b61142/',
      external: true,
    },
    email: { label: 'Email', href: 'mailto:abelabr321@gmail.com' },
  },
};
