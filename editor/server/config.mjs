// Fixed project configuration for the slide editor backend.
// Everything is read once from the environment; request parameters never change these.
import { existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import os from 'node:os'

export const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..')

function envInt(name, fallback) {
  const v = process.env[name]
  if (v === undefined || v === '') return fallback
  const n = Number.parseInt(v, 10)
  if (!Number.isFinite(n)) throw new Error(`${name} must be an integer, got "${v}"`)
  return n
}

export function loadConfig(overrides = {}) {
  const cfg = {
    repoRoot,
    host: process.env.EDITOR_HOST ?? '0.0.0.0',
    port: envInt('EDITOR_PORT', 3040),
    // Optional shared secret. Required whenever the editor is reachable beyond a trusted LAN.
    token: process.env.EDITOR_TOKEN || '',
    // Extra Host header values accepted (comma separated), e.g. a Tailscale name.
    allowedHosts: (process.env.EDITOR_ALLOWED_HOSTS ?? 'marc-tower.local,marc-tower.tail3f5ed7.ts.net')
      .split(',').map(s => s.trim().toLowerCase()).filter(Boolean),
    // Data directory for editor metadata, annotations, renders, jobs and snapshots (gitignored).
    dataDir: resolve(repoRoot, process.env.EDITOR_DATA_DIR ?? '.slide-editor'),
    // Slidev used for rendering backgrounds. If SLIDEV_URL is set, that (already running) server is used;
    // otherwise the backend starts its own dev server bound to 127.0.0.1:SLIDEV_RENDER_PORT.
    slidevUrl: process.env.SLIDEV_URL || '',
    slidevRenderPort: envInt('SLIDEV_RENDER_PORT', 3031),
    slidevTemplatePort: envInt('SLIDEV_TEMPLATE_PORT', 3032),
    // Link shown in the UI for opening the live presentation (your normal `npm run dev` server).
    slidevPublicUrl: process.env.SLIDEV_PUBLIC_URL || '',
    chromiumPath: process.env.CHROMIUM_PATH || (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined),
    renderWidth: envInt('RENDER_WIDTH', 1600),
    thumbWidth: envInt('THUMB_WIDTH', 320),
    renderMaxWaitMs: envInt('RENDER_MAX_WAIT_MS', 1500),
    renderTimeoutMs: envInt('RENDER_TIMEOUT_MS', 30000),
    // Claude Code CLI (headless mode). Uses the existing `claude` login on this machine.
    claudeBin: process.env.CLAUDE_BIN || 'claude',
    claudeModel: process.env.CLAUDE_MODEL || '',
    claudeBare: process.env.CLAUDE_BARE === '1',
    claudeTimeoutMs: envInt('CLAUDE_TIMEOUT_MS', 30 * 60 * 1000),
    hostname: os.hostname(),
    ...overrides,
  }
  return cfg
}

// Files Claude may change and that undo snapshots cover. Paths are repo-relative.
export function deckScope(slug) {
  return {
    dirs: [`talks/${slug}`, 'layouts', 'components', 'public', 'assets', 'setup', 'styles'],
    files: ['style.css', 'vite.config.js', 'uno.config.ts', 'uno.config.js'],
  }
}

// Files whose change can alter the rendering of every slide.
export function sharedRenderInputs(slug) {
  return {
    dirs: ['layouts', 'components', 'setup', 'styles', `talks/${slug}/components`, `talks/${slug}/layouts`, `talks/${slug}/setup`, `talks/${slug}/styles`],
    files: ['style.css', `talks/${slug}/style.css`, 'vite.config.js', 'uno.config.ts', 'uno.config.js', `talks/${slug}/uno.config.ts`, `talks/${slug}/vite.config.ts`],
  }
}
