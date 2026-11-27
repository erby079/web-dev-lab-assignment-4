import test from 'node:test';
import assert from 'node:assert/strict';
import { decimalToBinarySteps, binaryToDecimalSteps } from './binaryMath';
import {
  COMMIT_PLAN,
  DEFAULT_API_STATE,
  DEFAULT_LINUX_PROFILE,
  DEFAULT_STUDENT_PROFILE,
  evaluateCapstoneAudit,
  generatePushScript,
  generateRepoFiles,
  generateSelfContainedPushScript,
} from './repoGenerator';

test('binaryMath converts decimal 75 to 1001011 with exact 7 division steps', () => {
  const result = decimalToBinarySteps(75);
  assert.equal(result.binary, '1001011');
  assert.equal(result.steps.length, 7);
  assert.deepEqual(result.steps[0], { dividend: 75, quotient: 37, remainder: 1 });
  assert.deepEqual(result.steps[6], { dividend: 1, quotient: 0, remainder: 1 });
});

test('binaryMath converts binary 110101 to decimal 53 with positional weights', () => {
  const result = binaryToDecimalSteps('110101');
  assert.equal(result.decimal, 53);
  assert.equal(result.steps.length, 6);
  assert.equal(result.steps[0].weight, 32);
  assert.equal(result.steps[0].contribution, 32);
  assert.equal(result.steps[5].contribution, 1);
});

test('binaryMath rejects invalid inputs', () => {
  assert.throws(() => decimalToBinarySteps(-1));
  assert.throws(() => binaryToDecimalSteps('10201'));
});

test('generateRepoFiles produces all required Capstone folder paths and Bablu Kumar identity', () => {
  const files = generateRepoFiles(
    DEFAULT_STUDENT_PROFILE,
    DEFAULT_LINUX_PROFILE,
    DEFAULT_API_STATE
  );
  const paths = files.map((f) => f.path);

  const requiredPaths = [
    'README.md',
    'index.html',
    'Linux/README.md',
    'Linux/system_profile.md',
    'Linux/commands_output.txt',
    'ShellScripts/README.md',
    'ShellScripts/sysinfo.sh',
    'ShellScripts/backup.sh',
    'ShellScripts/sysinfo_output.txt',
    'API/README.md',
    'API/api_summary.md',
    'API/github_profile.json',
    'API/sample_posts.json',
    'Portfolio/README.md',
    'Portfolio/resume_template.md',
    'Portfolio/learning_roadmap.md',
    'Screenshots/README.md',
    'erby079/README.md',
  ];

  for (const required of requiredPaths) {
    assert.ok(paths.includes(required), `Missing required path: ${required}`);
  }

  const sysinfo = files.find((f) => f.path === 'ShellScripts/sysinfo.sh')!;
  assert.ok(sysinfo.content.includes('AUTHOR_NAME="Bablu Kumar"'));
  assert.ok(sysinfo.content.includes('ROLL_NUMBER="2601730322"'));
  assert.ok(!sysinfo.content.includes('Aryan'));

  const apiReadme = files.find((f) => f.path === 'API/README.md')!;
  assert.ok(apiReadme.content.includes('https://api.github.com/users/erby079'));
  assert.ok(!apiReadme.content.includes('Aryan'));
});

