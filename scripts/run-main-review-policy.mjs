import { sign } from 'node:crypto';
import { setTimeout as pause } from 'node:timers/promises';
import { evaluateMainReviews } from './main-review-policy.mjs';

const repositories = ['Frontend', 'Backend', 'SPECS'].map(name =>
  `Taller-SW-Web/G1-Marketplace-${name}`);
const checkName = 'Review policy / main unanimity';
const apiRoot = 'https://api.github.com';

async function api(token, route, method = 'GET', body) {
  const response = await fetch(`${apiRoot}${route}`, {
    method,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`${method} ${route}: HTTP ${response.status}`);
  return response.json();
}

async function list(token, route, key) {
  const results = [];
  const separator = route.includes('?') ? '&' : '?';
  for (let page = 1; ; page += 1) {
    const payload = await api(token, `${route}${separator}per_page=100&page=${page}`);
    const batch = key ? payload[key] : payload;
    results.push(...batch);
    if (batch.length < 100) return results;
  }
}

async function appAccess() {
  const appId = process.env.REVIEW_APP_ID;
  const pem = process.env.REVIEW_APP_PRIVATE_KEY;
  if (!/^\d+$/.test(appId ?? '') || !pem) throw new Error('Set REVIEW_APP_ID and REVIEW_APP_PRIVATE_KEY');
  const now = Math.floor(Date.now() / 1000);
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const message = `${encode({ alg: 'RS256', typ: 'JWT' })}.${encode({ iat: now - 30, exp: now + 540, iss: appId })}`;
  const jwt = `${message}.${sign('RSA-SHA256', Buffer.from(message), pem).toString('base64url')}`;
  const installations = await list(jwt, '/app/installations');
  const organization = installations.find(item => item.account.login.toLowerCase() === 'taller-sw-web');
  if (!organization) throw new Error('Install the review App on Taller-SW-Web');
  const access = await api(jwt, `/app/installations/${organization.id}/access_tokens`, 'POST', {
    repositories: repositories.map(repo => repo.split('/')[1]),
  });
  return { token: access.token, appId: Number(appId) };
}

async function inspectPull(token, repo, pull) {
  const route = `/repos/${repo}`;
  const [timeline, reviews] = await Promise.all([
    list(token, `${route}/issues/${pull.number}/timeline`),
    list(token, `${route}/pulls/${pull.number}/reviews`),
  ]);
  const candidates = new Set(pull.requested_reviewers.map(user => user.login));
  for (const event of timeline) {
    if (event.event === 'review_requested' && event.requested_reviewer) {
      candidates.add(event.requested_reviewer.login);
    }
    if (event.event === 'review_request_removed' && event.actor) candidates.add(event.actor.login);
  }
  const permissions = new Map(await Promise.all([...candidates].map(async login => {
    const result = await api(token, `${route}/collaborators/${encodeURIComponent(login)}/permission`);
    return [login, result.role_name ?? result.permission];
  })));
  return evaluateMainReviews({ pull, timeline, reviews, permissions });
}

async function publish(access, repo, pull, evaluation) {
  const route = `/repos/${repo}`;
  const commit = pull.merge_commit_sha;
  if (!commit || pull.mergeable !== true) return;
  const current = await api(access.token, `${route}/pulls/${pull.number}`);
  if (current.state !== 'open' || current.base.ref !== 'main' || current.mergeable !== true ||
      current.merge_commit_sha !== commit || current.head.sha !== pull.head.sha ||
      current.updated_at !== pull.updated_at) return;

  const externalId = `${repo}#${pull.number}@${commit}`;
  const existing = (await list(access.token,
    `${route}/commits/${commit}/check-runs?check_name=${encodeURIComponent(checkName)}&app_id=${access.appId}`,
    'check_runs')).find(check => check.external_id === externalId);
  const output = {
    title: evaluation.passed ? 'Todas las revisiones vigentes están aprobadas' : 'Faltan revisiones válidas',
    summary: [
      `Aprobaron: ${evaluation.approved.join(', ') || 'ninguno'}`,
      `Pendientes: ${evaluation.pending.join(', ') || 'ninguno'}`,
      `Solicitaron cambios o perdieron permisos: ${evaluation.blocked.join(', ') || 'ninguno'}`,
      ...(evaluation.teams ? ['Asigna revisores individuales para resolver la solicitud al equipo.'] : []),
    ].join('\n\n'),
  };
  const conclusion = evaluation.passed ? 'success' : 'failure';
  if (existing?.conclusion === conclusion && existing.output.summary === output.summary &&
      Date.now() - Date.parse(existing.completed_at) < 6 * 24 * 3600 * 1000) return;
  const result = { name: checkName, external_id: externalId, status: 'completed', conclusion, output,
    completed_at: new Date().toISOString() };
  if (existing) await api(access.token, `${route}/check-runs/${existing.id}`, 'PATCH', result);
  else await api(access.token, `${route}/check-runs`, 'POST', { ...result, head_sha: commit });
}

const inspect = process.argv.includes('--inspect');
const access = inspect ? { token: process.env.GITHUB_TOKEN } : await appAccess();
if (!access.token) throw new Error('Set GITHUB_TOKEN for inspection');
let errors = 0;
for (const repo of repositories) {
  try {
    const pullRequests = await list(access.token, `/repos/${repo}/pulls?state=open&base=main`);
    console.log(`${repo}: ${pullRequests.length} PR(s) a main`);
    for (const { number } of pullRequests) {
      try {
        let pull = await api(access.token, `/repos/${repo}/pulls/${number}`);
        if (pull.mergeable === null) {
          await pause(1500);
          pull = await api(access.token, `/repos/${repo}/pulls/${number}`);
        }
        if (pull.state !== 'open' || pull.base.ref !== 'main') continue;
        const result = await inspectPull(access.token, repo, pull);
        console.log(`${repo}#${number}: ${JSON.stringify(result)}`);
        if (!inspect) await publish(access, repo, pull, result);
      } catch (error) {
        errors += 1;
        console.error(`${repo}#${number}: ${error.message}`);
      }
    }
  } catch (error) {
    errors += 1;
    console.error(`${repo}: ${error.message}`);
  }
}
if (errors) process.exitCode = 1;
