#!/usr/bin/env node
/** finish-seo.mjs — manifest PWA + sitemap tras build (validate-project) */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const cwd = process.cwd();
const pwa = join(cwd, 'scripts/pwa-manifest.js');
if (existsSync(pwa)) {
  spawnSync(process.execPath, [pwa], { cwd, stdio: 'inherit' });
}
const motor = join(cwd, 'scripts/motor-run.mjs');
if (existsSync(motor)) {
  spawnSync(process.execPath, [motor, 'run-tool', 'sitemap-gen', '.'], { cwd, stdio: 'inherit' });
}