test('evaluateCapstoneAudit flags leftover Aryan LinkedIn URL, missing section, and wrong repo name', () => {
  const defaultChecks = evaluateCapstoneAudit(
    DEFAULT_STUDENT_PROFILE,
    DEFAULT_LINUX_PROFILE,
    DEFAULT_API_STATE
  );
  const linkedinCheck = defaultChecks.find((c) => c.id === 'linkedin-ownership');
  const sectionCheck = defaultChecks.find((c) => c.id === 'student-section');
  const repoCheck = defaultChecks.find((c) => c.id === 'repo-name');

  assert.equal(linkedinCheck?.status, 'action');
  assert.equal(sectionCheck?.status, 'action');
  assert.equal(repoCheck?.status, 'pass');

  const wrongRepoChecks = evaluateCapstoneAudit(
    {
      ...DEFAULT_STUDENT_PROFILE,
      repoName: 'developer-profile',
      section: 'Section B',
      linkedinUrl: 'https://www.linkedin.com/in/bablu-kumar/',
    },
    DEFAULT_LINUX_PROFILE,
    DEFAULT_API_STATE
  );

  assert.equal(wrongRepoChecks.find((c) => c.id === 'repo-name')?.status, 'action');
  assert.equal(wrongRepoChecks.find((c) => c.id === 'section')?.status, undefined);
  assert.equal(wrongRepoChecks.find((c) => c.id === 'student-section')?.status, 'pass');
  assert.equal(wrongRepoChecks.find((c) => c.id === 'linkedin-ownership')?.status, 'pass');
});

test('COMMIT_PLAN and generatePushScript meet minimum 8-commit requirement', () => {
  assert.ok(COMMIT_PLAN.length >= 8, 'Must include at least 8 Git commits');
  const script = generatePushScript(DEFAULT_STUDENT_PROFILE, {
    collectLiveLinuxData: true,
  });
  const commitMatches = script.match(/git commit -m "/g) ?? [];
  assert.equal(commitMatches.length, COMMIT_PLAN.length);
  assert.ok(script.includes('https://github.com/erby079/DeveloperPortfolio.git'));
});

test('API summary reflects live fetched GitHub and JSONPlaceholder values', () => {
  const populatedApi = {
    ...DEFAULT_API_STATE,
    githubHttpStatus: 200,
    postsHttpStatus: 200,
    postsCount: 100,
    githubSummary: {
      login: 'erby079',
      name: 'Bablu Kumar',
      public_repos: 4,
      followers: 2,
      following: 3,
      created_at: '2025-09-01T00:00:00Z',
      bio: 'DevOps student',
      html_url: 'https://github.com/erby079',
    },
  };
  const files = generateRepoFiles(
    DEFAULT_STUDENT_PROFILE,
    DEFAULT_LINUX_PROFILE,
    populatedApi
  );
  const summary = files.find((f) => f.path === 'API/api_summary.md')!;
  assert.ok(summary.content.includes('200 OK'));
  assert.ok(summary.content.includes('100'));
  assert.ok(summary.content.includes('"repos": 4'));
});

test('generateSelfContainedPushScript embeds all main repo files and 9 atomic commits', () => {
  const files = generateRepoFiles(
    DEFAULT_STUDENT_PROFILE,
    DEFAULT_LINUX_PROFILE,
    DEFAULT_API_STATE
  );
  const script = generateSelfContainedPushScript(DEFAULT_STUDENT_PROFILE, files, {
    collectLiveLinuxData: true,
  });
  const mainCount = files.filter((f) => f.belongsToMainRepo).length;
  const writeMatches = script.match(/base64 -d > "/g) ?? [];
  const commitMatches = script.match(/git commit -m "/g) ?? [];

  assert.equal(writeMatches.length, mainCount);
  assert.equal(commitMatches.length, COMMIT_PLAN.length);
  assert.ok(script.includes('chmod +x "ShellScripts/sysinfo.sh"'));
  assert.ok(script.includes('chmod +x "ShellScripts/backup.sh"'));
});

test('formatSectionLabel prevents duplicate Section prefixes in audit and README', () => {
  const checks = evaluateCapstoneAudit(
    { ...DEFAULT_STUDENT_PROFILE, section: 'Section B' },
    DEFAULT_LINUX_PROFILE,
    DEFAULT_API_STATE
  );
  const sectionCheck = checks.find((c) => c.id === 'student-section');
  assert.ok(sectionCheck?.detail.includes('Section B'));
  assert.ok(!sectionCheck?.detail.includes('Section Section B'));
});


