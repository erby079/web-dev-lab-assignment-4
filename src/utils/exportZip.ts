import JSZip from 'jszip';
import type { RepoFile, StudentProfile } from '../types/portfolio';

export function triggerFileDownload(
  filename: string,
  content: string,
  mimeType = 'text/plain;charset=utf-8'
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function downloadRepositoryZip(
  profile: StudentProfile,
  files: RepoFile[],
  pushScript: string
): Promise<string> {
  const zip = new JSZip();
  const repoName = profile.repoName.trim() || 'DeveloperPortfolio';
  const rootFolder = zip.folder(repoName);

  if (!rootFolder) {
    throw new Error('Could not create ZIP root folder.');
  }

  for (const file of files) {
    if (file.belongsToMainRepo) {
      rootFolder.file(file.path, file.content, {
        unixPermissions: file.executable ? '755' : '644',
      });
    } else {
      // Place special GitHub Profile README beside the main repo folder for convenience
      zip.file(`GitHub_Profile_Repo/${file.path}`, file.content);
    }
  }

  rootFolder.file('setup_and_push.sh', pushScript, {
    unixPermissions: '755',
  });

  const blob = await zip.generateAsync({
    type: 'blob',
    platform: 'UNIX',
  });

  const filename = `${repoName}.zip`;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);

  return filename;
}
