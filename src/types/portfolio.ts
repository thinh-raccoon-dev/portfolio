export type Locale = 'vi' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  vi: string;
  en: string;
}

export type ProjectCategory = 'creative' | 'fullstack' | 'media-edtech';
export type ProjectFilterTab = 'more' | 'all' | ProjectCategory;

export interface ProjectItem {
  id: string;
  tier: 'flagship' | 'more';
  categories: ProjectCategory[];
  title: string;
  subtitle: LocalizedText;
  year: string;
  deployHost: 'Vercel' | 'GitHub Pages' | 'dongthapgo.com';
  liveUrl: string;
  githubUrl?: string;
  screenshotPath: string;
  accentHex: string;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: {
    vi: string[];
    en: string[];
  };
  techStack: string[];
}

export interface SkillItem {
  name: string;
  projectIds: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  skills: SkillItem[];
}

export type ServiceIntentId = 'hiring' | 'landing' | 'fullstack' | 'other';

export interface ServiceItem {
  id: 'landing' | 'fullstack' | 'polish';
  intent: ServiceIntentId;
  badge: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  deliverables: {
    vi: string[];
    en: string[];
  };
  proofProjectIds: string[];
}

export interface WorkflowStep {
  number: string;
  title: LocalizedText;
  summary: LocalizedText;
  deliverable: LocalizedText;
}

export type ContactChannelId =
  | 'email'
  | 'phone1'
  | 'phone2'
  | 'zalo'
  | 'telegram'
  | 'facebook'
  | 'github';

export type MascotMood =
  | 'idle'
  | 'curious'
  | 'email'
  | 'phone'
  | 'zalo'
  | 'telegram'
  | 'facebook'
  | 'github'
  | 'copied';

export interface ContactChannel {
  id: ContactChannelId;
  label: LocalizedText;
  displayValue: string;
  copyValue: string;
  href: string;
  external: boolean;
  mood: MascotMood;
  hint: LocalizedText;
}

export interface JourneyMilestone {
  id: string;
  period: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  detail: LocalizedText;
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: LocalizedText;
  issuer: LocalizedText;
  issuedDate: LocalizedText;
  credentialId?: string;
}
