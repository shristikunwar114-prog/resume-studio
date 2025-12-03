import type { ResumeData, ThemeId } from './types';

export const THEMES: { id: ThemeId; label: string; tag: string; gradient: string }[] = [
  {
    id: 'modern',
    label: 'Modern',
    tag: 'Indigo gradient · sidebar',
    gradient: 'linear-gradient(135deg,#6366f1,#0ea5e9)',
  },
  {
    id: 'classic',
    label: 'Classic',
    tag: 'Serif · navy · timeless',
    gradient: 'linear-gradient(135deg,#1e3a8a,#0f172a)',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    tag: 'Whitespace · monochrome',
    gradient: 'linear-gradient(135deg,#111827,#6b7280)',
  },
  {
    id: 'bold',
    label: 'Bold',
    tag: 'Confident · gradient pop',
    gradient: 'linear-gradient(135deg,#7c3aed,#db2777)',
  },
  {
    id: 'elegant',
    label: 'Elegant',
    tag: 'Gold serif · luxury',
    gradient: 'linear-gradient(135deg,#b48654,#7c5a2e)',
  },
];

export const SECTIONS = [
  { id: 'personal', label: 'Personal', icon: 'User' },
  { id: 'summary', label: 'Summary', icon: 'FileText' },
  { id: 'experience', label: 'Experience', icon: 'Briefcase' },
  { id: 'education', label: 'Education', icon: 'GraduationCap' },
  { id: 'projects', label: 'Projects', icon: 'Code2' },
  { id: 'skills', label: 'Skills', icon: 'Sparkles' },
  { id: 'certifications', label: 'Certifications', icon: 'Award' },
  { id: 'achievements', label: 'Achievements', icon: 'Trophy' },
  { id: 'languages', label: 'Languages', icon: 'Globe' },
  { id: 'references', label: 'References', icon: 'Users' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];

export const uid = () => Math.random().toString(36).slice(2, 9);

export const defaultResume: ResumeData = {
  personal: {
    fullName: 'Ava Mitchell',
    title: 'Senior Software Engineer',
    email: 'ava@mitchell.dev',
    phone: '+1 (415) 555-0143',
    location: 'San Francisco, CA',
    website: 'avamitchell.dev',
    linkedin: 'linkedin.com/in/avamitchell',
    github: 'github.com/avamitchell',
    photo: null,
  },
  summary:
    'Senior software engineer with 7+ years of experience designing and shipping reliable, user-facing web applications. Specializes in TypeScript, distributed systems, and design systems that scale across product lines.',
  experience: [
    {
      id: uid(),
      role: 'Senior Software Engineer',
      company: 'Lumen Labs',
      location: 'San Francisco, CA',
      start: 'Mar 2022',
      end: 'Present',
      bullets: [
        'Led migration of the design system to a unified tokens pipeline, reducing style debt by 42%.',
        'Designed an offline-first sync engine supporting 60k+ active editors with conflict-free merges.',
        'Mentored four engineers and introduced RFC reviews that improved architectural decisions.',
      ],
    },
    {
      id: uid(),
      role: 'Software Engineer',
      company: 'Northwind Cloud',
      location: 'Remote',
      start: 'Jul 2019',
      end: 'Feb 2022',
      bullets: [
        'Built the realtime collaboration backbone using CRDTs, cutting average edit latency by 38%.',
        'Owned the migration from monolith to micro-frontends and authored the rollout playbook.',
        'Implemented typed GraphQL gateway serving 14 product teams.',
      ],
    },
  ],
  education: [
    {
      id: uid(),
      school: 'University of California, Berkeley',
      degree: 'B.S.',
      field: 'Computer Science',
      location: 'Berkeley, CA',
      start: '2014',
      end: '2018',
      gpa: '3.9 / 4.0',
    },
  ],
  projects: [
    {
      id: uid(),
      name: 'Cadence',
      link: 'github.com/avamitchell/cadence',
      description:
        'A flexible task scheduler for Node.js with cron, intervals, and human-readable durations. 4k★ on GitHub.',
      tech: ['TypeScript', 'Node.js', 'CRDT'],
    },
    {
      id: uid(),
      name: 'Atelier',
      link: 'atelier.design',
      description:
        'An open-source design tokens playground with live theme preview and one-click exports for every major framework.',
      tech: ['React', 'Vite', 'CSS'],
    },
  ],
  skills: [
    'TypeScript',
    'React',
    'Node.js',
    'PostgreSQL',
    'GraphQL',
    'Distributed Systems',
    'Design Systems',
    'AWS',
    'Docker',
    'Rust',
  ],
  certifications: [
    {
      id: uid(),
      name: 'AWS Certified Solutions Architect — Professional',
      issuer: 'Amazon Web Services',
      date: '2024',
      link: 'aws.amazon.com/certification',
    },
  ],
  achievements: [
    { id: uid(), text: 'Speaker, ReactConf 2024 — “Designing for the next billion users.”' },
    { id: uid(), text: 'Open-source maintainer of Cadence (4k★) and Atelier (1k★).' },
    { id: uid(), text: 'Published “Causal Sync” in Queue, ACM (2023).' },
  ],
  languages: [
    { id: uid(), name: 'English', level: 'Native' },
    { id: uid(), name: 'Spanish', level: 'Conversational' },
    { id: uid(), name: 'Japanese', level: 'Beginner' },
  ],
  references: [
    {
      id: uid(),
      name: 'Marcus Hale',
      role: 'Engineering Director',
      company: 'Lumen Labs',
      email: 'marcus@lumen.dev',
      phone: '+1 (415) 555-0119',
    },
  ],
  theme: 'elegant',
  accent: '#6366f1',
};
