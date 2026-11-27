import { useState } from 'react';
import { ArrowUpRight, FileText, Globe, Printer } from 'lucide-react';
import type { ActiveTab, AuditCheck, StudentProfile } from '../types/portfolio';
import {
  formatSectionLabel,
  getGitHubPagesUrl,
  getGitHubProfileUrl,
  getRepositoryUrl,
} from '../utils/repoGenerator';

interface PortfolioViewProps {
  profile: StudentProfile;
  auditChecks: AuditCheck[];
  onNavigateTab: (tab: ActiveTab) => void;
}

const CORE_SKILLS = [
  { group: 'Operating Systems', items: 'Linux command line, filesystem navigation, process & memory inspection' },
  { group: 'Scripting & Automation', items: 'Bash shell scripting, tar.gz archival backups, automated logging' },
  { group: 'Version Control', items: 'Git workflows, atomic commit history, GitHub & GitHub Pages' },
  { group: 'APIs & Data', items: 'REST API interaction, HTTP status codes, curl, jq, JSON filtering' },
  { group: 'Web & Documentation', items: 'Semantic HTML, Markdown technical documentation' },
  { group: 'DevOps Roadmap', items: 'CI/CD (GitHub Actions), Docker, Cloud Platforms, Terraform, Kubernetes' },
];

const ROADMAP_PHASES = [
  {
    term: 'Semester 1 (Current)',
    title: 'Foundations & Capstone',
    summary:
      'Linux CLI inspection, Bash system reporting and backup automation, Git/GitHub version control, curl & jq REST API workflows, and static HTML portfolio deployment.',
  },
  {
    term: 'Semester 2',
    title: 'Core CS & GitHub Foundations',
    summary:
      'Data structures and time complexity, relational SQL database design, responsive web fundamentals, deeper Linux administration, and GitHub Foundations certification prep.',
  },
  {
    term: 'Semester 3',
    title: 'Linux, Networking & Scripting',
    summary:
      'Users, permissions, systemd services and logs; TCP/IP, DNS, HTTP/HTTPS, SSH troubleshooting; Bash and Python automation for health checks and log analysis.',
  },
  {
    term: 'Semester 4',
    title: 'CI/CD Pipelines & Containers',
    summary:
      'Automated build, test, and release workflows with GitHub Actions; containerising applications with Docker images, volumes, and networks.',
  },
  {
    term: 'Semester 5 Onwards',
    title: 'Cloud, IaC & Orchestration',
    summary:
      'AWS/Azure/GCP core compute and IAM, Infrastructure as Code with Terraform, Kubernetes pods/deployments/services, observability, and end-to-end DevOps deployment.',
  },
];

