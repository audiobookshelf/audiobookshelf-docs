---
id: code-contributions
sidebar_label: Guidelines
title: Guidelines
sidebar_position: 3
---

Before opening a pull request, please make sure you have completed the following steps. These steps are designed to reduce the time required by reviewers so pull requests can be reviewed in a more timely manner. If any of these steps are not followed, the pull request may be removed without review or feedback.

1. Verify your pull request corresponds to an open issue marked as `approved-for-pr`, and mention that issue in the description (for example, `Fixes #1234`).
   - Repeatedly opening PRs without ensuring they correspond to an approved issue may result in your account being blocked.
2. Check open PRs to make sure someone has not already opened a PR to fix the issue.
3. Ensure you have followed the PR markdown template.
4. Review the other pages under Contributing (translations, database migrations, security, etc).

## How issues get approved

New issues are labeled `needs-triage` until a maintainer has looked at them. A maintainer adds `approved-for-pr` once the issue is clear enough for someone to work on:

- **Bugs:** we can reproduce the bug, or its cause is clear.
- **Enhancements:** we want the change, and the issue describes how it should behave and what it covers.

You can help an issue get approved by adding reproduction steps, logs, mockups or a proposed solution to it. Small code snippets are welcome in the issue too.

## If your pull request was closed automatically

On the server and web client repositories, new pull requests that do not mention an approved issue are closed automatically. The issue can be in either repository. For a web client pull request that fixes a server issue, write `Fixes audiobookshelf/audiobookshelf#1234`.

To have your pull request reopened:

1. Find or open an issue for the change, and wait for it to be marked as `approved-for-pr`.
2. Add the issue to the description of your pull request.
3. Leave a comment on the pull request, and a maintainer will reopen it.

Please do not open a new pull request for the same change. Do not delete or force-push the branch while the pull request is closed, because GitHub cannot reopen it after that.

## Exceptions

- Automated pull requests from Weblate and Dependabot do not need an approved issue.
- Pull requests opened before automatic closing was turned on are not closed automatically. We are reviewing those separately, and may still ask for an issue or close them.
- Report security issues [privately](/docs/contributing/security), not in a public issue or pull request.
