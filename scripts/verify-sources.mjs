import { papers } from '../lib/papers.ts';
import { assessSource } from './source-metadata.mjs';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const requestedIds = new Set(process.argv.slice(2));
const selectedPapers = requestedIds.size ? papers.filter((paper) => requestedIds.has(paper.id)) : papers;
if (requestedIds.size && selectedPapers.length !== requestedIds.size) {
  const known = new Set(selectedPapers.map((paper) => paper.id));
  throw new Error(`Unknown paper ID(s): ${[...requestedIds].filter((id) => !known.has(id)).join(', ')}`);
}

const results = [];
for (const [index, paper] of selectedPapers.entries()) {
  let response;
  try {
    response = await fetch(paper.paper, {
      headers: { 'user-agent': 'Awesome-Loop-Transformers/1.0 source-verifier' },
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    results.push({ id: paper.id, kind: 'unresolved', reasons: [`Request failed (${error.message})`] });
    console.log(`[${index + 1}/${selectedPapers.length}] unresolved: ${paper.id}`);
    continue;
  }

  let result;
  try {
    result = assessSource(paper, response.status, response.ok ? await response.text() : '');
  } catch (error) {
    result = { kind: 'unresolved', reasons: [`Response could not be read (${error.message})`] };
  }
  results.push({ id: paper.id, ...result });
  console.log(`[${index + 1}/${selectedPapers.length}] ${result.kind}: ${paper.id}${result.checks ? ` (${result.checks.join(', ')})` : ''}`);
  await sleep(1_000);
}

const count = (kind) => results.filter((result) => result.kind === kind).length;
console.log(`\nSource metadata: ${count('matched')} matched, ${count('mismatch')} mismatched, ${count('unresolved')} unresolved; ${selectedPapers.length} requested.`);
console.log('Checks cover titles, first-submission dates, and whether the code and project links still resolve. They do not verify authors, venue, summaries, or code ownership.');
for (const result of results.filter((item) => item.kind !== 'matched')) console.error(`${result.id}: ${result.reasons.join('; ')}`);

// A dead code link is a silent failure until the weekly link check emails about it, so
// check it here while the submission is still in hand. Unreachable hosts are not failures:
// some of them (huggingface.co, for one) are blocked on contributor networks but fine in CI.
const deadLinks = [];
let lastError = '';
const links = selectedPapers.flatMap((paper) =>
  [['code', paper.code], ['project', paper.project]]
    .filter(([, url]) => Boolean(url))
    .map(([kind, url]) => ({ id: paper.id, kind, url })),
);
const probe = async (url) => {
  const options = {
    redirect: 'follow',
    headers: { 'user-agent': 'Awesome-Loop-Transformers/1.0 source-verifier' },
    signal: AbortSignal.timeout(10_000),
  };
  for (const method of ['HEAD', 'HEAD', 'GET']) {
    try {
      const response = await fetch(url, { ...options, method });
      return { status: response.status };
    } catch (error) {
      lastError = error.message;
    }
  }
  return { error: lastError };
};

for (const { id, kind, url } of links) {
  const { status, error } = await probe(url);
  if (status === 404 || status === 410) {
    deadLinks.push(`${id}: ${kind} link returns HTTP ${status} (${url})`);
  } else if (status && status >= 400) {
    console.warn(`? ${id} ${kind} link answered HTTP ${status}, not treated as dead: ${url}`);
  } else if (error) {
    console.warn(`? reachability unknown for ${id} ${kind} link: ${url} (${error})`);
  }
}
if (links.length) {
  console.log(`Links: ${links.length} checked, ${deadLinks.length} dead.`);
  for (const problem of deadLinks) console.error(problem);
}

process.exitCode = count('mismatch') || deadLinks.length ? 1 : count('unresolved') ? 2 : 0;
