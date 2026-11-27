import { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileCode2, X } from 'lucide-react';
import {
  downloadFoodRepoZip,
  generateFoodPushScript,
  generateFoodStaticRepoFiles,
  getFoodPagesUrl,
  getFoodRepoUrl,
  type FoodRepoConfig,
} from '../staticRepoGenerator';
import { triggerFileDownload } from '../../utils/exportZip';

interface GitHubExportModalProps {
  isOpen: boolean;
  config: FoodRepoConfig;
  onUpdateConfig: (patch: Partial<FoodRepoConfig>) => void;
  onClose: () => void;
}

export function GitHubExportModal({
  isOpen,
  config,
  onUpdateConfig,
  onClose,
}: GitHubExportModalProps) {
  const [selectedFilePath, setSelectedFilePath] = useState<string>('index.html');
  const [activePanel, setActivePanel] = useState<'push' | 'files'>('push');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportingZip, setExportingZip] = useState<boolean>(false);

  const files = useMemo(() => generateFoodStaticRepoFiles(config), [config]);
  const pushScript = useMemo(
    () => generateFoodPushScript(config, files),
    [config, files]
  );

  if (!isOpen) return null;

  const repoName = config.repoName.trim() || 'food-delivery-app-';
  const repoUrl = getFoodRepoUrl(config);
  const pagesUrl = getFoodPagesUrl(config);
  const scriptFilename = `create_and_push_${repoName}.sh`;
  const activeFile = files.find((f) => f.path === selectedFilePath) ?? files[0];

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleDownloadScript = () => {
    triggerFileDownload(scriptFilename, pushScript, 'text/x-shellscript;charset=utf-8');
  };

  const handleDownloadZip = async () => {
    setExportingZip(true);
    try {
      await downloadFoodRepoZip(config, files, pushScript);
    } finally {
      setExportingZip(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Export and Push Food Delivery Capstone to GitHub"
    >
      <div className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-zinc-200 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-200 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#E5483F] font-semibold">
              Web Dev I Lab Assignment 5 · Pure HTML5 &amp; CSS3 Capstone
            </p>
            <h2 className="text-xl font-bold text-zinc-900 mt-0.5">
              Push Food Delivery App to GitHub
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close GitHub export dialog"
            className="p-2 text-zinc-500 hover:text-zinc-900 rounded-lg hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Sub-tabs & repo selector */}
        <div className="px-6 py-3 bg-zinc-50 border-b border-zinc-200 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setActivePanel('push')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activePanel === 'push'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Git Push Script &amp; ZIP
            </button>
            <button
              type="button"
              onClick={() => setActivePanel('files')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activePanel === 'files'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Inspect {files.length} HTML5/CSS3 Files
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-zinc-500">Target repo:</span>
            <button
              type="button"
              onClick={() => onUpdateConfig({ repoName: 'food-delivery-app-' })}
              className={`font-mono hover:underline cursor-pointer ${
                repoName === 'food-delivery-app-'
                  ? 'font-bold text-[#E5483F]'
                  : 'text-zinc-600'
              }`}
            >
              food-delivery-app-
            </button>
            <span aria-hidden="true" className="text-zinc-300">·</span>
            <button
              type="button"
              onClick={() => onUpdateConfig({ repoName: 'capstone-bablu-kumar-lab5' })}
              className={`font-mono hover:underline cursor-pointer ${
                repoName === 'capstone-bablu-kumar-lab5'
                  ? 'font-bold text-[#E5483F]'
                  : 'text-zinc-600'
              }`}
            >
              capstone-bablu-kumar-lab5
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activePanel === 'push' ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 space-y-1.5">
                  <p className="text-xs font-semibold text-zinc-500">Target Repository Link</p>
                  <p className="text-sm font-mono font-semibold text-zinc-900 break-all">
                    {repoUrl}
                  </p>
                  <a
                    href={`https://github.com/new?name=${encodeURIComponent(repoName)}&visibility=public`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#E5483F] hover:underline pt-1"
                  >
                    <span>Create/Verify empty repo on GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="p-4 rounded-xl border border-zinc-200 bg-zinc-50 space-y-1.5">
                  <p className="text-xs font-semibold text-zinc-500">Included Lab 5 Deliverables</p>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    Pure semantic <strong>index.html</strong>, responsive <strong>style.css</strong> (Flexbox, Grid, <span className="font-mono">:root</span>, <span className="font-mono">@keyframes</span>, 3 breakpoints), <strong>7 SVG images</strong> in <span className="font-mono">images/</span>, and complete <strong>README.md</strong>.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadScript}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#E5483F] hover:bg-[#C93830] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Push Script (.sh)</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadZip}
                  disabled={exportingZip}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-zinc-800 bg-zinc-100 hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>{exportingZip ? 'Building ZIP...' : 'Download ZIP'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => copyText('script', pushScript)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-700 border border-zinc-200 hover:bg-zinc-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedId === 'script' ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      <span>Script Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Push Script</span>
                    </>
                  )}
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-700">
                  Run in your terminal (creates all 10 files, 4 clean Git commits, and pushes to {repoUrl}):
                </p>
                <pre className="p-3.5 rounded-lg bg-zinc-900 text-zinc-100 font-mono text-xs overflow-x-auto">
                  <code>bash {scriptFilename}</code>
                </pre>
                <p className="text-xs text-zinc-500">
                  After pushing, enable GitHub Pages at{' '}
                  <span className="font-mono">{repoUrl}/settings/pages</span> (Branch: <span className="font-mono">main</span>, Folder: <span className="font-mono">/(root)</span>) for live site:{' '}
                  <span className="font-mono">{pagesUrl}</span>.
                </p>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className="md:col-span-4 border border-zinc-200 rounded-xl p-2.5 space-y-1">
                {files.map((file) => {
                  const selected = file.path === activeFile.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => setSelectedFilePath(file.path)}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 text-left rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FFF4F2] text-[#C93830] font-semibold'
                          : 'text-zinc-700 hover:bg-zinc-50'
                      }`}
                    >
                      <FileCode2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{file.path}</span>
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-8 border border-zinc-200 rounded-xl overflow-hidden">
                <div className="px-4 py-3 border-b border-zinc-200 flex items-center justify-between gap-2 bg-zinc-50">
                  <span className="font-mono text-xs font-semibold text-zinc-900">
                    {activeFile.path}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(activeFile.path, activeFile.content)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:bg-zinc-100 rounded-md cursor-pointer"
                  >
                    {copiedId === activeFile.path ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy File</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 bg-zinc-900 text-zinc-100 font-mono text-xs leading-5 overflow-auto max-h-[340px]">
                  <code>{activeFile.content}</code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
