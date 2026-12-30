import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const outDir = resolve(root, 'dist');

const apps = [
  { name: 'oddissey-intro', target: outDir },
  { name: 'salon', target: resolve(outDir, 'salon') },
  { name: 'gold', target: resolve(outDir, 'gold') },
  { name: 'tech', target: resolve(outDir, 'tech') },
  { name: 'admin', target: resolve(outDir, 'admin') },
];

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const app of apps) {
  const appDir = resolve(root, app.name);
  console.log(`\n=== Building ${app.name} ===`);
  if (!existsSync(resolve(appDir, 'node_modules', '.bin'))) {
    execSync('npm install', { cwd: appDir, stdio: 'inherit' });
  }
  execSync('npm run build', { cwd: appDir, stdio: 'inherit' });
  mkdirSync(app.target, { recursive: true });
  cpSync(resolve(appDir, 'dist'), app.target, { recursive: true });
}

console.log('\nUnified ODDISSEY dist/ assembled successfully.');
