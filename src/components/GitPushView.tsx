import { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, GitCommitHorizontal } from 'lucide-react';
import type { RepoFile, StudentProfile } from '../types/portfolio';
import {
  COMMIT_PLAN,
  generatePushScript,
  generateSelfContainedPushScript,
  getGitHubPagesUrl,
  getRepositoryUrl,
} from '../utils/repoGenerator';
import { triggerFileDownload } from '../utils/exportZip';

interface GitPushViewProps {
  profile: StudentProfile;
  files: RepoFile[];
  onExportZip: () => void;
  exporting: boolean;
  onUpdateProfile: (patch: Partial<StudentProfile>) => void;
}

export function GitPushView({
  profile,
  files,
  onExportZip,
  exporting,
  onUpdateProfile,
}: GitPushViewProps) {
  const [collectLiveLinuxData, setCollectLiveLinuxData] = useState<boolean>(true);
  const [scriptMode, setScriptMode] = useState<'all-in-one' | 'zip-companion'>('all-in-one');
  const [copiedScript, setCopiedScript] = useState<boolean>(false);

  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';
  const repoUrl = getRepositoryUrl(profile);
  const pagesUrl = getGitHubPagesUrl(profile);

  const pushScript = useMemo(() => {
    if (scriptMode === 'all-in-one') {
      return generateSelfContainedPushScript(profile, files, { collectLiveLinuxData });
    }
    return generatePushScript(profile, { collectLiveLinuxData });
  }, [profile, files, collectLiveLinuxData, scriptMode]);

  const scriptFilename =
    scriptMode === 'all-in-one'
      ? `create_and_push_${repoName}.sh`
      : 'setup_and_push.sh';

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(pushScript);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = pushScript;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 1800);
    }
  };

  const handleDownloadScript = () => {
    triggerFileDownload(scriptFilename, pushScript, 'text/x-shellscript;charset=utf-8');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            9-Commit Git Setup &amp; Push Kit
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            GitHub requires authentication from your own account to push commits. Download the all-in-one script <span className="font-mono text-xs">{`create_and_push_${repoName}.sh`}</span> (or the full ZIP) to create all 17 files, record 9 atomic commits, and push directly to{' '}
            <span className="font-mono text-xs text-slate-900">{repoUrl}</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleDownloadScript}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download One-File Push Script</span>
          </button>
          <button
            type="button"
            onClick={onExportZip}
            disabled={exporting}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{exporting ? 'Building ZIP...' : `${repoName}.zip`}</span>
          </button>
        </div>
      </div>

      {/* Repo name toggle clarity banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-900">
            Target GitHub Repository Name:{' '}
            <span className="font-mono text-blue-700">{repoName}</span>
          </p>
          <p className="text-xs text-slate-600">
            {repoName === 'DeveloperPortfolio'
              ? 'Matches the exact capstone requirement: "Your repository must be public and named DeveloperPortfolio."'
              : 'Heads up: You selected a custom repository name. Your capstone instructions explicitly require "DeveloperPortfolio" for submission.'}
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0 self-start md:self-auto">
          <button
            type="button"
            onClick={() => onUpdateProfile({ repoName: 'DeveloperPortfolio' })}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              repoName === 'DeveloperPortfolio'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            DeveloperPortfolio (Required)
          </button>
          <button
            type="button"
            onClick={() => onUpdateProfile({ repoName: 'developer-profie' })}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              repoName === 'developer-profie'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            developer-profie
          </button>
        </div>
      </div>

      {/* 3-step workflow */}
      <section aria-labelledby="steps-heading" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">Step 1</p>
          <h2 id="steps-heading" className="text-base font-bold text-slate-900">
            Create Empty Public Repo
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sign into GitHub as <span className="font-mono text-xs">{profile.githubUsername}</span> and ensure an empty public repository named{' '}
            <span className="font-mono text-xs font-semibold text-slate-900">{repoName}</span> exists (do not initialize with README).
          </p>
          <a
            href={`https://github.com/new?name=${encodeURIComponent(repoName)}&visibility=public`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline"
          >
            <span>Open github.com/new</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">Step 2</p>
          <h3 className="text-base font-bold text-slate-900">
            Run One-File Push Script
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Download <span className="font-mono text-xs">{scriptFilename}</span> (no unzipping needed) and run it in Terminal / WSL / Git Bash:
          </p>
          <pre className="p-2.5 rounded-lg bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto">
            <code>bash {scriptFilename}</code>
          </pre>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
          <p className="text-xs font-mono font-semibold text-blue-700">Step 3</p>
          <h3 className="text-base font-bold text-slate-900">
            Enable GitHub Pages &amp; Submit
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            In repository <strong>Settings → Pages</strong>, set Source to <strong>Deploy from a branch</strong>, pick <span className="font-mono text-xs">main</span> and <span className="font-mono text-xs">/(root)</span>, then Save.
          </p>
          <p className="text-xs font-mono text-slate-500 break-all">
            Live site: {pagesUrl}
          </p>
        </div>
      </section>

      {/* 9-Commit Plan */}
      <section aria-labelledby="commits-heading" className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitCommitHorizontal className="w-5 h-5 text-blue-600" aria-hidden="true" />
            <h2 id="commits-heading" className="text-base font-bold text-slate-900">
              Atomic Commit History Plan ({COMMIT_PLAN.length} Commits · Minimum 8 Required)
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500">Branch: main</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
              <tr>
                <th className="py-3 px-6 font-semibold w-16">#</th>
                <th className="py-3 px-4 font-semibold">Commit Message</th>
                <th className="py-3 px-6 font-semibold">Files Staged</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {COMMIT_PLAN.map((commit) => (
                <tr key={commit.index} className="hover:bg-slate-50/60">
                  <td className="py-3 px-6 font-mono text-xs text-slate-500 tabular-nums">
                    0{commit.index}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-mono text-xs font-semibold text-slate-900">
                      {commit.message}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{commit.description}</p>
                  </td>
                  <td className="py-3 px-6 font-mono text-xs text-slate-600">
                    {commit.paths.join(', ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Generated setup_and_push.sh script */}
      <section aria-labelledby="script-heading" className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="script-heading" className="text-base font-bold text-slate-900 font-mono">
                {scriptFilename}
              </h2>
              <div className="inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-md">
                <button
                  type="button"
                  onClick={() => setScriptMode('all-in-one')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    scriptMode === 'all-in-one'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All-in-One (Creates all files)
                </button>
                <button
                  type="button"
                  onClick={() => setScriptMode('zip-companion')}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                    scriptMode === 'zip-companion'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ZIP Companion
                </button>
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={collectLiveLinuxData}
                onChange={(e) => setCollectLiveLinuxData(e.target.checked)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-600"
              />
              <span>
                Auto-run Linux commands (<span className="font-mono">lscpu</span>, <span className="font-mono">sysinfo.sh</span>, <span className="font-mono">backup.sh</span>) on Linux before committing
              </span>
            </label>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopyScript}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              {copiedScript ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Copied Script</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Script</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleDownloadScript}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download .sh</span>
            </button>
          </div>
        </div>

        <div className="bg-[#0F172A] text-slate-100 p-5 overflow-x-auto max-h-[460px]">
          <pre className="font-mono text-xs leading-6 whitespace-pre">
            <code>{pushScript}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
