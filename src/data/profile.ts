import type { Profile } from './types';

export const profile: Profile = {
  name: 'Abel Abraham',
  tagline: 'Full-stack engineer — .NET, Angular, TypeScript. Building production SaaS at PPLIO.',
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
