export function evaluateMainReviews({ pull, timeline, reviews, permissions }) {
  const assigned = new Map();
  const teams = new Set();
  const author = pull.user.id;
  const canRemove = new Set(['admin', 'maintain']);
  const canReview = new Set(['admin', 'maintain', 'write']);

  for (const event of timeline) {
    if (event.event === 'review_requested') {
      const reviewer = event.requested_reviewer;
      if (reviewer?.type === 'User' && reviewer.id !== author) {
        assigned.set(reviewer.id, reviewer.login);
      }
      if (event.requested_team) teams.add(event.requested_team.id);
    }

    if (event.event === 'review_request_removed' &&
        event.actor?.id !== author && canRemove.has(permissions.get(event.actor?.login))) {
      if (event.requested_reviewer) assigned.delete(event.requested_reviewer.id);
      if (event.requested_team) teams.delete(event.requested_team.id);
    }
  }

  for (const reviewer of pull.requested_reviewers) {
    if (reviewer.type === 'User' && reviewer.id !== author) {
      assigned.set(reviewer.id, reviewer.login);
    }
  }
  for (const team of pull.requested_teams) teams.add(team.id);

  const decisions = new Map();
  for (const review of reviews) {
    if (review.user && ['APPROVED', 'CHANGES_REQUESTED', 'DISMISSED'].includes(review.state)) {
      decisions.set(review.user.id, review);
    }
  }

  const approved = [];
  const pending = [];
  const blocked = [];
  for (const [id, login] of assigned) {
    const decision = decisions.get(id);
    if (!canReview.has(permissions.get(login)) || decision?.state === 'CHANGES_REQUESTED') {
      blocked.push(login);
    } else if (decision?.state === 'APPROVED' && decision.commit_id === pull.head.sha) {
      approved.push(login);
    } else {
      pending.push(login);
    }
  }

  return {
    passed: !pull.draft && assigned.size > 0 && teams.size === 0 &&
      pending.length === 0 && blocked.length === 0,
    approved,
    pending,
    blocked,
    teams: teams.size,
  };
}
