#!/usr/bin/env node
/**
 * motor-run.mjs — Ejecuta scripts del motor desde productos (symlink o CNG-proyectos/)
 *
 * Uso en package.json del producto:
 *   node scripts/motor-run.mjs validate-project .
 *   node scripts/motor-run.mjs run-tool image-optimizer .
 *   node scripts/motor-run.mjs run-tool sitemap-gen . https://dominio.com
 */
import { spawnSync } from 'child_process';
import { existsSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { findMotorRoot } from './lib/motor-root.mjs';

const ALLOWED = new Set([
  'validate-project.js', 'run-tool.js', 'workflow.mjs', 'id-profile.mjs',
  'contact-bridge.mjs', 'brief-bridge.mjs', 'impeccable.mjs', 'legacy-convert.mjs',
]);

const ALIASES = {
  workflow: 'workflow.mjs',
  impeccable: 'impeccable.mjs',
  'legacy-convert': 'legacy-convert.mjs',
  'validate-project': 'validate-project.js',
  'run-tool': 'run-tool.js',
  'id-profile': 'id-profile.mjs',
  'contact-bridge': 'contact-bridge.mjs',
  'brief-bridge': 'brief-bridge.mjs',
};

function resolveScript(target) {
  if (target.endsWith('.js') || target.endsWith('.mjs')) return target;
  const mapped = ALIASES[target] || `${target}.js`;
  if (mapped.endsWith('.mjs')) return mapped;
  return mapped;
}

function fail(msg) {
  console.error(`[motor-run] ${msg}`);
  process.exit(1);
}

function main() {
  const [target, ...rest] = process.argv.slice(2);
  if (!target) {
    fail('Uso: motor-run.mjs <validate-project|run-tool|workflow> [args…]');
  }

  const scriptFile = resolveScript(target);

  if (!ALLOWED.has(scriptFile)) {
    fail(`Script no permitido: ${scriptFile}`);
  }

  let motor;
  try {
    motor = findMotorRoot(process.cwd());
  } catch (e) {
    fail(e.message);
  }

  let scriptPath = join(motor, 'scripts', scriptFile);
  if (!existsSync(scriptPath) && scriptFile.endsWith('.js')) {
    const mjs = scriptFile.replace(/\.js$/, '.mjs');
    if (ALLOWED.has(mjs)) scriptPath = join(motor, 'scripts', mjs);
  }
  if (!existsSync(scriptPath)) {
    fail(`No existe: ${scriptPath}`);
  }

  const r = spawnSync(process.execPath, [scriptPath, ...rest], {
    stdio: 'inherit',
    cwd: process.cwd(),
    env: { ...process.env, CNG_ROOT: motor },
  });
  process.exit(r.status ?? 1);
}

const __self = fileURLToPath(import.meta.url);
if (process.argv[1] && resolve(process.argv[1]) === __self) {
  main();
}

export { main };
