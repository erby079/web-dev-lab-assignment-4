import { useMemo, useState } from 'react';
import { RefreshCw, Terminal } from 'lucide-react';
import type {
  ApiEvidenceState,
  LinuxSystemProfile,
  StudentProfile,
} from '../types/portfolio';
import { binaryToDecimalSteps, decimalToBinarySteps } from '../utils/binaryMath';

interface LabsViewProps {
  profile: StudentProfile;
  linuxProfile: LinuxSystemProfile;
  apiState: ApiEvidenceState;
  onUpdateLinux: (patch: Partial<LinuxSystemProfile>) => void;
  onFetchApis: () => void;
}

export function LabsView({
  profile,
  linuxProfile,
  apiState,
  onUpdateLinux,
  onFetchApis,
}: LabsViewProps) {
  const [decimalInput, setDecimalInput] = useState<string>('75');
  const [binaryInput, setBinaryInput] = useState<string>('110101');

  const decimalCalc = useMemo(() => {
    const trimmed = decimalInput.trim();
    if (!/^\d+$/.test(trimmed)) {
      return { error: 'Enter a non-negative whole number (e.g. 75).' as string | null, data: null };
    }
    const parsed = Number.parseInt(trimmed, 10);
    if (parsed > 1048575) {
      return { error: 'Enter a number up to 1,048,575 for table display.' as string | null, data: null };
    }
    return { error: null, data: decimalToBinarySteps(parsed) };
  }, [decimalInput]);

  const binaryCalc = useMemo(() => {
    const trimmed = binaryInput.trim();
    if (!/^[01]{1,16}$/.test(trimmed)) {
      return { error: 'Enter 1 to 16 bits using only 0 and 1 (e.g. 110101).' as string | null, data: null };
    }
    return { error: null, data: binaryToDecimalSteps(trimmed) };
  }, [binaryInput]);

  const githubUser = profile.githubUsername.trim() || 'erby079';

  return (
    <div className="space-y-10">
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Linux &amp; REST API Lab
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Collect live REST API responses for <span className="font-mono text-slate-900">API/</span>, enter your real Linux workstation specs for <span className="font-mono text-slate-900">Linux/system_profile.md</span>, and verify binary conversions for live evaluation.
        </p>
      </div>

      {/* Question 3: Live REST API Runner */}
      <section aria-labelledby="api-lab-heading" className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-slate-500">Question 3 · API/</p>
            <h2 id="api-lab-heading" className="text-lg font-bold text-slate-900 mt-0.5">
              Live GitHub &amp; JSONPlaceholder REST API Runner
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Fetches <span className="font-mono text-xs">https://api.github.com/users/{githubUser}</span> and{' '}
              <span className="font-mono text-xs">https://jsonplaceholder.typicode.com/posts</span> directly, automatically populating{' '}
              <span className="font-mono text-xs">github_profile.json</span>, <span className="font-mono text-xs">sample_posts.json</span>, and{' '}
              <span className="font-mono text-xs">api_summary.md</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={onFetchApis}
            disabled={apiState.loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RefreshCw
              className={`w-4 h-4 ${apiState.loading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>{apiState.loading ? 'Fetching Live APIs...' : 'Fetch Live APIs'}</span>
          </button>
        </div>

        {apiState.error && (
          <div
            role="alert"
            className="p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
          >
            <strong>API request issue:</strong> {apiState.error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <span className="block text-xs text-slate-500">GitHub API HTTP Status</span>
            <p className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900">
              {apiState.githubHttpStatus !== null
                ? `${apiState.githubHttpStatus} ${apiState.githubHttpStatus === 200 ? 'OK' : ''}`
                : 'Not fetched yet'}
            </p>
            <span className="text-xs text-slate-500 font-mono">
              /users/{githubUser}
            </span>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <span className="block text-xs text-slate-500">JSONPlaceholder Posts (jq length)</span>
            <p className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900">
              {apiState.postsCount !== null ? `${apiState.postsCount} posts` : 'Not fetched yet'}
            </p>
            <span className="text-xs text-slate-500 font-mono">
              HTTP {apiState.postsHttpStatus ?? '—'}
            </span>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <span className="block text-xs text-slate-500">Observed GitHub Repos / Followers</span>
            <p className="mt-1 text-lg font-bold font-mono tabular-nums text-slate-900">
              {apiState.githubSummary
                ? `${apiState.githubSummary.public_repos} repos · ${apiState.githubSummary.followers} followers`
                : 'Waiting for live fetch'}
            </p>
            <span className="text-xs text-slate-500">
              {apiState.fetchedAt ? `Captured ${apiState.fetchedAt}` : 'Click Fetch Live APIs above'}
            </span>
          </div>
        </div>

        {apiState.githubSummary && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700">
              Equivalent jq filter output ({`jq '{name: .name, repos: .public_repos, followers: .followers, joined: .created_at}'`})
            </p>
            <pre className="p-4 rounded-lg bg-[#0F172A] text-slate-100 font-mono text-xs overflow-x-auto leading-6">
              <code>
                {JSON.stringify(
                  {
                    name: apiState.githubSummary.name,
                    repos: apiState.githubSummary.public_repos,
                    followers: apiState.githubSummary.followers,
                    joined: apiState.githubSummary.created_at,
                  },
                  null,
                  2
                )}
              </code>
            </pre>
          </div>
        )}
      </section>

      {/* Question 1: Linux Workstation Profile */}
      <section aria-labelledby="linux-profile-heading" className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-slate-500">Question 1 · Linux/system_profile.md</p>
            <h2 id="linux-profile-heading" className="text-lg font-bold text-slate-900 mt-0.5">
              Linux Workstation Hardware &amp; OS Specifications
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Enter the real values returned by <span className="font-mono text-xs">lscpu</span>, <span className="font-mono text-xs">free -h</span>,{' '}
              <span className="font-mono text-xs">lsblk</span>, and <span className="font-mono text-xs">uname -r</span> on your Linux machine. Never guess hardware specs.
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 shrink-0">
            <Terminal className="w-4 h-4" aria-hidden="true" />
            <span>Syncs to Linux/system_profile.md</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="linux-cpu" className="block text-xs font-semibold text-slate-700">
              CPU model and number of cores <span className="font-mono font-normal text-slate-500">(lscpu)</span>
            </label>
            <input
              id="linux-cpu"
              type="text"
              value={linuxProfile.cpuModelAndCores}
              onChange={(e) => onUpdateLinux({ cpuModelAndCores: e.target.value })}
              placeholder="e.g. Intel Core i5-1235U (10 cores / 12 threads)"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="linux-os" className="block text-xs font-semibold text-slate-700">
              Operating system name <span className="font-mono font-normal text-slate-500">(cat /etc/os-release)</span>
            </label>
            <input
              id="linux-os"
              type="text"
              value={linuxProfile.osName}
              onChange={(e) => onUpdateLinux({ osName: e.target.value })}
              placeholder="e.g. Ubuntu 24.04.1 LTS"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="linux-total-ram" className="block text-xs font-semibold text-slate-700">
              Total RAM <span className="font-mono font-normal text-slate-500">(free -h)</span>
            </label>
            <input
              id="linux-total-ram"
              type="text"
              value={linuxProfile.totalRam}
              onChange={(e) => onUpdateLinux({ totalRam: e.target.value })}
              placeholder="e.g. 15Gi"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="linux-avail-ram" className="block text-xs font-semibold text-slate-700">
              Available RAM <span className="font-mono font-normal text-slate-500">(free -h)</span>
            </label>
            <input
              id="linux-avail-ram"
              type="text"
              value={linuxProfile.availableRam}
              onChange={(e) => onUpdateLinux({ availableRam: e.target.value })}
              placeholder="e.g. 11Gi"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="linux-storage" className="block text-xs font-semibold text-slate-700">
              Primary storage size &amp; type <span className="font-mono font-normal text-slate-500">(lsblk, ROTA=0 is SSD)</span>
            </label>
            <input
              id="linux-storage"
              type="text"
              value={linuxProfile.primaryStorage}
              onChange={(e) => onUpdateLinux({ primaryStorage: e.target.value })}
              placeholder="e.g. 512GB NVMe SSD (ROTA=0)"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="linux-kernel" className="block text-xs font-semibold text-slate-700">
              Kernel version <span className="font-mono font-normal text-slate-500">(uname -r)</span>
            </label>
            <input
              id="linux-kernel"
              type="text"
              value={linuxProfile.kernelVersion}
              onChange={(e) => onUpdateLinux({ kernelVersion: e.target.value })}
              placeholder="e.g. 6.8.0-45-generic"
              className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
            />
          </div>
        </div>
      </section>

      {/* Question 1: Interactive Binary Number Representation Verifier */}
      <section aria-labelledby="binary-lab-heading" className="space-y-4">
        <div>
          <p className="text-xs font-mono text-slate-500">Question 1 · Binary Number Representation</p>
          <h2 id="binary-lab-heading" className="text-lg font-bold text-slate-900 mt-0.5">
            Step-by-Step Binary Conversion Verifier
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Pre-loaded with your exact assessment values (75₁₀ and 110101₂). Test any number during live evaluation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Decimal to Binary */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1 flex-1">
                <label htmlFor="dec-input" className="block text-xs font-semibold text-slate-700">
                  Decimal to Binary (Repeated Division by 2)
                </label>
                <input
                  id="dec-input"
                  type="text"
                  inputMode="numeric"
                  value={decimalInput}
                  onChange={(e) => setDecimalInput(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                type="button"
                onClick={() => setDecimalInput('75')}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset to 75
              </button>
            </div>

            {decimalCalc.error ? (
              <p className="text-sm text-red-700">{decimalCalc.error}</p>
            ) : (
              decimalCalc.data && (
                <>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Division</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Quotient</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Remainder</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 font-mono tabular-nums text-xs">
                        {decimalCalc.data.steps.map((step, idx) => (
                          <tr key={`${step.dividend}-${idx}`} className="hover:bg-slate-50/60">
                            <td className="py-2 px-3 text-slate-900">{step.dividend} ÷ 2</td>
                            <td className="py-2 px-3 text-right text-slate-700">{step.quotient}</td>
                            <td className="py-2 px-3 text-right font-semibold text-blue-700">
                              {step.remainder}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-sm text-slate-700">
                    Read remainders bottom-to-top:{' '}
                    <strong className="font-mono text-slate-900">
                      {decimalInput.trim()}₁₀ = {decimalCalc.data.binary}₂
                    </strong>
                  </p>
                </>
              )
            )}
          </div>

          {/* Binary to Decimal */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1 flex-1">
                <label htmlFor="bin-input" className="block text-xs font-semibold text-slate-700">
                  Binary to Decimal (Positional Weight Method)
                </label>
                <input
                  id="bin-input"
                  type="text"
                  value={binaryInput}
                  onChange={(e) => setBinaryInput(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm font-mono tabular-nums border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                type="button"
                onClick={() => setBinaryInput('110101')}
                className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset to 110101
              </button>
            </div>

            {binaryCalc.error ? (
              <p className="text-sm text-red-700">{binaryCalc.error}</p>
            ) : (
              binaryCalc.data && (
                <>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                        <tr>
                          <th className="py-2.5 px-3 font-semibold">Bit</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Power</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Weight</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Value</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 font-mono tabular-nums text-xs">
                        {binaryCalc.data.steps.map((step) => (
                          <tr key={step.power} className="hover:bg-slate-50/60">
                            <td className="py-2 px-3 font-semibold text-slate-900">{step.bit}</td>
                            <td className="py-2 px-3 text-right text-slate-700">2^{step.power}</td>
                            <td className="py-2 px-3 text-right text-slate-700">{step.weight}</td>
                            <td className="py-2 px-3 text-right font-semibold text-blue-700">
                              {step.contribution}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-sm text-slate-700">
                    Sum of positional weights:{' '}
                    <strong className="font-mono text-slate-900">
                      {binaryInput.trim()}₂ = {binaryCalc.data.decimal}₁₀
                    </strong>
                  </p>
                </>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
