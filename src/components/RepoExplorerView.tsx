import { useMemo, useState } from 'react';
import { Check, Copy, Download, Eye, FileCode2, Folder } from 'lucide-react';
import type { RepoFile } from '../types/portfolio';
import { triggerFileDownload } from '../utils/exportZip';

interface RepoExplorerViewProps {
  files: RepoFile[];
  repoName: string;
}

const FOLDER_ORDER: RepoFile['folder'][] = [
  'Root',
  'Linux',
  'ShellScripts',
  'API',
  'Portfolio',
  'Screenshots',
  'GitHub Profile',
];

export function RepoExplorerView({ files, repoName }: RepoExplorerViewProps) {
  const [selectedPath, setSelectedPath] = useState<string>(files[0]?.path ?? 'README.md');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [previewHtml, setPreviewHtml] = useState<boolean>(false);

  const activeFile = useMemo(() => {
    return files.find((f) => f.path === selectedPath) ?? files[0];
  }, [files, selectedPath]);

  const groupedFiles = useMemo(() => {
    return FOLDER_ORDER.map((folder) => ({
      folder,
      items: files.filter((file) => file.folder === folder),
    })).filter((group) => group.items.length > 0);
  }, [files]);

  const handleCopy = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedPath(activeFile.path);
      setTimeout(() => setCopiedPath(null), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = activeFile.content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedPath(activeFile.path);
      setTimeout(() => setCopiedPath(null), 1800);
    }
  };

  const handleDownloadFile = () => {
    if (!activeFile) return;
    const filename = activeFile.path.split('/').pop() ?? 'file.txt';
    triggerFileDownload(filename, activeFile.content);
  };

  const isHtmlFile = activeFile?.language === 'html';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Repository File Tree
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            All 4 capstone sections structured under <span className="font-mono text-slate-900">{repoName}/</span> plus your special GitHub Profile README. Every file reflects your latest profile, Linux, and API updates.
          </p>
        </div>
        <p className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
          {files.filter((f) => f.belongsToMainRepo).length} main repo files · 1 profile README
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left folder tree */}
        <aside
          aria-label="Repository folder structure"
          className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 space-y-5"
        >
          {groupedFiles.map((group) => (
            <div key={group.folder} className="space-y-1">
              <div className="flex items-center gap-2 px-2 py-1 text-xs font-semibold text-slate-500">
                <Folder className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>
                  {group.folder === 'Root'
                    ? `${repoName}/`
                    : group.folder === 'GitHub Profile'
                      ? 'Profile README Repo (Bonus)'
                      : `${group.folder}/`}
                </span>
              </div>
              <ul className="space-y-0.5">
                {group.items.map((file) => {
                  const isSelected = file.path === activeFile?.path;
                  const shortName =
                    file.folder === 'Root' || file.folder === 'GitHub Profile'
                      ? file.path
                      : file.path.replace(`${file.folder}/`, '');
                  return (
                    <li key={file.path}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedPath(file.path);
                          setPreviewHtml(false);
                        }}
                        aria-current={isSelected ? 'true' : undefined}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 text-left text-sm rounded-lg transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 text-blue-700 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <FileCode2
                            className={`w-4 h-4 shrink-0 ${
                              isSelected ? 'text-blue-600' : 'text-slate-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-xs truncate">{shortName}</span>
                        </span>
                        {file.executable && (
                          <span className="text-[11px] font-mono text-slate-400 shrink-0">
                            +x
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>

        {/* Right file inspector */}
        {activeFile && (
          <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-mono font-semibold text-slate-900 truncate">
                    {activeFile.path}
                  </span>
                  <span className="text-xs text-slate-400">·</span>
                  <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                    {activeFile.content.split('\n').length} lines
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">{activeFile.description}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {isHtmlFile && (
                  <button
                    type="button"
                    onClick={() => setPreviewHtml((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{previewHtml ? 'View Source' : 'Render Preview'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedPath === activeFile.path ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadFile}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            {isHtmlFile && previewHtml ? (
              <div className="bg-slate-50 p-4">
                <iframe
                  title="Static index.html preview"
                  srcDoc={activeFile.content}
                  sandbox=""
                  className="w-full h-[560px] bg-white border border-slate-200 rounded-lg"
                />
              </div>
            ) : (
              <div className="overflow-x-auto bg-[#0F172A] text-slate-100 p-5 max-h-[620px]">
                <pre className="font-mono text-xs leading-6 whitespace-pre">
                  <code>{activeFile.content}</code>
                </pre>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