export function PortfolioView({
  profile,
  auditChecks,
  onNavigateTab,
}: PortfolioViewProps) {
  const [subMode, setSubMode] = useState<'website' | 'resume'>('website');

  const githubUrl = getGitHubProfileUrl(profile);
  const repoUrl = getRepositoryUrl(profile);
  const pagesUrl = getGitHubPagesUrl(profile);
  const actionNeededCount = auditChecks.filter((c) => c.status === 'action').length;
  const passCount = auditChecks.filter((c) => c.status === 'pass').length;

  const handlePrintResume = () => {
    setSubMode('resume');
    setTimeout(() => {
      window.print();
    }, 100);
  };

  return (
    <div className="space-y-8">
      {/* Mode toolbar & audit callout strip */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-200">
        <div
          role="tablist"
          aria-label="Portfolio presentation mode"
          className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'website'}
            onClick={() => setSubMode('website')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'website'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            <span>Portfolio Website</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subMode === 'resume'}
            onClick={() => setSubMode('resume')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'resume'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>One-Page Resume PDF</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span className="text-slate-600 tabular-nums">
            Capstone readiness: <strong className="text-slate-900">{passCount}/{auditChecks.length}</strong> checks passed
            {actionNeededCount > 0 ? ` · ${actionNeededCount} items require your input` : ''}
          </span>
          <button
            type="button"
            onClick={() => onNavigateTab(actionNeededCount > 0 ? 'profile' : 'push')}
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {actionNeededCount > 0 ? 'Fix profile items' : 'Open Git push kit'}
          </button>
        </div>
      </div>

      {subMode === 'website' ? (
        <div className="space-y-12">
          {/* Hero section */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-sm font-medium text-slate-500">
                    {profile.university}
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span className="font-mono tabular-nums">Roll {profile.rollNumber}</span>
                    {formatSectionLabel(profile.section) && (
                      <>
                        <span aria-hidden="true" className="mx-2">·</span>
                        <span>{formatSectionLabel(profile.section)}</span>
                      </>
                    )}
                  </p>
                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                    {profile.name}
                  </h1>
                  <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                    {profile.bio}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onNavigateTab('push')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Build &amp; Push Repository</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateTab('files')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inspect 18 Repo Files</span>
                  </button>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-600 hover:text-blue-600 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    github.com/{profile.githubUsername}
                  </a>
                </div>
              </div>

              {/* Right architectural summary surface */}
              <div className="lg:col-span-4 bg-slate-900 text-slate-100 rounded-lg p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs font-medium text-slate-400 tracking-wide">
                    Capstone Submission Target
                  </p>
                  <div className="space-y-3 text-sm">
                    <div className="pb-3 border-b border-slate-800">
                      <span className="block text-xs text-slate-400">Repository</span>
                      <span className="font-mono text-white break-all">
                        {profile.githubUsername}/{profile.repoName}
                      </span>
                    </div>
                    <div className="pb-3 border-b border-slate-800">
                      <span className="block text-xs text-slate-400">Career Track</span>
                      <span className="text-white font-medium">{profile.careerDirection}</span>
                    </div>
                    <div className="pb-3 border-b border-slate-800">
                      <span className="block text-xs text-slate-400">GitHub Pages URL</span>
                      <span className="font-mono text-xs text-blue-300 break-all">
                        {pagesUrl}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-slate-400">Contact</span>
                      <span className="text-slate-200">{profile.email}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                  <span>4 Capstone Questions</span>
                  <span>9 Git Commits</span>
                </div>
              </div>
            </div>
          </section>

          {/* 4-column capstone deliverables strip */}
          <section aria-labelledby="deliverables-heading" className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="deliverables-heading" className="text-xl font-bold tracking-tight text-slate-900">
                Capstone Architecture &amp; Deliverables
              </h2>
              <button
                type="button"
                onClick={() => onNavigateTab('files')}
                className="text-sm font-medium text-blue-600 hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Browse folder tree
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-slate-500">01 · Linux/</p>
                  <h3 className="text-base font-semibold text-slate-900">
                    System Profile &amp; Binary
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Workstation hardware specs via lscpu, free, lsblk, and step-by-step binary conversions (75₁₀ = 1001011₂, 110101₂ = 53₁₀).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('labs')}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 self-start cursor-pointer"
                >
                  Open Linux Lab
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-slate-500">02 · ShellScripts/</p>
                  <h3 className="text-base font-semibold text-slate-900">
                    Bash Automation
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Executable <span className="font-mono text-xs">sysinfo.sh</span> report generator and <span className="font-mono text-xs">backup.sh</span> timestamped tar.gz backup with audit logging.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('files')}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 self-start cursor-pointer"
                >
                  Inspect Bash scripts
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-slate-500">03 · API/</p>
                  <h3 className="text-base font-semibold text-slate-900">
                    REST API &amp; jq Analysis
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Live GitHub profile (<span className="font-mono text-xs">{profile.githubUsername}</span>) and JSONPlaceholder posts fetched with HTTP status verification and jq filters.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('labs')}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 self-start cursor-pointer"
                >
                  Run live API fetch
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-mono text-slate-500">04 · Portfolio/</p>
                  <h3 className="text-base font-semibold text-slate-900">
                    Resume &amp; DevOps Roadmap
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    One-page printable technical resume, Semester 1–5+ DevOps roadmap, and standalone GitHub Pages <span className="font-mono text-xs">index.html</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubMode('resume')}
                  className="text-sm font-medium text-blue-600 hover:text-blue-700 self-start cursor-pointer"
                >
                  Preview resume PDF
                </button>
              </div>
            </div>
          </section>

          {/* Technical Skills & About Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                About &amp; Career Direction
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                I am a student at {profile.university}, focused on software development and {profile.careerDirection}. Through coursework and hands-on capstone builds, I am developing dependable habits in Linux administration, shell scripting, version control, REST API inspection, and reproducible documentation.
              </p>
              <div className="pt-2 space-y-2 text-sm text-slate-600">
                <p>
                  <span className="font-medium text-slate-900">GitHub Repository: </span>
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline break-all"
                  >
                    {repoUrl}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-slate-900">LinkedIn: </span>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline break-all"
                  >
                    {profile.linkedinUrl}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-slate-900">Contact: </span>
                  <span>{profile.email} · {profile.phone}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {CORE_SKILLS.map((skill) => (
                <div
                  key={skill.group}
                  className="p-4 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-4 text-sm font-semibold text-slate-900">
                    {skill.group}
                  </span>
                  <span className="sm:col-span-8 text-sm text-slate-600">
                    {skill.items}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Semester-Wise DevOps Roadmap */}
          <section aria-labelledby="roadmap-heading" className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
              <h2 id="roadmap-heading" className="text-xl font-bold tracking-tight text-slate-900">
                Personalised DevOps Learning Roadmap
              </h2>
              <span className="text-sm text-slate-500">
                Synced with Portfolio/learning_roadmap.md
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {ROADMAP_PHASES.map((phase) => (
                <div
                  key={phase.term}
                  className="p-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-start"
                >
                  <div className="md:col-span-3">
                    <span className="text-xs font-mono font-medium text-blue-700">
                      {phase.term}
                    </span>
                    <h3 className="text-sm font-semibold text-slate-900 mt-0.5">
                      {phase.title}
                    </h3>
                  </div>
                  <p className="md:col-span-9 text-sm text-slate-600 leading-relaxed">
                    {phase.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        /* One-Page Printable Resume PDF View */
        <div className="space-y-4">
          <div className="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4 sm:px-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Print-Ready Resume (Portfolio/resume.pdf)
              </h2>
              <p className="text-sm text-slate-600">
                Uses your current Profile fields. Print and choose “Save as PDF” to place directly into <span className="font-mono text-xs">Portfolio/resume.pdf</span>.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateTab('profile')}
                className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Edit Profile Fields
              </button>
              <button
                type="button"
                onClick={handlePrintResume}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </div>

          <article className="print-only-resume bg-white border border-slate-200 rounded-xl max-w-[850px] mx-auto p-8 sm:p-12 space-y-6 text-slate-900">
            <header className="text-center pb-5 border-b border-slate-300 space-y-1.5">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {profile.name}
              </h1>
              <p className="text-sm font-medium text-slate-600">
                Student Developer | Aspiring DevOps Engineer
              </p>
              <p className="text-xs text-slate-600">
                {profile.university} · Roll No. {profile.rollNumber}
                {formatSectionLabel(profile.section) ? ` · ${formatSectionLabel(profile.section)}` : ''}
              </p>
              <p className="text-xs text-slate-700 pt-1">
                GitHub: {githubUrl} · LinkedIn: {profile.linkedinUrl}
              </p>
              <p className="text-xs text-slate-700">
                Email: {profile.email} · Phone: {profile.phone} · Location:{' '}
                {profile.location.trim() || 'ADD YOUR CITY'}
              </p>
            </header>

            <section className="space-y-1.5">
              <h2 className="text-xs font-bold tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                CAREER OBJECTIVE
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Computer science student at {profile.university} developing practical foundations in Linux, Bash automation, Git/GitHub, REST APIs, and web technologies. Interested in DevOps engineering, automation, CI/CD, cloud infrastructure, and reliable software delivery.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="text-xs font-bold tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                EDUCATION
              </h2>
              <p className="text-sm font-semibold text-slate-900">
                {profile.degreeProgram.trim() || 'ADD YOUR DEGREE / PROGRAM'} — {profile.university}
              </p>
              <p className="text-sm text-slate-700">
                Expected graduation: {profile.expectedGraduation.trim() || 'ADD YEAR'}
              </p>
              <p className="text-sm text-slate-700">
                Relevant coursework:{' '}
                {profile.coursework.trim() || 'ADD ONLY VERIFIED COURSES'}
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="text-xs font-bold tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                TECHNICAL SKILLS
              </h2>
              <ul className="text-sm text-slate-700 space-y-1">
                <li><strong>Operating systems:</strong> Linux command line</li>
                <li><strong>Scripting:</strong> Bash</li>
                <li><strong>Version control:</strong> Git and GitHub</li>
                <li><strong>API tools:</strong> curl, jq, JSON</li>
                <li><strong>Web / documentation:</strong> HTML, Markdown</li>
                <li>
                  <strong>DevOps learning interests:</strong> CI/CD, Docker, cloud platforms, Infrastructure as Code
                </li>
              </ul>
            </section>

            <section className="space-y-1.5">
              <h2 className="text-xs font-bold tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                PROJECTS
              </h2>
              <p className="text-sm font-semibold text-slate-900">
                {profile.repoName} — Capstone Project
              </p>
              <p className="text-xs font-mono text-slate-600">{repoUrl}</p>
              <p className="text-sm text-slate-700 leading-relaxed">
                A structured developer portfolio demonstrating Linux system documentation, Bash system-report and backup automation, Git version control, REST API data retrieval, and a GitHub Pages website.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="text-xs font-bold tracking-wider text-slate-900 border-b border-slate-200 pb-1">
                CERTIFICATIONS &amp; LEARNING GOALS
              </h2>
              <p className="text-sm text-slate-700">
                Preparing for GitHub Foundations certification (Semester 2 target). Add any completed certifications or verified practical experience here.
              </p>
            </section>
          </article>
        </div>
      )}
    </div>
  );
}
