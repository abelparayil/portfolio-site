export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  intro: string;
  /** Each feature has its own drawing in Pplio.astro. */
  features: Record<'migration' | 'automation' | 'timeClaims' | 'lifecycle', { title: string; body: string }>;
  numbers: { value: string; label: string }[];
  foundations: string[];
  tools: Link[];
}

export interface Product {
  name: string;
  status: string;
  summary: string;
}

export interface Relo extends Product {
  built: string[];
}

export interface IncidentIq extends Product {
  facts: { title: string; body: string }[];
  stack: string[];
  hosting: string;
  repo: Link;
  demo: Link;
}

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  repo: Link;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface School {
  school: string;
  degree: string;
  period: string;
}

export interface Profile {
  name: string;
  tagline: string;
  links: Record<'resume' | 'github' | 'linkedin' | 'email', Link>;
}
