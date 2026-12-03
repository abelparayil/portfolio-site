export interface Link {
  label: string;
  href: string;
  external?: boolean;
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
