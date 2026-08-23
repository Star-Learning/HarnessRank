export const CATEGORIES = [
  'Coding', 'Vision', 'Workflow', 'Memory', 'Agent', 'Browser',
  'Research', 'UI', 'Tools', 'Models', 'Other',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type CompatibilityStatus = 'passed' | 'failed' | 'unknown' | 'previous';

export type StarHistoryPoint = {
  capturedAt: string;
  stars: number;
};

export type Plugin = {
  id: string;
  githubId: number;
  name: string;
  slug: string;
  fullName: string;
  owner: string;
  description: string;
  descriptionZh?: string;
  category: Category;
  url: string;
  stars: number;
  starHistory: StarHistoryPoint[];
  forks: number;
  openIssues: number;
  language: string | null;
  license: string | null;
  topics: string[];
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  pluginDetectedAt: string;
  installCommand: string | null;
  compatibilityStatus: CompatibilityStatus;
  harnessVersion: string | null;
  lastVerifiedAt: string | null;
  harnessScore: number;
  momentumScore: number;
  growth7d: number;
  growth30d: number;
  documentationScore: number;
  communityScore: number;
  completenessScore: number;
  securityScore: number;
  summary: string | null;
  summaryZh?: string | null;
  features: string[];
  featuresZh?: string[];
  pros: string[];
  prosZh?: string[];
  cons: string[];
  consZh?: string[];
  targetUsers: string | null;
  targetUsersZh?: string | null;
};

export type PluginSort = 'score' | 'momentum' | 'stars' | 'growth7d' | 'growth30d' | 'updated' | 'newest';

export type PlatformStats = {
  plugins: number;
  repositories: number;
  verified: number;
  active: number;
};
