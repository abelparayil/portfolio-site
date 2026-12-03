import type { School, SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  { label: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL (MSSQL, PostgreSQL)', 'MongoDB'] },
  {
    label: 'Frameworks & libraries',
    items: ['ASP.NET Core', 'Entity Framework', 'MediatR / CQRS', 'Angular', 'React', 'Node.js', 'NestJS', 'Electron'],
  },
  {
    label: 'Cloud & tools',
    items: ['Azure (Entra ID, Functions, SignalR)', 'AWS', 'Docker', 'Redis', 'Cloudflare', 'Git', 'CI/CD'],
  },
  { label: 'Practices', items: ['REST API design', 'SQL stored procedures', 'Caching', 'Testing'] },
];

export const education: School[] = [
  {
    school: 'Vellore Institute of Technology',
    degree: 'B.Tech, Computer Science and Engineering',
    period: 'Oct 2020 – Oct 2024',
    place: 'Bhopal, India',
  },
  {
    school: 'Gulf Indian School',
    degree: 'Higher Secondary',
    period: 'Jun 2018 – Jun 2020',
    place: 'Kuwait',
  },
];
