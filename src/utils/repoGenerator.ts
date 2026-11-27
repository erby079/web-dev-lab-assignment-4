import type {
  ApiEvidenceState,
  AuditCheck,
  CommitStep,
  LinuxSystemProfile,
  RepoFile,
  StudentProfile,
} from '../types/portfolio';

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  name: 'Bablu Kumar',
  rollNumber: '2601730322',
  section: '',
  university: 'K.R. Mangalam University',
  degreeProgram: '',
  expectedGraduation: '',
  coursework: '',
  location: '',
  email: 'erby079@gmail.com',
  phone: '9460985179',
  githubUsername: 'erby079',
  repoName: 'DeveloperPortfolio',
  linkedinUrl: 'https://www.linkedin.com/in/aryan-mishra-93664742b/',
  careerDirection: 'DevOps Engineering',
  bio: 'Student developer and aspiring DevOps engineer building practical skills in Linux, Bash automation, Git, APIs, and reliable software delivery.',
};

export const DEFAULT_LINUX_PROFILE: LinuxSystemProfile = {
  cpuModelAndCores: '',
  totalRam: '',
  availableRam: '',
  primaryStorage: '',
  osName: '',
  kernelVersion: '',
  commandsOutput:
    'TODO: Generate actual Linux command output using the commands in Linux/README.md.',
  sysinfoOutput:
    'TODO: Generate using ./ShellScripts/sysinfo.sh | tee ShellScripts/sysinfo_output.txt',
};

export const DEFAULT_API_STATE: ApiEvidenceState = {
  fetchedAt: null,
  githubHttpStatus: null,
  githubRawJson: JSON.stringify(
    {
      _TODO: 'Fetch erby079 GitHub profile using API/README.md or click Fetch Live APIs',
    },
    null,
    2
  ),
  githubSummary: null,
  postsHttpStatus: null,
  postsCount: null,
  postsRawJson: JSON.stringify(
    ['TODO: Fetch JSONPlaceholder posts using API/README.md or click Fetch Live APIs'],
    null,
    2
  ),
  loading: false,
  error: null,
};

export const COMMIT_PLAN: CommitStep[] = [
  {
    index: 1,
    message: 'chore: initialize DeveloperPortfolio repository structure',
    paths: ['Screenshots/README.md'],
    description: 'Create base directory layout and evidence capture checklist.',
  },
  {
    index: 2,
    message: 'docs: add root README with student details and portfolio links',
    paths: ['README.md'],
    description: 'Document student name, roll number, section, GitHub, LinkedIn, and GitHub Pages URL.',
  },
  {
    index: 3,
    message: 'docs: add Linux system profile, binary conversions, and command outputs',
    paths: ['Linux/README.md', 'Linux/system_profile.md', 'Linux/commands_output.txt'],
    description: 'Question 1 deliverables: hardware profile, 75 -> 1001011, 110101 -> 53, and command evidence.',
  },
  {
    index: 4,
    message: 'feat: add sysinfo.sh system information report script',
    paths: ['ShellScripts/README.md', 'ShellScripts/sysinfo.sh', 'ShellScripts/sysinfo_output.txt'],
    description: 'Question 2 part 1: Bash system report script and captured output.',
  },
  {
    index: 5,
    message: 'feat: add backup.sh timestamped archive automation script',
    paths: ['ShellScripts/backup.sh'],
    description: 'Question 2 part 2: Bash compressed folder backup automation with backup.log.',
  },
  {
    index: 6,
    message: 'data: add GitHub and JSONPlaceholder API responses and summary',
    paths: ['API/README.md', 'API/api_summary.md', 'API/github_profile.json', 'API/sample_posts.json'],
    description: 'Question 3 deliverables: REST API evidence, HTTP status, and jq filter documentation.',
  },
  {
    index: 7,
    message: 'docs: add technical resume template and deliverables guide',
    paths: ['Portfolio/README.md', 'Portfolio/resume_template.md'],
    description: 'Question 4 part 1: One-page DevOps resume template and portfolio checklist.',
  },
  {
    index: 8,
    message: 'docs: add personalised semester-wise DevOps learning roadmap',
    paths: ['Portfolio/learning_roadmap.md'],
    description: 'Question 4 part 2: Semester 1 through Semester 5+ DevOps specialisation roadmap.',
  },
  {
    index: 9,
    message: 'feat: publish static GitHub Pages portfolio homepage (index.html)',
    paths: ['index.html'],
    description: 'Deployable static portfolio website served from main branch /(root) on GitHub Pages.',
  },
];

export function getGitHubProfileUrl(profile: StudentProfile): string {
  const user = profile.githubUsername.trim() || 'erby079';
  return `https://github.com/${user}`;
}

export function getRepositoryUrl(profile: StudentProfile): string {
  const user = profile.githubUsername.trim() || 'erby079';
  const repo = profile.repoName.trim() || 'DeveloperPortfolio';
  return `https://github.com/${user}/${repo}`;
}

export function getGitHubPagesUrl(profile: StudentProfile): string {
  const user = profile.githubUsername.trim() || 'erby079';
  const repo = profile.repoName.trim() || 'DeveloperPortfolio';
  return `https://${user}.github.io/${repo}/`;
}

