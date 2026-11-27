export type ActiveTab =
  | 'portfolio'
  | 'files'
  | 'labs'
  | 'profile'
  | 'push';

export interface StudentProfile {
  name: string;
  rollNumber: string;
  section: string;
  university: string;
  degreeProgram: string;
  expectedGraduation: string;
  coursework: string;
  location: string;
  email: string;
  phone: string;
  githubUsername: string;
  repoName: string;
  linkedinUrl: string;
  careerDirection: string;
  bio: string;
}

export interface LinuxSystemProfile {
  cpuModelAndCores: string;
  totalRam: string;
  availableRam: string;
  primaryStorage: string;
  osName: string;
  kernelVersion: string;
  commandsOutput: string;
  sysinfoOutput: string;
}

export interface GitHubApiSummary {
  login: string;
  name: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  bio: string | null;
  html_url: string;
  avatar_url?: string;
}

export interface ApiEvidenceState {
  fetchedAt: string | null;
  githubHttpStatus: number | null;
  githubRawJson: string;
  githubSummary: GitHubApiSummary | null;
  postsHttpStatus: number | null;
  postsCount: number | null;
  postsRawJson: string;
  loading: boolean;
  error: string | null;
}

export interface RepoFile {
  path: string;
  folder: 'Root' | 'Linux' | 'ShellScripts' | 'API' | 'Portfolio' | 'Screenshots' | 'GitHub Profile';
  language: 'markdown' | 'html' | 'bash' | 'json' | 'text';
  description: string;
  content: string;
  executable?: boolean;
  belongsToMainRepo: boolean;
}

export interface AuditCheck {
  id: string;
  label: string;
  status: 'pass' | 'warning' | 'action';
  detail: string;
  targetTab: ActiveTab;
}

export interface CommitStep {
  index: number;
  message: string;
  paths: string[];
  description: string;
}
