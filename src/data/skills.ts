import type { School, SkillGroup } from './types';

export const skillGroups: SkillGroup[] = [
  { label: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'Python', 'SQL'] },
  { label: 'Backend', items: ['ASP.NET Core', 'Entity Framework', 'MediatR', 'Node.js', 'NestJS', 'Flask', 'SQLAlchemy'] },
  { label: 'Frontend', items: ['Angular', 'React', 'Electron'] },
  { label: 'AI', items: ['LangGraph', 'retrieval with pgvector', 'Gemini API', 'tool calling', 'evaluation'] },
  { label: 'Data', items: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Redis'] },
  {
    label: 'Cloud and tools',
    items: ['Azure (Entra ID, Functions, SignalR)', 'AWS', 'Docker', 'Cloudflare', 'Render', 'Git', 'CI/CD'],
  },
];

export const education: School[] = [
  { school: 'Vellore Institute of Technology, Bhopal', degree: 'B.Tech, Computer Science and Engineering', period: '2020 to 2024' },
  { school: 'Gulf Indian School, Kuwait', degree: 'Higher Secondary', period: '2018 to 2020' },
];
