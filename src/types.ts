export type PersonalInfo = {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  photo: string | null;
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  start: string;
  end: string;
  gpa?: string;
};

export type Project = {
  id: string;
  name: string;
  link: string;
  description: string;
  tech: string[];
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link: string;
};

export type Reference = {
  id: string;
  name: string;
  role: string;
  company: string;
  email: string;
  phone: string;
};

export type Language = {
  id: string;
  name: string;
  level: string;
};

export type Achievement = { id: string; text: string };

export type ThemeId = 'modern' | 'classic' | 'minimal' | 'bold' | 'elegant';

export type ResumeData = {
  personal: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  skills: string[];
  certifications: Certification[];
  achievements: Achievement[];
  languages: Language[];
  references: Reference[];
  theme: ThemeId;
  accent: string;
};
