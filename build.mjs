// Empacota tudo em um único arquivo HTML (dist/teatro-dos-mortos.html) e na pasta www/ (Capacitor/PWA).
import { build } from 'esbuild';
import fs from 'node:fs';

const result = await build({
  entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: ['chrome90'],
  write: false, legalComments: 'none', logLevel: 'warning',
});
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const tpl = fs.readFileSync('src/template.html', 'utf8');
fs.mkdirSync('dist', { recursive: true });
const single = tpl.replace('<!--BUNDLE-->', () => `<script>${js}</script>`);
fs.writeFileSync('dist/teatro-dos-mortos.html', single);

// versão PWA / Capacitor
fs.mkdirSync('www', { recursive: true });
fs.writeFileSync('www/app.js', js);
fs.writeFileSync('www/index.html', tpl.replace('<!--BUNDLE-->', '<script src="app.js"></script>').replace('</title>', '</title>\n<link rel="manifest" href="manifest.webmanifest">'));
fs.writeFileSync('www/manifest.webmanifest', JSON.stringify({
  name: 'Teatro dos Mortos', short_name: 'Teatro Mortos', start_url: './index.html', display: 'fullscreen', orientation: 'landscape',
  background_color: '#000000', theme_color: '#050507', icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
}, null, 2));
fs.writeFileSync('www/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#0a0507"/><path d="M96 380h320v-40H96z" fill="#5a0a12"/><path d="M120 340V200q136-96 272 0v140z" fill="#2a0409"/><path d="M256 130c-70 0-120 40-136 86h272c-16-46-66-86-136-86z" fill="#b3121c"/><circle cx="210" cy="270" r="14" fill="#ffd35a"/><circle cx="302" cy="270" r="14" fill="#ffd35a"/><path d="M200 320h112" stroke="#e9e0c8" stroke-width="10" stroke-dasharray="14 8"/></svg>`);
fs.writeFileSync('www/sw.js', `const C='tdm-v1';self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./app.js','./manifest.webmanifest','./icon.svg'])));self.skipWaiting()});self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});`);
const kb = (fs.statSync('dist/teatro-dos-mortos.html').size / 1024).toFixed(0);
console.log(`ok: dist/teatro-dos-mortos.html (${kb} KB), www/`);
