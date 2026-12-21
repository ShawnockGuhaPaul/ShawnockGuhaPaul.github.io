export type TabId =
  | 'home'
  | 'about'
  | 'education'
  | 'work'
  | 'timeline'
  | 'family';

export type WorkCategory =
  | 'All'
  | 'Systems & Embedded'
  | 'Mobile & Apps'
  | 'Web & Full-Stack'
  | 'ML & Research';

export type TimelineCategory = 'All' | 'Education' | 'Engineering' | 'Milestone';

export interface ProfileData {
  name: string;
  role: string;
  company: string;
  headline: string;
  lead: string;
  location: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  githubUsername: string;
  githubRepo: string;
  liveSiteUrl: string;
  linkedinUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  xUrl: string;
  threadsUrl: string;
  youtubeUrl: string;
  avatarUrl: string;
  heroImageUrl: string;
  metrics: Array<{
    label: string;
    value: string;
  }>;
}

export interface AboutData {
  intro: string;
  story: string[];
  disciplines: Array<{
    title: string;
    summary: string;
    tools: string;
  }>;
  principles: Array<{
    index: string;
    title: string;
    description: string;
  }>;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  focus: string;
  highlights: string[];
  coursework: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialNote: string;
}

export interface WorkItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<WorkCategory, 'All'>;
  year: string;
  stack: string;
  summary: string;
  architectureNote: string;
  repoUrl: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

export interface TimelineItem {
  id: string;
  year: string;
  dateLabel: string;
  category: Exclude<TimelineCategory, 'All'>;
  title: string;
  organization: string;
  description: string;
  repoLink?: string;
}

export interface FamilyMemberItem {
  id: string;
  name: string;
  relation: string;
  roleOrBackground: string;
  note: string;
  photoUrl?: string;
}

export interface FamilyData {
  heading: string;
  intro: string;
  story: string;
  coverImageUrl: string;
  members: FamilyMemberItem[];
  values: Array<{
    index: string;
    title: string;
    description: string;
  }>;
}

export interface PortfolioData {
  profile: ProfileData;
  about: AboutData;
  education: EducationItem[];
  certifications: CertificationItem[];
  work: WorkItem[];
  timeline: TimelineItem[];
  family: FamilyData;
}
