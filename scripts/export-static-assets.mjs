import { readdir, readFile, mkdir, stat } from 'node:fs/promises';
import { resolve, dirname, relative } from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export function assetDestination(url, output) {
  if (!/^\/__l5e\/assets-v1\/[a-z0-9-]+\/[a-zA-Z0-9._-]+$/.test(url)) {
    throw new Error(`Unsupported asset path: ${url}`);
  }
  return resolve(output, `.${url}`);
}

export async function exportAssets(output = 'dist/client') {
  const base = resolve(output);
  await stat(resolve(base, 'index.html')); // Never produce a misleading incomplete export.
  const files = (await readdir('src/assets')).filter(f => f.endsWith('.asset.json'));
  for (const file of files) {
    const pointer = resolve('src/assets', file);
    const asset = JSON.parse(await readFile(pointer, 'utf8'));
    const destination = assetDestination(asset.url, base);
    await mkdir(dirname(destination), { recursive: true });
    execFileSync('lovable-assets', ['get', '--file', pointer, '--output', destination, '--overwrite'], { stdio: 'inherit' });
    const bytes = (await stat(destination)).size;
    if (bytes !== asset.size) throw new Error(`Asset size mismatch: ${file}`);
    console.log(`Included ${relative(base, destination)} (${bytes} bytes)`);
  }
  console.log(`Static export includes ${files.length} local media files; no Lovable asset proxy is needed.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await exportAssets(process.argv[2]);
}
