export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface Highlight {
  title: string;
  body: string;
}

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  intro: string;
  highlights: Highlight[];
  foundations: string[];
  tools: { blurb: string; items: Link[] };
}

export interface Venture {
  name: string;
  role: string;
  status: 'In development';
  summary: string;
  built: string[];
  engineering: string[];
  link?: Link;
  screenshots?: { src: string; alt: string }[];
}

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  repo: Link;
  demo?: Link;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface School {
  school: string;
  degree: string;
  period: string;
  place: string;
}

export interface Profile {
  name: string;
  tagline: string;
  links: {
    resume: Link;
    github: Link;
    linkedin: Link;
    email: Link;
  };
}
