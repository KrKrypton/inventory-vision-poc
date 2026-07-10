#!/usr/bin/env node
/**
 * pwa-manifest.js — Generador de manifest.json para PWA
 * Se ejecuta después del build para crear el manifest.json
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const PROJECT_ROOT = process.cwd();
const DIST_DIR = join(PROJECT_ROOT, 'dist');

const manifest = {
  name: "Mi Empresa Web",
  short_name: "Mi Empresa",
  description: "Sitio web de Mi Empresa",
  start_url: "/",
  display: "standalone",
  background_color: "#ffffff",
  theme_color: "#0071e3",
  orientation: "portrait",
  icons: [
    {
      src: "/assets/img/icon-192.png",
      sizes: "192x192",
      type: "image/png"
    },
    {
      src: "/assets/img/icon-512.png",
      sizes: "512x512",
      type: "image/png"
    },
    {
      src: "/assets/img/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable"
    }
  ]
};

function ensureDir(dir) {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

function main() {
  console.log('\n📱 PWA: Generando manifest.json\n');
  
  ensureDir(DIST_DIR);
  
  const manifestPath = join(DIST_DIR, 'manifest.json');
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  
  console.log('  ✅ manifest.json → dist/manifest.json');
  console.log('\n✅ PWA manifest generado\n');
}

main();