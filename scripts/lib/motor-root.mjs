/**
 * motor-root.mjs — Localiza la raíz del motor CNG desde cualquier cwd
 */
import { existsSync, readFileSync } from 'fs';
import { join, dirname, resolve } from 'path';

const MOTOR_PKG = 'constructor-cng';

function isMotorRoot(dir) {
  const pkg = join(dir, 'package.json');
  if (!existsSync(pkg)) return false;
  try {
    return JSON.parse(readFileSync(pkg, 'utf-8')).name === MOTOR_PKG;
  } catch {
    return false;
  }
}

/** @returns {string} Ruta absoluta al motor (Main/) */
export function findMotorRoot(fromDir = process.cwd()) {
  if (process.env.CNG_ROOT) {
    const root = resolve(process.env.CNG_ROOT);
    if (isMotorRoot(root)) return root;
  }

  let dir = resolve(fromDir);
  while (dir !== dirname(dir)) {
    if (isMotorRoot(dir)) return dir;
    dir = dirname(dir);
  }

  // Productos externos: …/CNG-proyectos/<slug> → motor hermano …/Main
  const parts = resolve(fromDir).split('/');
  const idx = parts.lastIndexOf('CNG-proyectos');
  if (idx > 0) {
    const parent = parts.slice(0, idx).join('/') || '/';
    const sibling = join(parent, 'Main');
    if (isMotorRoot(sibling)) return sibling;
  }

  throw new Error(
    'Motor CNG no encontrado. Define CNG_ROOT en .env o ejecuta desde Main/',
  );
}

export function getScriptsDir(fromDir) {
  return join(findMotorRoot(fromDir), 'scripts');
}

export function getToolsDir(fromDir) {
  const motor = findMotorRoot(fromDir);
  if (process.env.CNG_TOOLS_DIR) return resolve(process.env.CNG_TOOLS_DIR);
  if (process.env.TOOLS_PATH) return resolve(process.env.TOOLS_PATH);
  return join(motor, 'tools');
}
