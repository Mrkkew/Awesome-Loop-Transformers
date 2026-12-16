#!/usr/bin/env node
/**
 * Writes data/star-history.json plus two SVGs (light and dark) from the repo's
 * stargazer list, so the README can show a chart that this repository owns.
 *
 * The stargazer endpoint only returns timestamps to authenticated callers, so
 * this needs a token with `public_repo` (the workflow supplies GITHUB_TOKEN).
 *
 *   GITHUB_TOKEN=... node scripts/star-history.mjs
 *   node scripts/star-history.mjs --stars=stars.json  # already-fetched stargazers
 *   node scripts/star-history.mjs --fixture           # synthetic data, for styling
 */
import { existsSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const REPO = 'Mrkkew/Awesome-Loop-Transformers';
const OUT_JSON = 'data/star-history.json';
const OUT_LIGHT = 'public/star-history.svg';
const OUT_DARK = 'public/star-history-dark.svg';
const fixture = process.argv.includes('--fixture');
const starsFile = process.argv.find((arg) => arg.startsWith('--stars='))?.slice(8);

const INK = '#11182B';
const CYAN = '#1F7A99';
const LIME = '#C8FF62';

const day = (iso) => iso.slice(0, 10);
const parse = (s) => new Date(`${s}T00:00:00Z`).getTime();
const fmt = (ms) => new Date(ms).toISOString().slice(0, 10);

/** All stargazers, oldest first, as [{ starred_at }] — paginated 100 at a time. */
async function fetchStargazers(token) {
  const stars = [];
  for (let page = 1; page <= 100; page += 1) {
    const url = `https://api.github.com/repos/${REPO}/stargazers?per_page=100&page=${page}`;
    const res = await fetch(url, {
      headers: {
        accept: 'application/vnd.github.v3.star+json',
        'user-agent': 'awesome-loop-transformers-star-history',
        ...(token ? { authorization: `Bearer ${token}` } : {}),
      },
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) {
      throw new Error(`${res.status} ${res.statusText} for ${url}${res.status === 401 ? ' — stargazer timestamps need a token' : ''}`);
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    stars.push(...batch.map((item) => item.starred_at ?? item));
    if (batch.length < 100) break;
  }
  return stars.filter(Boolean).sort();
}

async function repoMeta(token) {
  const res = await fetch(`https://api.github.com/repos/${REPO}`, {
    headers: { accept: 'application/vnd.github.v3+json', 'user-agent': 'awesome-loop-transformers-star-history', ...(token ? { authorization: `Bearer ${token}` } : {}) },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for repo metadata`);
  const { stargazers_count: total, created_at: created } = await res.json();
  return { total, created: day(created) };
}

/** One point per day that gained a star, starting from zero on the creation day. */
function toSeries(stars, created) {
  const counts = new Map();
  for (const iso of stars) {
    const d = day(iso);
    counts.set(d, (counts.get(d) ?? 0) + 1);
  }
  const points = [[created, 0]];
  let running = 0;
  for (const d of [...counts.keys()].sort()) {
    running += counts.get(d);
    points.push([d, running]);
  }
  const last = points.at(-1);
  if (last[1] !== stars.length) points.push([fmt(Date.now()), stars.length]);
  // a day that appears twice draws a vertical hook; keep the later value
  return points.filter(([d], i) => i === 0 || d !== points[i - 1][0]);
}

/** Axis step that keeps the labels whole numbers and at most five rows. */
function niceStep(max) {
  for (let magnitude = 1; magnitude <= 10 ** 6; magnitude *= 10) {
    for (const multiplier of [1, 2, 2.5, 5]) {
      const step = multiplier * magnitude;
      if (Number.isInteger(step) && max / step <= 5) return step;
    }
  }
  return 10 ** 6;
}

const DAY_MS = 86_400_000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dateLabel(ms, withYear) {
  const date = new Date(ms);
  const label = `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
  return withYear ? `${label}, ${date.getUTCFullYear()}` : label;
}

// Keep actual counts at both endpoints, on Sundays and on the first of each
// month. Anchor both ends of long quiet periods so the curve stays flat.
function snapshots(points) {
  const samples = [];
  for (let i = 0; i < points.length; i += 1) {
    const [iso, count] = points[i];
    const start = parse(iso);
    const next = i + 1 < points.length ? parse(points[i + 1][0]) : start + DAY_MS;
    const quiet = i === 0 || next - start >= 7 * DAY_MS;
    for (let ms = start; ms < next; ms += DAY_MS) {
      const date = new Date(ms);
      const boundary = ms === start || ms === next - DAY_MS;
      const checkpoint = date.getUTCDay() === 0 || date.getUTCDate() === 1;
      if (checkpoint || (quiet && boundary) || i === points.length - 1) {
        samples.push([ms, count]);
      }
    }
  }
  return samples;
}

/** Monotone cubic: smooth, and it cannot overshoot the values it passes through. */
function smoothPath(pts) {
  const n = pts.length;
  if (n < 3) return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const dx = [];
  const slope = [];
  for (let i = 0; i < n - 1; i += 1) {
    dx.push(pts[i + 1][0] - pts[i][0]);
    slope.push((pts[i + 1][1] - pts[i][1]) / (dx[i] || 1));
  }
  const m = new Array(n);
  m[0] = slope[0];
  m[n - 1] = slope[n - 2];
  for (let i = 1; i < n - 1; i += 1) m[i] = (slope[i - 1] + slope[i]) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    if (slope[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / slope[i];
    const b = m[i + 1] / slope[i];
    const h = Math.hypot(a, b);
    if (h > 3) {
      const t = 3 / h;
      m[i] = t * a * slope[i];
      m[i + 1] = t * b * slope[i];
    }
  }
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n - 1; i += 1) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const h = dx[i] / 3;
    d += ` C${(x0 + h).toFixed(1)},${(y0 + m[i] * h).toFixed(1)} ${(x1 - h).toFixed(1)},${(y1 - m[i + 1] * h).toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  return d;
}

function renderSvg(points, meta, theme) {
  const dark = theme === 'dark';
  const bg = dark ? '#0D1117' : '#FFFFFF';
  const text = dark ? '#E6EDF3' : INK;
  const muted = dark ? '#A5B2C1' : '#566579';
  const grid = dark ? '#26303A' : '#E3EAF0';
  const base = dark ? '#394654' : '#C9D4DE';
  const accent = dark ? LIME : CYAN;

  const W = 832;
  const H = 318;
  const series = snapshots(points);
  const [start] = series[0];
  const [end, total] = series.at(-1);
  const totalLabel = `${total} ${total === 1 ? 'star' : 'stars'}`;
  const digits = String(total).length;
  const left = 26 + digits * 15;
  const right = W - 38;
  const top = 54;
  const bottom = H - 51;
  const x = (ms) => left + (ms - start) / (end - start || 1) * (right - left);
  const y = (value) => bottom - value / (total || 1) * (bottom - top);
  const curve = smoothPath(series.map(([ms, value]) => [x(ms), y(value)]));
  const acrossYears = new Date(start).getUTCFullYear() !== new Date(end).getUTCFullYear();
  const step = niceStep(Math.max(total, 1));
  const rows = [];
  for (let value = 0; value <= total; value += step) {
    rows.push(`<g transform="translate(0 ${y(value).toFixed(1)})"${value / step % 2 ? ' class="minor"' : ''}>
    <path d="M${left} 0 H${right}" stroke="${value ? grid : base}"${value ? ' stroke-dasharray="3 5"' : ''}/>
    <text x="${left - 13}" dy=".34em" text-anchor="end">${value}</text>
  </g>`);
  }

  // Reserve space for both endpoint dates. Narrow views have larger type
  // in SVG units, so they need more space between month labels.
  const marks = [];
  let nextLabel = left + 140;
  let nextCompactLabel = left + 248;
  for (const [ms, count] of series) {
    const date = new Date(ms);
    const cx = x(ms);
    if (date.getUTCDate() !== 1 || cx < nextLabel || right - cx < (acrossYears ? 148 : 100)) continue;
    const label = end - start > 365 * DAY_MS
      ? `${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}` : dateLabel(ms, false);
    const showOnMobile = cx >= nextCompactLabel && right - cx >= 244;
    nextLabel = cx + 112;
    if (showOnMobile) nextCompactLabel = cx + 166;
    const cy = y(count).toFixed(1);
    marks.push(`<g transform="translate(${cx.toFixed(1)} 0)" text-anchor="middle"${showOnMobile ? '' : ' class="minor"'}>
    <path d="M0 ${cy} V${bottom}" stroke="${base}" stroke-dasharray="3 5"/>
    <circle cy="${cy}" r="4.5" stroke="${accent}" stroke-width="2.5" fill="${bg}"/>
    <text x="-6" y="${cy}" dy="-1em" fill="${text}" font-size="16" font-weight="600">${count}</text>
    <text y="${bottom + 32}">${label}</text>
  </g>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif" font-size="15" fill="${muted}">
  <title id="title">${meta.title} · ${totalLabel} on ${dateLabel(end, true)}</title>
  <desc id="desc">Current stars accumulated since ${dateLabel(start, true)}. The curve connects weekly counts and marks totals on the first of selected months.</desc>
  <style>
    @media (max-width: 600px) {
      .minor { display: none }
      text { font-size: 21px }
      .total { font-size: 27px }
      .trend { stroke-width: 3.8 }
    }
    @media (max-width: 460px) {
      text { font-size: 28px }
      .total { font-size: 33px }
      .trend { stroke-width: 4.5 }
    }
  </style>
  <defs>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="${accent}" stop-opacity="0.17"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="${bg}"/>
  ${rows.join('\n  ')}
  <path d="${curve} L${x(end)} ${bottom} H${left} Z" fill="url(#area)"/>
  <path class="trend" d="${curve}" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
  ${marks.join('\n  ')}
  <circle cx="${x(end)}" cy="${y(total)}" r="11" fill="${accent}" opacity="0.14"/>
  <circle cx="${x(end)}" cy="${y(total)}" r="6" fill="${accent}" stroke="${bg}" stroke-width="2"/>
  <text class="total" x="${right + 5}" y="${top - 18}" text-anchor="end" font-size="21" font-weight="700" fill="${accent}">${totalLabel}</text>
  <text x="${left}" y="${bottom + 32}">${dateLabel(start, true)}</text>
  <text x="${right}" y="${bottom + 32}" text-anchor="end">${dateLabel(end, acrossYears)}</text>
</svg>
`;
}

const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN ?? '';

let points;
let meta;

if (fixture) {
  // A fixed, obviously synthetic curve so the styling can be reviewed offline.
  meta = { title: 'Awesome Loop Transformers', total: 25, created: '2026-09-04', lastStar: '2026-11-24' };
  points = [['2026-09-04', 0], ['2026-09-18', 3], ['2026-10-02', 7], ['2026-10-19', 9], ['2026-11-05', 14], ['2026-11-16', 19], ['2026-11-24', 25]];
} else {
  // --stars exists because api.github.com is not reachable from every network
  // (this laptop has to talk to it through a gateway); the workflow does not
  // need it, it can call the API directly.
  const stars = starsFile
    ? JSON.parse(readFileSync(starsFile, 'utf8')).map((item) => item?.starred_at ?? item).filter(Boolean).sort()
    : await fetchStargazers(token);
  const onDisk = existsSync(OUT_JSON) ? JSON.parse(readFileSync(OUT_JSON, 'utf8')) : null;
  const { total, created } = starsFile
    ? { total: stars.length, created: onDisk?.points?.[0]?.[0] ?? day(stars[0]) }
    : await repoMeta(token);
  points = toSeries(stars, created);
  meta = {
    title: 'Awesome Loop Transformers',
    total: Math.max(total, points.at(-1)[1]),
    created,
    lastStar: day(stars.at(-1) ?? created),
  };
}

// A run that finds no new star must leave the tree alone: otherwise the daily
// workflow would commit a new timestamp every day.
const previous = existsSync(OUT_JSON) ? JSON.parse(readFileSync(OUT_JSON, 'utf8')) : null;
const drawn = existsSync(OUT_LIGHT) && existsSync(OUT_DARK);
if (previous && drawn && previous.total === meta.total && JSON.stringify(previous.points) === JSON.stringify(points)) {
  console.log(`${meta.total} stars, nothing new since ${day(previous.updated ?? '')}`);
  process.exit(0);
}

mkdirSync('data', { recursive: true });
mkdirSync('public', { recursive: true });
writeFileSync(OUT_JSON, `${JSON.stringify({ repo: REPO, updated: new Date().toISOString().slice(0, 19) + 'Z', total: meta.total, points }, null, 2)}\n`);
writeFileSync(OUT_LIGHT, renderSvg(points, meta, 'light'));
writeFileSync(OUT_DARK, renderSvg(points, meta, 'dark'));
console.log(`${meta.total} stars over ${points.length} points → ${OUT_JSON}, ${OUT_LIGHT}, ${OUT_DARK}`);
