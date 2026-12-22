# Security policy

## Supported versions

Only the latest release of the `kharbasha` CLI on npm receives fixes.

## Reporting a vulnerability

Please **do not open a public issue** for security problems. Report them privately through GitHub: on this repository, open **Security → Report a vulnerability**. Include the affected version, steps to reproduce and the impact.

You can expect an acknowledgement within a few days. Once a fix is released, the advisory is published with credit, unless you prefer to stay anonymous.

## Release integrity

Releases are published only from GitHub Actions (`.github/workflows/release.yml`) through [npm trusted publishing](https://docs.npmjs.com/trusted-publishers) (OIDC, no stored npm token) and with [npm provenance](https://docs.npmjs.com/generating-provenance-statements). You can check that a version was built from this repository with:

```sh
npm audit signatures
```
