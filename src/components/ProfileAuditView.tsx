import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import type { ActiveTab, AuditCheck, StudentProfile } from '../types/portfolio';
import { getGitHubPagesUrl, getRepositoryUrl } from '../utils/repoGenerator';

interface ProfileAuditViewProps {
  profile: StudentProfile;
  auditChecks: AuditCheck[];
  onUpdateProfile: (patch: Partial<StudentProfile>) => void;
  onResetDefaults: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export function ProfileAuditView({
  profile,
  auditChecks,
  onUpdateProfile,
  onResetDefaults,
  onNavigateTab,
}: ProfileAuditViewProps) {
  const passCount = auditChecks.filter((c) => c.status === 'pass').length;
  const isLeftoverLinkedin = profile.linkedinUrl.toLowerCase().includes('aryan-mishra');
  const isWrongRepoName = profile.repoName.trim() !== 'DeveloperPortfolio';

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Student Profile &amp; Pre-Submission Audit
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Edits here immediately update <span className="font-mono text-xs">README.md</span>,{' '}
            <span className="font-mono text-xs">index.html</span>,{' '}
            <span className="font-mono text-xs">ShellScripts/</span>,{' '}
            <span className="font-mono text-xs">Portfolio/</span>, and the Git push script.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDefaults}
          className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          Reset to PDF defaults
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Editable Profile Form */}
        <section
          aria-labelledby="student-form-heading"
          className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6"
        >
          <h2 id="student-form-heading" className="text-base font-bold text-slate-900">
            Student &amp; Repository Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="field-name" className="block text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <input
                id="field-name"
                type="text"
                value={profile.name}
                onChange={(e) => onUpdateProfile({ name: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-roll" className="block text-xs font-semibold text-slate-700">
                Roll Number
              </label>
              <input
                id="field-roll"
                type="text"
                value={profile.rollNumber}
                onChange={(e) => onUpdateProfile({ rollNumber: e.target.value })}
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-section" className="block text-xs font-semibold text-slate-700">
                Section (Required in README.md)
              </label>
              <input
                id="field-section"
                type="text"
                value={profile.section}
                onChange={(e) => onUpdateProfile({ section: e.target.value })}
                placeholder="e.g. Section A"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-university" className="block text-xs font-semibold text-slate-700">
                University
              </label>
              <input
                id="field-university"
                type="text"
                value={profile.university}
                onChange={(e) => onUpdateProfile({ university: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-github" className="block text-xs font-semibold text-slate-700">
                GitHub Username
              </label>
              <input
                id="field-github"
                type="text"
                value={profile.githubUsername}
                onChange={(e) => onUpdateProfile({ githubUsername: e.target.value })}
                className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-repo" className="block text-xs font-semibold text-slate-700">
                Target Repository Name
              </label>
              <input
                id="field-repo"
                type="text"
                value={profile.repoName}
                onChange={(e) => onUpdateProfile({ repoName: e.target.value })}
                className="w-full px-3.5 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>Quick set:</span>
                <button
                  type="button"
                  onClick={() => onUpdateProfile({ repoName: 'DeveloperPortfolio' })}
                  className={`hover:underline cursor-pointer whitespace-nowrap ${
                    profile.repoName === 'DeveloperPortfolio'
                      ? 'font-semibold text-blue-600'
                      : 'text-slate-600'
                  }`}
                >
                  DeveloperPortfolio
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onUpdateProfile({ repoName: 'developer-profie' })}
                  className={`hover:underline cursor-pointer whitespace-nowrap ${
                    profile.repoName === 'developer-profie'
                      ? 'font-semibold text-blue-600'
                      : 'text-slate-600'
                  }`}
                >
                  developer-profie
                </button>
              </div>
              {isWrongRepoName && (
                <p className="text-xs text-red-700">
                  Capstone rules require the exact repository name <strong>DeveloperPortfolio</strong>.
                </p>
              )}
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="field-linkedin" className="block text-xs font-semibold text-slate-700">
                LinkedIn Profile URL
              </label>
              <input
                id="field-linkedin"
                type="url"
                value={profile.linkedinUrl}
                onChange={(e) => onUpdateProfile({ linkedinUrl: e.target.value })}
                placeholder="https://www.linkedin.com/in/your-handle/"
                className={`w-full px-3.5 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                  isLeftoverLinkedin ? 'border-red-400 bg-red-50/40' : 'border-slate-300'
                }`}
              />
              {isLeftoverLinkedin && (
                <p className="text-xs text-red-700">
                  Detected leftover template URL (<span className="font-mono">aryan-mishra-93664742b</span>) from the PDF. Replace with Bablu Kumar’s own LinkedIn profile before pushing.
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-email" className="block text-xs font-semibold text-slate-700">
                Email Address
              </label>
              <input
                id="field-email"
                type="email"
                value={profile.email}
                onChange={(e) => onUpdateProfile({ email: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-phone" className="block text-xs font-semibold text-slate-700">
                Phone Number
              </label>
              <input
                id="field-phone"
                type="text"
                value={profile.phone}
                onChange={(e) => onUpdateProfile({ phone: e.target.value })}
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-degree" className="block text-xs font-semibold text-slate-700">
                Degree / Program (for Resume)
              </label>
              <input
                id="field-degree"
                type="text"
                value={profile.degreeProgram}
                onChange={(e) => onUpdateProfile({ degreeProgram: e.target.value })}
                placeholder="e.g. B.Tech Computer Science & Engineering"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-grad" className="block text-xs font-semibold text-slate-700">
                Expected Graduation Year
              </label>
              <input
                id="field-grad"
                type="text"
                value={profile.expectedGraduation}
                onChange={(e) => onUpdateProfile({ expectedGraduation: e.target.value })}
                placeholder="e.g. 2029"
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-city" className="block text-xs font-semibold text-slate-700">
                Location / City
              </label>
              <input
                id="field-city"
                type="text"
                value={profile.location}
                onChange={(e) => onUpdateProfile({ location: e.target.value })}
                placeholder="e.g. Gurugram, Haryana"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="field-career" className="block text-xs font-semibold text-slate-700">
                Career Direction
              </label>
              <input
                id="field-career"
                type="text"
                value={profile.careerDirection}
                onChange={(e) => onUpdateProfile({ careerDirection: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="field-coursework" className="block text-xs font-semibold text-slate-700">
                Verified Coursework (Only completed or in-progress courses)
              </label>
              <input
                id="field-coursework"
                type="text"
                value={profile.coursework}
                onChange={(e) => onUpdateProfile({ coursework: e.target.value })}
                placeholder="e.g. CS Fundamentals, Linux & Shell Scripting, Programming in C"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-1">
            <p>
              <span className="font-semibold text-slate-900">Submission link: </span>
              <span className="font-mono break-all">{getRepositoryUrl(profile)}</span>
            </p>
            <p>
              <span className="font-semibold text-slate-900">Expected GitHub Pages link: </span>
              <span className="font-mono break-all">{getGitHubPagesUrl(profile)}</span>
            </p>
          </div>
        </section>

        {/* Live Pre-Submission Audit */}
        <aside
          aria-labelledby="audit-heading"
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5"
        >
          <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-slate-200">
            <h2 id="audit-heading" className="text-base font-bold text-slate-900">
              Capstone Compliance Audit
            </h2>
            <span className="text-xs font-mono font-semibold text-slate-700 tabular-nums">
              {passCount} / {auditChecks.length} Passed
            </span>
          </div>

          <ul className="divide-y divide-slate-200">
            {auditChecks.map((check) => {
              const statusMeta =
                check.status === 'pass'
                  ? {
                      text: 'Pass',
                      color: 'text-emerald-700',
                      Icon: CheckCircle2,
                    }
                  : check.status === 'warning'
                    ? {
                        text: 'Review',
                        color: 'text-amber-700',
                        Icon: Clock,
                      }
                    : {
                        text: 'Required',
                        color: 'text-red-700',
                        Icon: AlertCircle,
                      };

              const StatusIcon = statusMeta.Icon;

              return (
                <li key={check.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2 min-w-0">
                      <StatusIcon
                        className={`w-4 h-4 mt-0.5 shrink-0 ${statusMeta.color}`}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-slate-900">
                        {check.label}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-semibold shrink-0 ${statusMeta.color}`}
                    >
                      {statusMeta.text}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 pl-6 leading-relaxed">
                    {check.detail}
                  </p>
                  {check.status !== 'pass' && check.targetTab !== 'profile' && (
                    <div className="pl-6 pt-0.5">
                      <button
                        type="button"
                        onClick={() => onNavigateTab(check.targetTab)}
                        className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                      >
                        Go to {check.targetTab === 'labs' ? 'Linux & API Lab' : check.targetTab === 'portfolio' ? 'Resume PDF view' : 'Git Push kit'}
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
