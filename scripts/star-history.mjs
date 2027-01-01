#!/usr/bin/env node
/**
 * Update the saved trend and both README charts from the repository's star
 * count. Use stargazer timestamps to place new stars on their actual dates.
 * The existing daily workflow supplies GITHUB_TOKEN.
 *
 *   GITHUB_TOKEN=... node scripts/star-history.mjs
 *   node scripts/star-history.mjs --redraw            # render the saved history offline
 *   node scripts/star-history.mjs --stars=stars.json  # already-fetched stargazers
 *   node scripts/star-history.mjs --fixture           # synthetic data, for styling
 */
import { existsSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const REPO = 'Mrkkew/Awesome-Loop-Transformers';
const OUT_JSON = 'data/star-history.json';
const OUT_LIGHT = 'public/star-history.svg';
const OUT_DARK = 'public/star-history-dark.svg';
const fixture = process.argv.includes('--fixture');
const redraw = process.argv.includes('--redraw');
const starsFile = process.argv.find((arg) => arg.startsWith('--stars='))?.slice(8);

const CYAN = '#1F7A99';
const LIME = '#C8FF62';

const day = (iso) => iso.slice(0, 10);
const parse = (s) => new Date(`${s}T00:00:00Z`).getTime();
const fmt = (ms) => new Date(ms).toISOString().slice(0, 10);

/** Stargazer timestamps, oldest first, paginated 100 at a time. */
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
    stars.push(...batch.map((item) => item.starred_at));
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
  if (!Number.isSafeInteger(total) || total < 0) throw new Error('Invalid GitHub star count');
  return { total, created: day(created) };
}

// GitHub lists only current stargazers. Recounting them from scratch would
// erase earlier observations whenever somebody removed a star.
function toSeries(stars, created, total, previous) {
  const points = new Map(previous?.points ?? [[created, 0]]);
  const recent = previous ? stars.filter((iso) => Date.parse(iso) > Date.parse(previous.updated)) : stars;
  let count = previous?.points.at(-1)?.[1] ?? 0;
  if (count + recent.length === total) {
    for (const iso of recent) points.set(day(iso), ++count);
  } else if (count !== total) {
    // The timestamps cannot date a net change exactly. Record the observed total.
    points.set(fmt(Date.now()), total);
  }
  return [...points];
}

