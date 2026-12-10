# Security review — 2026-12-10

This updates the existing security PR. These changes have not been merged into the default branch. OSV advisory ranges were matched locally against lockfiles; no dependency inventory was uploaded to npm. Counts are advisory matches per package path, including development dependencies, not unique CVEs. High/moderate/low findings remain.

## kizeno-shop/server

Critical matches: 1 → 0. Remaining counts: {"MODERATE": 1}.
Updates: mongoose.

- Resolved `mongodb` match: https://github.com/advisories/GHSA-qmhq-mh7j-xr7c

Real authentication/MongoDB integration: PASS.

Application startup/HTTP/MongoDB check: PASS.

Runtime: Node >=20.19.0. Mongoose 9 uses the corrected MongoDB driver; removed connection options and callback/removal APIs have been migrated. Test against a development database before deployment.

## kizeno-shop/client

Critical matches: 3 → 0. Remaining counts: {"LOW": 14, "HIGH": 46, "MODERATE": 55}.
Updates: cross-spawn, websocket-driver, axios.

- Resolved `cross-spawn` match: https://github.com/advisories/GHSA-ghv9-86vm-4v8m
- Resolved `websocket-driver` match: https://github.com/advisories/GHSA-v36f-rjg3-3v46

Build result: `{   "project": "kizeno-shop/client",   "manifest_sha256": "45b69ef5e9aac0029a4aabeb01bb7093618ff042b4822bee82bd018c7d363e2a",   "lock_sha256": "6c8771c12393f683dc71eb4e3c386a9eb8c9e70671dffb3b1fd3eb3d662f6cad",   "install_exit": 0,   "build_exit": 0 }`.

The tar security-alert emails reference the default branch server lockfile. The existing PR already removes the obsolete dependency chain; the default branch will remain vulnerable until the reviewed PR is merged.

Validation uses npm installs with --ignore-scripts --legacy-peer-deps --no-audit. Legacy web builds use Node.js 24 and NODE_OPTIONS=--openssl-legacy-provider. Private applications are tested without publishing inventory data. Browser E2E, signed native releases and real external email/API delivery are not certified.
