#!/usr/bin/env node
// Reads the "National Curriculum.txt" file in each video folder (across every subject
// folder under ~/Desktop/KeyStageLearning) and saves them as src/data/curriculum.json,
// keyed by the video's page name (slug).
//
//   npm run curriculum            (re-run whenever a curriculum file is added or changed)

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { videos } from '../src/data/catalogue.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE_DIR = path.join(os.homedir(), 'Desktop/KeyStageLearning');
const OUT = path.join(ROOT, 'src/data/curriculum.json');

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/\b20 questions\b/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

function videoRoots() {
  const roots = [];
  const legacy = path.join(BASE_DIR, 'Videos');
  if (fs.existsSync(legacy)) roots.push(legacy);
  if (fs.existsSync(BASE_DIR)) {
    for (const d of fs.readdirSync(BASE_DIR, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      const sub = path.join(BASE_DIR, d.name, 'Videos');
      if (fs.existsSync(sub)) roots.push(sub);
    }
  }
  return roots.sort();
}

function listFolders() {
  const seen = new Map();
  for (const root of videoRoots()) {
    for (const d of fs.readdirSync(root, { withFileTypes: true })) {
      if (d.isDirectory() && /^\d+\s*-/.test(d.name)) {
        seen.set(d.name, { name: d.name, dir: path.join(root, d.name) });
      }
    }
  }
  return [...seen.values()].sort((a, b) => parseInt(a.name) - parseInt(b.name));
}

function inferKs(label, fallbackStages) {
  if (/^KS3\b/i.test(label)) return 'KS3';
  if (/^KS2\b|^Year\s*[2-6]\b|Years\s*[3-6]/i.test(label)) return 'KS2';
  return fallbackStages[0] ?? 'KS2';
}

function cleanLead(raw) {
  const s = raw.trim().replace(/:+$/, '');
  return s ? s[0].toUpperCase() + s.slice(1) : 'Pupils should be taught to';
}

function parse(text) {
  const lines = text.replace(/\r/g, '').split('\n').map((l) => l.trim());
  const head = lines[0] ?? '';
  const subjMatch = head.match(/National Curriculum \(England\),\s*([A-Za-z]+)\s*[–-]/i);
  const subject = (subjMatch?.[1] ?? 'computing').toLowerCase();
  const stages = [...head.matchAll(/KS\d/g)].map((m) => m[0]);
  const pointsAt = lines.findIndex((l) => /^curriculum points covered/i.test(l));
  const summary = lines.slice(1, pointsAt < 0 ? undefined : pointsAt).filter(Boolean).join(' ');
  const points = [];
  for (const l of lines.slice(pointsAt + 1)) {
    const m = l.match(/^[•\-*]\s*([^:]+):\s*(.+?)\s*[“"](.+?)[”"]\s*$/);
    if (!m) continue;
    const label = m[1].trim();
    const ks = inferKs(label, stages);
    const lead = cleanLead(m[2]);
    const textVal = m[3].trim();
    points.push({ ks, label, lead, text: textVal });
  }
  return { subject, stages, summary, points };
}

const out = {};
const problems = [];
for (const { name: folder, dir } of listFolders()) {
  const file = fs.readdirSync(dir).find((f) => /national curriculum\.txt$/i.test(f));
  const m = folder.match(/^\d+\s*-\s*(.+?)\s*\((KS[^)]*)\)\s*$/);
  const video = m && videos.find((v) => v.kind !== 'short' && norm(v.fullTitle) === norm(m[1]));
  if (!video) continue;
  if (!file) { problems.push(`${folder}: no curriculum file`); continue; }
  const c = parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  if (!c.points.length) problems.push(`${folder}: no curriculum points found`);
  out[video.slug] = c;
}
fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
const statements = new Set(Object.values(out).flatMap((c) => c.points.map((p) => `${c.subject}|${p.ks}|${p.text}`)));
console.log(`Saved curriculum notes for ${Object.keys(out).length} videos (${statements.size} different curriculum statements).`);
for (const p of problems) console.log('⚠', p);