const DAY_MS = 86_400_000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dateLabel(ms) {
  const date = new Date(ms);
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

// Keep every change and the month boundaries used for the time axis.
// Anchor both ends of long quiet periods so the curve stays flat.
function snapshots(points) {
  const samples = [];
  for (let i = 0; i < points.length; i += 1) {
    const [iso, count] = points[i];
    const start = parse(iso);
    const next = i + 1 < points.length ? parse(points[i + 1][0]) : start + DAY_MS;
    const quiet = i === 0 || next - start >= 7 * DAY_MS;
    for (let ms = start; ms < next; ms += DAY_MS) {
      const date = new Date(ms);
      if (ms === start || date.getUTCDate() === 1 || (quiet && ms === next - DAY_MS)) {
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
  for (let i = 1; i < n - 1; i += 1) {
    // A local peak or dip needs a horizontal tangent to avoid overshooting.
    m[i] = slope[i - 1] * slope[i] <= 0 ? 0 : (slope[i - 1] + slope[i]) / 2;
  }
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

function renderSvg(points, theme) {
  const dark = theme === 'dark';
  const bg = dark ? '#0D1117' : '#FFFFFF';
  const muted = dark ? '#A5B2C1' : '#566579';
  const axis = dark ? '#7D8C9E' : '#8291A2';
  const grid = dark ? '#29333D' : '#E1E7ED';
  const ink = dark ? '#E6EDF3' : '#1F2937';
  const accent = dark ? LIME : CYAN;

  const W = 832;
  const H = 318;
  const series = snapshots(points);
  const [start] = series[0];
  const [end, total] = series.at(-1);
  const peak = Math.max(1, ...series.map(([, count]) => count));
  const totalLabel = `${total} ${total === 1 ? 'star' : 'stars'}`;
  const left = 36;
  // Allow for half the width of the centered total at the largest text size.
  const labelInset = Math.max(left, 10 + String(total).length * 11);
  const right = W - labelInset;
  const top = 54;
  const bottom = H - 51;
  const x = (ms) => start === end ? right : left + (ms - start) / (end - start) * (right - left);
  const y = (value) => bottom - value / peak * (bottom - top);
  const endY = y(total);
  const coordinates = series.map(([ms, value]) => [x(ms), y(value)]);
  const curve = smoothPath(coordinates);
  // Clear both ends of any segment under the label, even after a drop.
  const tail = coordinates.findIndex(([cx]) => cx >= right - labelInset);
  const labelY = Math.min(...coordinates.slice(Math.max(0, tail - 1)).map(([, cy]) => cy)) - 19;
  // Unnumbered ticks keep the latest star count as the only visible number.
  const ticks = [];
  const guides = [];
  for (let i = 1; i <= 4; i += 1) {
    const cy = (bottom - (bottom - top) * i / 4).toFixed(1);
    ticks.push(`M${left} ${cy} h-6`);
    guides.push(`M${left} ${cy} H${right}`);
  }

  const labels = [];
  let nextLabel = left;
  for (const [ms] of series) {
    const date = new Date(ms);
    if (ms !== start && date.getUTCDate() !== 1) continue;
    const cx = x(ms);
    if (cx < nextLabel) continue;
    ticks.push(`M${cx.toFixed(1)} ${bottom} v6`);
    labels.push(`<text x="${cx.toFixed(1)}" y="${bottom + 32}" text-anchor="middle">${MONTHS[date.getUTCMonth()]}</text>`);
    nextLabel = cx + 120;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="15" fill="${muted}">
  <title id="title">Awesome Loop Transformers · ${totalLabel} on ${dateLabel(end)}</title>
  <desc id="desc">GitHub star count from ${dateLabel(start)} to ${dateLabel(end)}.</desc>
  <style>
    @media (max-width: 600px) {
      text { font-size: 21px }
      .total { font-size: 25px }
      .axes { stroke-width: 2 }
      .trend { stroke-width: 3.8 }
    }
    @media (max-width: 460px) {
      text { font-size: 28px }
      .total { font-size: 32px }
      .axes { stroke-width: 2.6 }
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
  <path d="${guides.join(' ')}" fill="none" stroke="${grid}" stroke-dasharray="3 5"/>
  ${series.length > 1 ? `<path d="${curve} L${right} ${bottom} H${left} Z" fill="url(#area)"/>` : ''}
  <path class="axes" d="M${left} ${top} V${bottom} H${right} ${ticks.join(' ')}" fill="none" stroke="${axis}" stroke-width="1.5"/>
  <path class="trend" d="${curve}" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
  <text x="${left}" y="${top - 19}" font-weight="500">Stars</text>
  ${labels.join('\n  ')}
  <circle cx="${right}" cy="${endY}" r="11" fill="${accent}" opacity="0.14"/>
  <circle cx="${right}" cy="${endY}" r="6" fill="${accent}" stroke="${bg}" stroke-width="2"/>
  <text class="total" x="${right}" y="${labelY}" text-anchor="middle" font-size="19" font-weight="500" fill="${ink}">${total}</text>
</svg>
`;
}

const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN ?? '';
const previous = existsSync(OUT_JSON) ? JSON.parse(readFileSync(OUT_JSON, 'utf8')) : null;

let points;
if (redraw) {
  if (!previous) throw new Error(`Missing ${OUT_JSON}. Fetch the star history first.`);
  if (previous.total !== previous.points.at(-1)?.[1]) throw new Error('Saved star count and last point disagree. Refresh from GitHub.');
  points = previous.points;
} else if (fixture) {
  // A fixed, obviously synthetic curve so the styling can be reviewed offline.
  points = [['2026-09-04', 0], ['2026-09-18', 3], ['2026-10-02', 7], ['2026-10-19', 9], ['2026-11-05', 14], ['2026-11-16', 19], ['2026-11-24', 25]];
} else if (starsFile) {
  const stars = JSON.parse(readFileSync(starsFile, 'utf8')).map((item) => item?.starred_at ?? item).filter(Boolean).sort();
  const created = previous?.points[0]?.[0] ?? (stars.length ? day(stars[0]) : fmt(Date.now()));
  points = toSeries(stars, created, stars.length);
} else {
  const { total, created } = await repoMeta(token);
  const last = previous?.points.at(-1)?.[1] ?? 0;
  let stars = [];
  if (total > last) {
    try {
      stars = await fetchStargazers(token);
    } catch (error) {
      if (!previous) throw error;
      console.warn(`Using today's verified count without individual timestamps: ${error.message}`);
    }
  }
  points = toSeries(stars, created, total, previous);
}

// A redraw must repair stale SVGs without changing the observation timestamp.
const total = points.at(-1)[1];
if (previous?.total !== total || JSON.stringify(previous.points) !== JSON.stringify(points)) {
  mkdirSync('data', { recursive: true });
  const updated = new Date().toISOString().slice(0, 19) + 'Z';
  writeFileSync(OUT_JSON, `${JSON.stringify({ repo: REPO, updated, total, points }, null, 2)}\n`);
}

mkdirSync('public', { recursive: true });
for (const [file, theme] of [[OUT_LIGHT, 'light'], [OUT_DARK, 'dark']]) {
  const svg = renderSvg(points, theme);
  if (!existsSync(file) || readFileSync(file, 'utf8') !== svg) writeFileSync(file, svg);
}
console.log(`${total} stars over ${points.length} points → ${OUT_JSON}, ${OUT_LIGHT}, ${OUT_DARK}`);
