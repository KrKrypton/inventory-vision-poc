#!/usr/bin/env node
/**
 * postbuild.js — Copia CSS de ui-library (o src/styles) a dist/styles/
 */
import { cpSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const PROJECT_ROOT = process.cwd();
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const UI_STYLES = join(SCRIPT_DIR, '../../../../ui-library/styles');
const SRC_STYLES = existsSync(UI_STYLES) ? UI_STYLES : join(PROJECT_ROOT, 'src', 'styles');
const DIST_STYLES = join(PROJECT_ROOT, 'dist', 'styles');

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

console.log('\nPost-build: CSS → dist/styles/');
console.log('  origen:', SRC_STYLES);
ensureDir(DIST_STYLES);

const files = ['core-design.css', 'styles.css', 'tokens.css', 'viewfinder.css'];
let copied = 0;
for (const file of files) {
  const src = join(SRC_STYLES, file);
  const dest = join(DIST_STYLES, file);
  if (existsSync(src)) {
    cpSync(src, dest, { force: true });
    console.log(`  ok ${file}`);
    copied++;
  } else {
    console.log(`  skip ${file}`);
  }
}

if (copied === 0) process.exit(1);
import { spawnSync } from 'node:child_process';
spawnSync(process.execPath, [fileURLToPath(new URL('./finish-seo.mjs', import.meta.url))], { stdio: 'inherit' });