export function formatSectionLabel(section: string): string {
  const trimmed = section.trim();
  if (!trimmed) return '';
  return /^section\b/i.test(trimmed) ? trimmed : `Section ${trimmed}`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function generateRootReadme(profile: StudentProfile): string {
  const githubUrl = getGitHubProfileUrl(profile);
  const pagesUrl = getGitHubPagesUrl(profile);
  const sectionValue = formatSectionLabel(profile.section) || 'TODO — Add your section';
  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';

  return `# ${repoName} — ${profile.name}

Beginner Developer Ecosystem Portfolio for the CS Fundamentals & Career Pathways capstone assignment.

## Student details

- **Name:** ${profile.name}
- **Roll number:** ${profile.rollNumber}
- **Section:** ${sectionValue}
- **University:** ${profile.university}
- **Career direction:** ${profile.careerDirection}
- **GitHub profile:** ${githubUrl}
- **LinkedIn profile:** ${profile.linkedinUrl}
- **Deployed GitHub Pages portfolio:** ${pagesUrl}

## Repository sections

- [Linux](Linux/): system profile, binary conversion, and command output.
- [ShellScripts](ShellScripts/): system report and folder backup automation.
- [API](API/): GitHub and JSONPlaceholder API responses and summary.
- [Portfolio](Portfolio/): resume and semester-wise DevOps learning roadmap.
- [Screenshots](Screenshots/): genuine evidence screenshots.

## Before submission

1. Ensure this public GitHub repository is named \`DeveloperPortfolio\`.
2. Run the Linux commands and scripts on your workstation and replace any remaining TODO fields with actual outputs.
3. Add your finalised one-page \`Portfolio/resume.pdf\`.
4. Capture genuine terminal, GitHub, and LinkedIn screenshots inside \`Screenshots/\`.
5. Maintain at least 8 meaningful Git commits across all sections.

## GitHub Pages

Open **Settings -> Pages -> Deploy from a branch**, choose \`main\` and \`/(root)\`, then click **Save**.

Expected website: ${pagesUrl}
`;
}

export function generateStaticIndexHtml(profile: StudentProfile): string {
  const githubUrl = getGitHubProfileUrl(profile);
  const repoUrl = getRepositoryUrl(profile);
  const name = escapeHtml(profile.name);
  const university = escapeHtml(profile.university);
  const roll = escapeHtml(profile.rollNumber);
  const formattedSection = formatSectionLabel(profile.section);
  const sectionSuffix = formattedSection
    ? ` &middot; ${escapeHtml(formattedSection)}`
    : '';
  const bio = escapeHtml(profile.bio);
  const linkedinUrl = escapeHtml(profile.linkedinUrl);
  const email = escapeHtml(profile.email);
  const repoName = escapeHtml(profile.repoName.trim() || 'DeveloperPortfolio');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${name} — student developer and aspiring DevOps engineer">
  <title>${name} | Developer Portfolio</title>
  <style>
    :root { --ink: #172033; --muted: #596579; --accent: #2457c5; --panel: #f2f5fa; }
    * { box-sizing: border-box; }
    body { margin: 0; font: 16px/1.65 system-ui, -apple-system, Segoe UI, sans-serif; color: var(--ink); background: #fff; }
    header { background: #101d36; color: white; padding: 4rem max(1.25rem, calc((100% - 920px) / 2)); }
    header p { color: #d8e2f4; max-width: 720px; }
    main { max-width: 920px; margin: 2rem auto; padding: 0 1.25rem; }
    section { margin: 2.2rem 0; }
    h2 { border-bottom: 2px solid #e4eaf3; padding-bottom: 0.4rem; }
    .skills { display: flex; flex-wrap: wrap; gap: 0.6rem; padding: 0; list-style: none; }
    .skills li { background: var(--panel); padding: 0.35rem 0.8rem; border-radius: 6px; font-size: 0.92rem; }
    .card { background: var(--panel); border-radius: 12px; padding: 1.15rem 1.3rem; }
    a { color: var(--accent); }
    header a { color: #cfe0ff; }
    footer { text-align: center; padding: 2rem; color: var(--muted); }
  </style>
</head>
<body>
  <header>
    <h1>${name}</h1>
    <p>${university} &middot; Roll Number ${roll}${sectionSuffix}</p>
    <p>${bio}</p>
    <p>
      <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">GitHub</a> &middot;
      <a href="${linkedinUrl}" target="_blank" rel="noopener">LinkedIn</a> &middot;
      <a href="mailto:${email}">${email}</a>
    </p>
  </header>
  <main>
    <section>
      <h2>About Me</h2>
      <p>I am a student at ${university}, interested in software development and DevOps engineering. I am building a foundation in Linux, shell scripting, version control, API interaction, and web development through coursework and hands-on projects.</p>
    </section>
    <section>
      <h2>Technical Skills</h2>
      <ul class="skills">
        <li>Linux</li>
        <li>Bash</li>
        <li>Git &amp; GitHub</li>
        <li>REST APIs</li>
        <li>JSON / jq</li>
        <li>Markdown</li>
        <li>HTML</li>
        <li>DevOps fundamentals</li>
      </ul>
      <p>Learning interests: CI/CD, Docker, cloud infrastructure, Terraform, and Kubernetes.</p>
    </section>
    <section>
      <h2>Projects</h2>
      <article class="card">
        <h3>${repoName}</h3>
        <p>Capstone project documenting Linux system information, Bash automation scripts, Git workflow, REST API data retrieval, and a developer learning roadmap.</p>
        <a href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener">View source on GitHub</a>
      </article>
    </section>
    <section>
      <h2>Career Direction</h2>
      <p>${escapeHtml(profile.careerDirection)} &mdash; developing skills in automation, CI/CD, containers, cloud platforms, Infrastructure as Code, and monitoring.</p>
    </section>
    <section>
      <h2>Contact</h2>
      <p>
        <a href="${linkedinUrl}" target="_blank" rel="noopener">Connect on LinkedIn</a> &middot;
        <a href="${escapeHtml(githubUrl)}" target="_blank" rel="noopener">GitHub profile</a> &middot;
        <a href="mailto:${email}">${email}</a>
      </p>
    </section>
  </main>
  <footer>&copy; <span id="year"></span> ${name} &middot; Developer Portfolio</footer>
  <script>document.getElementById('year').textContent = new Date().getFullYear();</script>
</body>
</html>
`;
}

export function generateLinuxReadme(): string {
  return `# Linux lab — evidence collection

Run from the root of the cloned repository:

\`\`\`bash
{
  echo '===== lscpu ====='; lscpu
  echo '===== free -h ====='; free -h
  echo '===== lsblk ====='; lsblk -o NAME,SIZE,ROTA,TYPE,MODEL
  echo '===== uname -a ====='; uname -a
  echo '===== OS release ====='; cat /etc/os-release
  echo '===== ls -la ~ ====='; ls -la ~
  echo '===== ps aux | head -10 ====='; ps aux | head -10
  echo '===== df -h ====='; df -h
  echo '===== free -h ====='; free -h
} > Linux/commands_output.txt
\`\`\`

Use these outputs to complete \`system_profile.md\`. For \`lsblk\`, identify the primary drive; \`ROTA=0\` generally indicates solid-state media and \`ROTA=1\` rotational media.

\`\`\`bash
git add Linux/
git commit -m "docs: add system profile and Linux command outputs"
\`\`\`
`;
}

export function generateSystemProfileMd(linux: LinuxSystemProfile): string {
  const cpu = linux.cpuModelAndCores.trim() || 'TODO — `lscpu`';
  const totalRam = linux.totalRam.trim() || 'TODO — `free -h`';
  const availableRam = linux.availableRam.trim() || 'TODO — `free -h`';
  const storage = linux.primaryStorage.trim() || 'TODO — `lsblk -o NAME,SIZE,ROTA,TYPE,MODEL`';
  const osName = linux.osName.trim() || 'TODO — `cat /etc/os-release`';
  const kernel = linux.kernelVersion.trim() || 'TODO — `uname -r`';

  return `# System Profile

Fill in the hardware and OS specifications from the Linux workstation used for evaluation. Do not guess these values.

| Component | Specification |
| --- | --- |
| CPU model and number of cores | ${cpu} |
| Total RAM | ${totalRam} |
| Available RAM | ${availableRam} |
| Primary storage size and type (SSD/HDD) | ${storage} |
| Operating system name | ${osName} |
| Kernel version | ${kernel} |

## Binary Number Representation

### Decimal 75 to binary — repeated division by 2

| Division | Quotient | Remainder |
| --- | --- | --- |
| 75 ÷ 2 | 37 | 1 |
| 37 ÷ 2 | 18 | 1 |
| 18 ÷ 2 | 9 | 0 |
| 9 ÷ 2 | 4 | 1 |
| 4 ÷ 2 | 2 | 0 |
| 2 ÷ 2 | 1 | 0 |
| 1 ÷ 2 | 0 | 1 |

Read remainders from bottom to top: **75₁₀ = 1001011₂**.

### Binary 110101 to decimal — positional weight method

\`\`\`text
110101₂ = (1×2⁵) + (1×2⁴) + (0×2³) + (1×2²) + (0×2¹) + (1×2⁰)
        = 32 + 16 + 0 + 4 + 0 + 1 = 53₁₀
\`\`\`

### Why computers use binary

Computers use binary internally because digital electronic circuits can reliably represent two states, such as low and high voltage, as 0 and 1.

See \`commands_output.txt\` for actual command output collected on your workstation.
`;
}

export function generateShellScriptsReadme(profile: StudentProfile): string {
  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';
  return `# Shell scripting lab

Both scripts are authored for ${profile.name} (roll number ${profile.rollNumber}).

From the repository root:

\`\`\`bash
chmod +x ShellScripts/sysinfo.sh ShellScripts/backup.sh
./ShellScripts/sysinfo.sh | tee ShellScripts/sysinfo_output.txt
./ShellScripts/backup.sh "$HOME/${repoName}"
\`\`\`

Verify the archive and log in \`~/DeveloperPortfolio_Backups/\`. Capture the successful backup terminal screen as \`Screenshots/backup_demo.png\`.

\`\`\`bash
git add ShellScripts/
git commit -m "feat: add system report and backup automation scripts"
\`\`\`
`;
}

export function generateSysinfoSh(profile: StudentProfile): string {
  return `#!/usr/bin/env bash
# Author: ${profile.name}
# Roll number: ${profile.rollNumber}
# Purpose: Print a formatted system information report.
set -euo pipefail

AUTHOR_NAME="${profile.name}"
ROLL_NUMBER="${profile.rollNumber}"

echo "========================================"
echo "System Information Report"
echo "Name: $AUTHOR_NAME"
echo "Roll number: $ROLL_NUMBER"
echo "Date: $(date)"
echo "========================================"

if command -v lscpu >/dev/null 2>&1; then
  cpu_model=$(lscpu | awk -F: '/Model name/ {sub(/^[ \\t]+/, "", $2); print $2; exit}')
  cpu_cores=$(lscpu | awk -F: '/^CPU\\(s\\)/ {gsub(/[ \\t]/, "", $2); print $2; exit}')
else
  cpu_model=$(awk -F: '/model name/ {sub(/^[ \\t]+/, "", $2); print $2; exit}' /proc/cpuinfo)
  cpu_cores=$(grep -c '^processor' /proc/cpuinfo)
fi

printf '\\nCPU model: %s\\nCPU cores/logical CPUs: %s\\n' "\${cpu_model:-Unknown}" "\${cpu_cores:-Unknown}"

echo
echo "Memory (total and used):"
free -h | awk 'NR==2 {printf "Total: %s\\nUsed: %s\\n", $2, $3}'

echo
echo "Top 3 processes by CPU usage:"
ps -eo pid,comm,%cpu --sort=-%cpu | head -4

echo
echo "Report generated successfully."
`;
}

export function generateBackupSh(profile: StudentProfile): string {
  return `#!/usr/bin/env bash
# Author: ${profile.name}
# Roll number: ${profile.rollNumber}
# Purpose: Create a timestamped compressed backup of a folder.
set -euo pipefail

if [[ $# -ne 1 ]]; then
  echo "Usage: ./backup.sh <folder>" >&2
  exit 1
fi

source_dir=$1
if [[ ! -d "$source_dir" ]]; then
  echo "Error: folder does not exist: $source_dir" >&2
  exit 1
fi

backup_dir="$HOME/DeveloperPortfolio_Backups"
mkdir -p "$backup_dir"

timestamp=$(date '+%Y-%m-%d_%H-%M-%S')
archive="$backup_dir/backup_\${timestamp}.tar.gz"

if tar -czf "$archive" -C "$(dirname "$source_dir")" "$(basename "$source_dir")"; then
  size=$(du -h "$archive" | awk '{print $1}')
  echo "Backup successful: $archive (size: $size)"
  printf '%s SUCCESS %s %s\\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$archive" "$size" >> "$backup_dir/backup.log"
else
  printf '%s FAILURE %s\\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$source_dir" >> "$backup_dir/backup.log"
  echo "Error: backup failed." >&2
  exit 1
fi
`;
}

export function generateApiReadme(profile: StudentProfile): string {
  const user = profile.githubUsername.trim() || 'erby079';
  return `# API lab

Install tools if needed: \`sudo apt update && sudo apt install curl jq -y\`.

Run from the repository root to fetch ${profile.name}'s public GitHub profile and the JSONPlaceholder sample posts:

\`\`\`bash
curl -fL "https://api.github.com/users/${user}" -o API/github_profile.json
jq '{name: .name, repos: .public_repos, followers: .followers, joined: .created_at}' API/github_profile.json
curl -fL "https://jsonplaceholder.typicode.com/posts" -o API/sample_posts.json
jq length API/sample_posts.json
curl -sS -o /dev/null -w '%{http_code}\\n' "https://api.github.com/users/${user}"
\`\`\`

Record the actual HTTP status and post count in \`api_summary.md\`. Do not manually invent API values.

\`\`\`bash
git add API/
git commit -m "data: add GitHub and JSONPlaceholder API responses and summary"
\`\`\`
`;
}

export function generateApiSummaryMd(
  profile: StudentProfile,
  api: ApiEvidenceState
): string {
  const user = profile.githubUsername.trim() || 'erby079';
  const statusLine =
    api.githubHttpStatus !== null
      ? `${api.githubHttpStatus} ${api.githubHttpStatus === 200 ? 'OK' : ''}`.trim()
      : 'TODO — record the actual result of the curl command.';
  const postsLine =
    api.postsCount !== null
      ? `${api.postsCount}`
      : 'TODO — record actual output.';
  const jqPreviewBlock = api.githubSummary
    ? `\n### Observed jq output\n\n\`\`\`json\n${JSON.stringify(
        {
          name: api.githubSummary.name,
          repos: api.githubSummary.public_repos,
          followers: api.githubSummary.followers,
          joined: api.githubSummary.created_at,
        },
        null,
        2
      )}\n\`\`\`\n`
    : '';

  return `# API Interaction Summary

## What is a REST API?

A REST API allows software systems to communicate over HTTP using resource-oriented endpoints and methods such as GET. The server returns a response, often JSON, which the client can inspect or process.

## HTTP status codes

- **200 OK:** the request succeeded.
- **404 Not Found:** the requested resource could not be found at that URL.

## jq filter used

\`\`\`bash
jq '{name: .name, repos: .public_repos, followers: .followers, joined: .created_at}'
\`\`\`

- \`{ ... }\` creates a new JSON object.
- \`name: .name\` selects the input \`name\` field.
- \`repos: .public_repos\` selects \`public_repos\` and labels it \`repos\`.
- \`followers: .followers\` selects the follower count.
- \`joined: .created_at\` selects the account creation timestamp and labels it \`joined\`.

## Observed results

- **GitHub username:** ${user}
- **GitHub profile HTTP status:** ${statusLine}
- **JSONPlaceholder posts count (\`jq length\`):** ${postsLine}
${jqPreviewBlock}
Evidence files: \`github_profile.json\` and \`sample_posts.json\`.
`;
}

export function generatePortfolioReadme(profile: StudentProfile): string {
  const user = profile.githubUsername.trim() || 'erby079';
  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';
  return `# Portfolio deliverables

## Resume PDF

A one-page draft resume PDF should be saved as \`resume.pdf\` (you can print/save directly from the Portfolio Studio view). Add your real email, phone, degree/program, expected graduation year, and verified coursework before submission. Remove any skills that you cannot demonstrate.

## Learning roadmap

\`learning_roadmap.md\` is personalised for a ${profile.careerDirection} specialisation. Update it as your skills and interests develop.

## GitHub and LinkedIn profile evidence

- Complete GitHub profile photo, bio, and at least two skills.
- Create a profile README repository named exactly \`${user}\`, with a skills table and project links.
- Pin \`${repoName}\` on your GitHub profile.
- Update LinkedIn with a professional photo, headline, education, at least two skills, and \`${repoName}\` as a project with its GitHub link.
- Capture your own screenshots as \`Screenshots/github_profile.png\` and \`Screenshots/linkedin_profile.png\`.

Commit the resume and roadmap:

\`\`\`bash
git add Portfolio/
git commit -m "docs: add technical resume and personalised learning roadmap"
\`\`\`

Commit profile screenshots separately:

\`\`\`bash
git add Screenshots/
git commit -m "docs: add GitHub and LinkedIn profile screenshots"
\`\`\`
`;
}

export function generateResumeTemplateMd(profile: StudentProfile): string {
  const githubUrl = getGitHubProfileUrl(profile);
  const repoUrl = getRepositoryUrl(profile);
  const degree = profile.degreeProgram.trim() || 'ADD YOUR DEGREE / PROGRAM';
  const graduation = profile.expectedGraduation.trim() || 'ADD YEAR';
  const coursework =
    profile.coursework.trim() ||
    'ADD ONLY COURSES YOU HAVE COMPLETED OR ARE CURRENTLY STUDYING';
  const location = profile.location.trim() || 'ADD YOUR CITY';
  const formattedSection = formatSectionLabel(profile.section);
  const sectionText = formattedSection ? ` · ${formattedSection}` : '';

  return `# ${profile.name}

**Student Developer | Aspiring DevOps Engineer**
${profile.university} · Roll No. ${profile.rollNumber}${sectionText}

- **GitHub:** ${githubUrl}
- **LinkedIn:** ${profile.linkedinUrl}
- **Email:** ${profile.email}
- **Phone:** ${profile.phone}
- **Location:** ${location}

## Career Objective

Computer science student at ${profile.university} developing practical foundations in Linux, Bash automation, Git/GitHub, REST APIs, and web technologies. Interested in DevOps engineering, automation, CI/CD, cloud infrastructure, and reliable software delivery.

## Education

**${degree}** — ${profile.university}
Expected graduation: ${graduation}
Relevant coursework: ${coursework}

## Technical Skills

- **Operating systems:** Linux command line
- **Scripting:** Bash
- **Version control:** Git and GitHub
- **API tools:** curl, jq, JSON
- **Web and documentation:** HTML, Markdown
- **DevOps learning interests:** CI/CD, Docker, cloud platforms, Infrastructure as Code (learning goals)

## Projects

**${profile.repoName.trim() || 'DeveloperPortfolio'} — Capstone Project**
GitHub: ${repoUrl}

A structured developer portfolio demonstrating Linux system documentation, Bash system-report and backup automation, Git-based version control, REST API data retrieval, and a GitHub Pages portfolio website.

## Certifications

Add certifications actually earned. You may list a certification as "In progress" only after you have started preparing for it.

## Experience

Add genuine internships, work, volunteering, or relevant practical experience. If you have none, omit this section rather than inventing experience.
`;
}

export function generateLearningRoadmapMd(profile: StudentProfile): string {
  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';
  const formattedSection = formatSectionLabel(profile.section);
  const sectionLine = formattedSection ? ` | **Section:** ${formattedSection}` : '';

  return `# Personalised Learning Roadmap — ${profile.name}

**University:** ${profile.university} | **Roll number:** ${profile.rollNumber}${sectionLine} | **Specialisation:** ${profile.careerDirection}

## Semester 1 — Current

### Skills learned

- Linux command-line navigation and system inspection.
- Bash scripting and basic task automation.
- Git/GitHub repository creation, commits, and Markdown documentation.
- REST API requests using \`curl\` and JSON inspection using \`jq\`.
- Basic HTML portfolio development.

### Tools used

Linux terminal, Bash, Git, GitHub, \`curl\`, \`jq\`, Markdown, HTML, and a code editor.

### Capstone milestone

Complete \`${repoName}\`: document the workstation, automate system reporting and backups, retrieve API data, maintain a clean commit history, and publish a portfolio site with GitHub Pages.

## Semester 2 — Planned learning

- **Data Structures:** arrays, linked lists, stacks, queues, trees, sorting, searching, and time complexity.
- **Databases:** SQL, relational modelling, joins, constraints, and database design.
- **Web basics:** semantic HTML, CSS, JavaScript, responsive design, and browser developer tools.
- **DevOps foundations:** deeper Linux administration, networking basics, Git workflows, and introductory CI/CD concepts.
- **Certification goal:** GitHub Foundations certification before the end of Semester 2. Verify current exam availability and requirements before registering.

## Semester 3 onwards — DevOps specialisation

### Semester 3: Linux, networking, and scripting

- Strengthen Linux administration, users/permissions, services, logs, and package management.
- Learn TCP/IP, DNS, HTTP/HTTPS, SSH, and troubleshooting.
- Improve Bash and Python scripting for repeatable operations.
- Build scripts for log analysis, backups, and system health checks.

### Semester 4: CI/CD and containers

- Learn CI/CD pipeline concepts and implement workflows with GitHub Actions.
- Containerise applications with Docker; learn images, containers, volumes, and networks.
- Practise automated testing, build validation, and release workflows.
- Build a project that tests and deploys a small application through a pipeline.

### Semester 5 onwards: Cloud, infrastructure, and orchestration

- Learn a cloud platform (AWS, Azure, or Google Cloud) and its core compute, storage, networking, and identity services.
- Learn Infrastructure as Code with Terraform.
- Study Kubernetes fundamentals: pods, deployments, services, and configuration.
- Add monitoring, logging, alerting, secrets management, and security practices.
- Create a documented end-to-end DevOps project and publish architecture and deployment evidence.

## Progress review

At the end of each semester, record completed courses, labs, certifications, projects, and the next skills to develop. Adjust this roadmap to match the university timetable and actual progress.
`;
}

export function generateScreenshotsReadme(profile: StudentProfile): string {
  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';
  return `# Required genuine screenshots

- \`backup_demo.png\`: terminal showing successful backup filename and size.
- \`github_profile.png\`: your completed GitHub profile (\`${profile.githubUsername}\`) with \`${repoName}\` pinned.
- \`linkedin_profile.png\`: your completed LinkedIn profile showing education, skills, and the project.

Capture these yourself. Do not submit synthetic screenshots or another person's profile.
`;
}

export function generateGitHubProfileReadme(profile: StudentProfile): string {
  const repoUrl = getRepositoryUrl(profile);
  const pagesUrl = getGitHubPagesUrl(profile);
  const user = profile.githubUsername.trim() || 'erby079';
  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';

  return `# Hi, I'm ${profile.name}

Student developer and aspiring **${profile.careerDirection}** specialist at **${profile.university}** (Roll No. \`${profile.rollNumber}\`).

## Focus Areas

- Building practical fluency in Linux administration, Bash automation, and Git workflows.
- Working with REST APIs using \`curl\` and \`jq\`.
- Progressing toward CI/CD pipelines, Docker, Terraform, and Kubernetes.

## Technical Skills

| Area | Technologies |
| --- | --- |
| Operating Systems | Linux command line |
| Automation & Scripting | Bash |
| Version Control | Git, GitHub, GitHub Pages |
| API & Data Tools | REST APIs, \`curl\`, \`jq\`, JSON |
| Web & Documentation | HTML, Markdown |
| Learning Roadmap | CI/CD, Docker, Cloud Platforms, Terraform, Kubernetes |

## Featured Project

- **[${repoName}](${repoUrl})** — CS Fundamentals & Career Pathways capstone documenting Linux system inspection, Bash backup automation, REST API analysis, technical resume, and DevOps roadmap.
- **Live Portfolio:** [${pagesUrl}](${pagesUrl})

## Connect

- GitHub: [${user}](https://github.com/${user})
- LinkedIn: [Profile](${profile.linkedinUrl})
- Email: ${profile.email}
`;
}

export function generateRepoFiles(
  profile: StudentProfile,
  linux: LinuxSystemProfile,
  api: ApiEvidenceState
): RepoFile[] {
  const user = profile.githubUsername.trim() || 'erby079';
  return [
    {
      path: 'README.md',
      folder: 'Root',
      language: 'markdown',
      description: 'Main capstone README with student details, section links, and GitHub Pages setup.',
      content: generateRootReadme(profile),
      belongsToMainRepo: true,
    },
    {
      path: 'index.html',
      folder: 'Root',
      language: 'html',
      description: 'Standalone static portfolio website deployed via GitHub Pages.',
      content: generateStaticIndexHtml(profile),
      belongsToMainRepo: true,
    },
    {
      path: 'Linux/README.md',
      folder: 'Linux',
      language: 'markdown',
      description: 'Question 1 evidence collection commands for the Linux workstation.',
      content: generateLinuxReadme(),
      belongsToMainRepo: true,
    },
    {
      path: 'Linux/system_profile.md',
      folder: 'Linux',
      language: 'markdown',
      description: 'Hardware/OS table and step-by-step binary number conversions (75 and 110101).',
      content: generateSystemProfileMd(linux),
      belongsToMainRepo: true,
    },
    {
      path: 'Linux/commands_output.txt',
      folder: 'Linux',
      language: 'text',
      description: 'Raw output from lscpu, free, lsblk, uname, ps, and df commands.',
      content: linux.commandsOutput,
      belongsToMainRepo: true,
    },
    {
      path: 'ShellScripts/README.md',
      folder: 'ShellScripts',
      language: 'markdown',
      description: 'Question 2 execution and backup verification guide.',
      content: generateShellScriptsReadme(profile),
      belongsToMainRepo: true,
    },
    {
      path: 'ShellScripts/sysinfo.sh',
      folder: 'ShellScripts',
      language: 'bash',
      description: 'Executable Bash script printing formatted CPU, RAM, and top-process report.',
      content: generateSysinfoSh(profile),
      executable: true,
      belongsToMainRepo: true,
    },
    {
      path: 'ShellScripts/backup.sh',
      folder: 'ShellScripts',
      language: 'bash',
      description: 'Executable Bash script creating timestamped tar.gz folder backups with logging.',
      content: generateBackupSh(profile),
      executable: true,
      belongsToMainRepo: true,
    },
    {
      path: 'ShellScripts/sysinfo_output.txt',
      folder: 'ShellScripts',
      language: 'text',
      description: 'Captured output from executing ./ShellScripts/sysinfo.sh.',
      content: linux.sysinfoOutput,
      belongsToMainRepo: true,
    },
    {
      path: 'API/README.md',
      folder: 'API',
      language: 'markdown',
      description: 'Question 3 curl and jq lab commands for GitHub and JSONPlaceholder.',
      content: generateApiReadme(profile),
      belongsToMainRepo: true,
    },
    {
      path: 'API/api_summary.md',
      folder: 'API',
      language: 'markdown',
      description: 'REST API concepts, HTTP 200/404 explanation, jq breakdown, and observed results.',
      content: generateApiSummaryMd(profile, api),
      belongsToMainRepo: true,
    },
    {
      path: 'API/github_profile.json',
      folder: 'API',
      language: 'json',
      description: `Live JSON response from https://api.github.com/users/${user}.`,
      content: api.githubRawJson,
      belongsToMainRepo: true,
    },
    {
      path: 'API/sample_posts.json',
      folder: 'API',
      language: 'json',
      description: 'Live JSON array from https://jsonplaceholder.typicode.com/posts.',
      content: api.postsRawJson,
      belongsToMainRepo: true,
    },
    {
      path: 'Portfolio/README.md',
      folder: 'Portfolio',
      language: 'markdown',
      description: 'Question 4 deliverables checklist covering resume, roadmap, and profile screenshots.',
      content: generatePortfolioReadme(profile),
      belongsToMainRepo: true,
    },
    {
      path: 'Portfolio/resume_template.md',
      folder: 'Portfolio',
      language: 'markdown',
      description: 'Markdown source for Bablu Kumar’s one-page technical resume.',
      content: generateResumeTemplateMd(profile),
      belongsToMainRepo: true,
    },
    {
      path: 'Portfolio/learning_roadmap.md',
      folder: 'Portfolio',
      language: 'markdown',
      description: 'Semester 1 through Semester 5+ DevOps Engineering learning roadmap.',
      content: generateLearningRoadmapMd(profile),
      belongsToMainRepo: true,
    },
    {
      path: 'Screenshots/README.md',
      folder: 'Screenshots',
      language: 'markdown',
      description: 'Checklist for genuine backup_demo.png, github_profile.png, and linkedin_profile.png.',
      content: generateScreenshotsReadme(profile),
      belongsToMainRepo: true,
    },
    {
      path: `${user}/README.md`,
      folder: 'GitHub Profile',
      language: 'markdown',
      description: `Special GitHub Profile README for repository github.com/${user}/${user}.`,
      content: generateGitHubProfileReadme(profile),
      belongsToMainRepo: false,
    },
  ];
}

export function evaluateCapstoneAudit(
  profile: StudentProfile,
  linux: LinuxSystemProfile,
  api: ApiEvidenceState
): AuditCheck[] {
  const repoName = profile.repoName.trim();
  const isExactRepoName = repoName === 'DeveloperPortfolio';
  const hasSection = profile.section.trim().length > 0;
  const linkedinLower = profile.linkedinUrl.toLowerCase();
  const isLeftoverLinkedin =
    linkedinLower.includes('aryan-mishra') || !linkedinLower.startsWith('http');
  const hasEducationComplete =
    profile.degreeProgram.trim().length > 0 &&
    profile.expectedGraduation.trim().length > 0 &&
    profile.location.trim().length > 0;
  const hasLinuxSpecs =
    linux.cpuModelAndCores.trim().length > 0 &&
    linux.totalRam.trim().length > 0 &&
    linux.osName.trim().length > 0 &&
    linux.kernelVersion.trim().length > 0;
  const hasRealApiData =
    api.githubHttpStatus === 200 && api.postsCount !== null && api.postsCount > 0;

  return [
    {
      id: 'repo-name',
      label: 'Public repository named DeveloperPortfolio',
      status: isExactRepoName ? 'pass' : 'action',
      detail: isExactRepoName
        ? `Target repository is set to ${getRepositoryUrl(profile)}.`
        : `Current target is "${repoName || 'empty'}". Assessment instructions strictly require "DeveloperPortfolio" (not "developer-profile").`,
      targetTab: 'profile',
    },
    {
      id: 'student-section',
      label: 'Name, roll number, and section in README.md',
      status: hasSection ? 'pass' : 'action',
      detail: hasSection
        ? `${profile.name} · Roll ${profile.rollNumber} · ${formatSectionLabel(profile.section)} included.`
        : 'Section is missing from the PDF. Add your university section before generating final files.',
      targetTab: 'profile',
    },
    {
      id: 'linkedin-ownership',
      label: 'Personal LinkedIn URL verified',
      status: isLeftoverLinkedin ? 'action' : 'pass',
      detail: isLeftoverLinkedin
        ? 'The attached PDF still contains "aryan-mishra-93664742b". Replace it with Bablu Kumar’s own LinkedIn profile URL.'
        : `LinkedIn URL set to ${profile.linkedinUrl}.`,
      targetTab: 'profile',
    },
    {
      id: 'resume-fields',
      label: 'Resume degree, graduation year, and city completed',
      status: hasEducationComplete ? 'pass' : 'warning',
      detail: hasEducationComplete
        ? `${profile.degreeProgram} (${profile.expectedGraduation}), ${profile.location}.`
        : 'Degree/Program, Expected Graduation Year, or City still contain template placeholders.',
      targetTab: 'profile',
    },
    {
      id: 'linux-evidence',
      label: 'Question 1: Linux system profile & binary conversions',
      status: hasLinuxSpecs ? 'pass' : 'warning',
      detail: hasLinuxSpecs
        ? 'Hardware specs recorded alongside 75₁₀ = 1001011₂ and 110101₂ = 53₁₀.'
        : 'Binary conversions are complete. Run setup_and_push.sh on Linux or enter your lscpu/free/lsblk outputs.',
      targetTab: 'labs',
    },
    {
      id: 'api-evidence',
      label: 'Question 3: Real GitHub & JSONPlaceholder API data',
      status: hasRealApiData ? 'pass' : 'warning',
      detail: hasRealApiData
        ? `Live evidence captured: GitHub HTTP ${api.githubHttpStatus}, JSONPlaceholder ${api.postsCount} posts.`
        : 'Click "Fetch Live APIs" in Linux & API Lab to populate real JSON responses and HTTP status codes.',
      targetTab: 'labs',
    },
    {
      id: 'commit-count',
      label: 'Minimum 8 Git commits prepared',
      status: 'pass',
      detail: `${COMMIT_PLAN.length} atomic commits are staged in the automated setup_and_push.sh script.`,
      targetTab: 'push',
    },
    {
      id: 'screenshots-reminder',
      label: 'Genuine screenshots & resume.pdf ready to add locally',
      status: 'warning',
      detail:
        'Capture backup_demo.png, github_profile.png, and linkedin_profile.png on your machine, plus save Portfolio/resume.pdf.',
      targetTab: 'portfolio',
    },
  ];
}

export function generatePushScript(
  profile: StudentProfile,
  options: { collectLiveLinuxData: boolean }
): string {
  const user = profile.githubUsername.trim() || 'erby079';
  const repo = profile.repoName.trim() || 'DeveloperPortfolio';
  const remoteUrl = `https://github.com/${user}/${repo}.git`;
  const pagesUrl = getGitHubPagesUrl(profile);

  const linuxCollectionBlock = options.collectLiveLinuxData
    ? `# Optional: collect real Linux workstation evidence before committing
if [[ "$(uname -s)" == "Linux" ]]; then
  echo "Collecting live Linux workstation command outputs..."
  {
    echo '===== lscpu ====='; lscpu 2>/dev/null || true
    echo '===== free -h ====='; free -h 2>/dev/null || true
    echo '===== lsblk ====='; lsblk -o NAME,SIZE,ROTA,TYPE,MODEL 2>/dev/null || true
    echo '===== uname -a ====='; uname -a
    echo '===== OS release ====='; cat /etc/os-release 2>/dev/null || true
    echo '===== ls -la ~ ====='; ls -la ~
    echo '===== ps aux | head -10 ====='; ps aux | head -10
    echo '===== df -h ====='; df -h
    echo '===== free -h ====='; free -h 2>/dev/null || true
  } > Linux/commands_output.txt

  chmod +x ShellScripts/sysinfo.sh ShellScripts/backup.sh
  ./ShellScripts/sysinfo.sh | tee ShellScripts/sysinfo_output.txt
  ./ShellScripts/backup.sh "$(pwd)"
fi`
    : `# Ensure shell scripts are executable
chmod +x ShellScripts/sysinfo.sh ShellScripts/backup.sh`;

  const commitCommands = COMMIT_PLAN.map(
    (step) =>
      `# Commit ${step.index}/${COMMIT_PLAN.length}: ${step.description}\ngit add ${step.paths.join(' ')}\ngit commit -m "${step.message}"`
  ).join('\n\n');

  return `#!/usr/bin/env bash
# Automated 9-Commit Git Setup & Push Script
# Student: ${profile.name} (Roll ${profile.rollNumber})
# Target Repository: ${remoteUrl}
#
# Run this script INSIDE the extracted ${repo}/ folder downloaded from the studio.
set -euo pipefail

if [[ ! -f "README.md" || ! -d "Linux" || ! -d "ShellScripts" ]]; then
  echo "Error: Please run this script from the root of the extracted ${repo} folder." >&2
  exit 1
fi

${linuxCollectionBlock}

# Refresh live API responses if curl is available
if command -v curl >/dev/null 2>&1; then
  echo "Verifying live GitHub and JSONPlaceholder APIs..."
  curl -fsSL "https://api.github.com/users/${user}" -o API/github_profile.json || true
  curl -fsSL "https://jsonplaceholder.typicode.com/posts" -o API/sample_posts.json || true
fi

# Initialize Git repository on main branch
if [[ ! -d ".git" ]]; then
  git init -b main
fi

git config user.name "${profile.name}"
git config user.email "${profile.email}"

${commitCommands}

echo ""
echo "Total commits created:"
git rev-list --count HEAD

# Configure GitHub remote and push
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "${remoteUrl}"
else
  git remote add origin "${remoteUrl}"
fi

echo ""
echo "Pushing 9 commits to ${remoteUrl}..."
echo "Make sure you created an EMPTY public repository named '${repo}' on github.com/${user} first."
git push -u origin main

echo ""
echo "Done! Next step: Enable GitHub Pages at:"
echo "  https://github.com/${user}/${repo}/settings/pages"
echo "  Source: Deploy from a branch -> Branch: main -> Folder: /(root) -> Save"
echo "  Expected live portfolio URL: ${pagesUrl}"
`;
}

function toBase64Utf8(content: string): string {
  const bytes = new TextEncoder().encode(content);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function generateSelfContainedPushScript(
  profile: StudentProfile,
  files: RepoFile[],
  options: { collectLiveLinuxData: boolean }
): string {
  const user = profile.githubUsername.trim() || 'erby079';
  const repo = profile.repoName.trim() || 'DeveloperPortfolio';
  const remoteUrl = `https://github.com/${user}/${repo}.git`;
  const pagesUrl = getGitHubPagesUrl(profile);

  const mainFiles = files.filter((f) => f.belongsToMainRepo);

  const fileWriteCommands = mainFiles
    .map((file) => {
      const encoded = toBase64Utf8(file.content);
      const chmodLine = file.executable ? `\nchmod +x "${file.path}"` : '';
      return `cat <<'B64EOF' | base64 -d > "${file.path}"\n${encoded}\nB64EOF${chmodLine}`;
    })
    .join('\n\n');

  const linuxBlock = options.collectLiveLinuxData
    ? `if [[ "$(uname -s)" == "Linux" ]]; then
  echo "Collecting live Linux workstation evidence..."
  {
    echo '===== lscpu ====='; lscpu 2>/dev/null || true
    echo '===== free -h ====='; free -h 2>/dev/null || true
    echo '===== lsblk ====='; lsblk -o NAME,SIZE,ROTA,TYPE,MODEL 2>/dev/null || true
    echo '===== uname -a ====='; uname -a
    echo '===== OS release ====='; cat /etc/os-release 2>/dev/null || true
    echo '===== ls -la ~ ====='; ls -la ~
    echo '===== ps aux | head -10 ====='; ps aux | head -10
    echo '===== df -h ====='; df -h
    echo '===== free -h ====='; free -h 2>/dev/null || true
  } > Linux/commands_output.txt
  ./ShellScripts/sysinfo.sh | tee ShellScripts/sysinfo_output.txt
  ./ShellScripts/backup.sh "$(pwd)"
fi`
    : `echo "Skipping automatic Linux workstation capture (disabled)."`;

  const commitCommands = COMMIT_PLAN.map(
    (step) =>
      `# Commit ${step.index}/${COMMIT_PLAN.length}: ${step.description}\ngit add ${step.paths.join(' ')}\ngit commit -m "${step.message}"`
  ).join('\n\n');

  return `#!/usr/bin/env bash
# Self-Contained All-in-One Builder & 9-Commit GitHub Push Script
# Student: ${profile.name} (Roll ${profile.rollNumber})
# Submission URL: https://github.com/${user}/${repo}
set -euo pipefail

REPO_DIR="${repo}"
mkdir -p "$REPO_DIR/Linux" "$REPO_DIR/ShellScripts" "$REPO_DIR/API" "$REPO_DIR/Portfolio" "$REPO_DIR/Screenshots"
cd "$REPO_DIR"

echo "Writing all ${mainFiles.length} capstone files into $(pwd)..."

${fileWriteCommands}

${linuxBlock}

if command -v curl >/dev/null 2>&1; then
  echo "Refreshing live GitHub and JSONPlaceholder API responses..."
  curl -fsSL "https://api.github.com/users/${user}" -o API/github_profile.json || true
  curl -fsSL "https://jsonplaceholder.typicode.com/posts" -o API/sample_posts.json || true
fi

if [[ ! -d ".git" ]]; then
  git init -b main
fi

git config user.name "${profile.name}"
git config user.email "${profile.email}"

${commitCommands}

echo ""
echo "Created $(git rev-list --count HEAD) Git commits."

if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  echo "GitHub CLI detected: creating public repo '${user}/${repo}' if needed and pushing..."
  gh repo view "${user}/${repo}" >/dev/null 2>&1 || gh repo create "${repo}" --public --source=. --remote=origin
  git remote set-url origin "${remoteUrl}" 2>/dev/null || git remote add origin "${remoteUrl}"
  git push -u origin main
else
  if git remote get-url origin >/dev/null 2>&1; then
    git remote set-url origin "${remoteUrl}"
  else
    git remote add origin "${remoteUrl}"
  fi
  echo "Pushing 9 commits to ${remoteUrl}..."
  echo "Ensure public repository '${repo}' exists at https://github.com/new first."
  git push -u origin main
fi

echo ""
echo "=========================================="
echo "Submission Repository: https://github.com/${user}/${repo}"
echo "Enable GitHub Pages:   https://github.com/${user}/${repo}/settings/pages"
echo "Expected Live Site:    ${pagesUrl}"
echo "=========================================="
`;
}

