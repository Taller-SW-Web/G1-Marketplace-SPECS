import assert from 'node:assert/strict';
import test from 'node:test';
import { evaluateMainReviews } from './main-review-policy.mjs';

const [author, first, second, third, maintainer] =
  ['author', 'first', 'second', 'third', 'maintainer'].map((login, index) => ({
    login, id: index + 1, type: 'User',
  }));
const pull = { user: author, head: { sha: 'current' }, requested_reviewers: [], requested_teams: [] };
const timeline = [first, second, third].map(requested_reviewer => ({
  event: 'review_requested', requested_reviewer,
}));
const permissions = new Map([['first', 'write'], ['second', 'write'], ['third', 'write'],
  ['author', 'admin'], ['maintainer', 'maintain']]);

function review(user, state = 'APPROVED', commit_id = 'current') {
  return { user, state, commit_id };
}

function evaluate(reviews, overrides = {}) {
  return evaluateMainReviews({ pull, timeline, reviews, permissions, ...overrides });
}

test('main requires every assigned reviewer, including reviewers no longer pending', () => {
  assert.equal(evaluate([review(first), review(second)]).passed, false);
  assert.equal(evaluate([review(first), review(second), review(third)]).passed, true);
});

test('a comment, outdated approval, dismissal or change request cannot approve', () => {
  const base = [review(first), review(second)];
  assert.equal(evaluate([...base, review(third, 'APPROVED', 'old')]).passed, false);
  assert.equal(evaluate([...base, review(third), review(third, 'DISMISSED')]).passed, false);
  assert.equal(evaluate([...base, review(third), review(third, 'CHANGES_REQUESTED')]).passed, false);
  assert.equal(evaluate([...base, review(third), review(third, 'COMMENTED')]).passed, true);
});

test('only a maintainer other than the author can withdraw an assignment', () => {
  const removal = { event: 'review_request_removed', requested_reviewer: third };
  const reviews = [review(first), review(second)];
  assert.equal(evaluate(reviews, { timeline: [...timeline, { ...removal, actor: author }] }).passed, false);
  assert.equal(evaluate(reviews, { timeline: [...timeline, { ...removal, actor: maintainer }] }).passed, true);
});

test('empty assignments, drafts and unresolved team requests block approval', () => {
  const reviews = [review(first), review(second), review(third)];
  assert.equal(evaluate(reviews, { timeline: [] }).passed, false);
  assert.equal(evaluate(reviews, { pull: { ...pull, draft: true } }).passed, false);
  assert.equal(evaluate(reviews, { pull: { ...pull, requested_teams: [{ id: 1 }] } }).passed, false);
});
