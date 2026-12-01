# Security policy

## Supported versions

| Version | Supported |
|---|---|
| 0.19.x | Yes |
| Older | No |

Only the latest minor release receives security fixes. Upgrade before reporting.

## Reporting a vulnerability

Do not open a public issue for a security problem.

Report it privately through [GitHub security advisories](https://github.com/thzero/library_client_vue3_store_pinia/security/advisories/new). Include:

- the version of `@thzero/library_client_vue3_store_pinia` affected
- a description of the problem and its impact
- steps or code to reproduce it

You should get an acknowledgment within 7 days. Once a fix is released the advisory is published with credit to the reporter, unless you ask otherwise.

## Deployment notes

- The `user` and `news` stores persist nothing: the user (with its token, claims and settings) and the latest news stay in memory. Copies left by older releases are cleared at startup.
- Anything else that persists is chosen by the app through `pluginPersistPaths` and goes to `localStorage` unless the persist config names another storage. Never add the user, tokens or claims to those paths, and avoid persisting content that is later rendered as HTML.
