# Acorra on independent Cloudflare hosting

This is an additive deployment of the newer Sites UI, not a rewrite of the Adonis/Zo version. The existing Sites and Zo build paths remain intact. Only fictional, in-tab demo records are supported. Authentication, personal finance, personal profiles, profile photos and saved workspace data are disabled on this host. No D1, R2, API keys or paid AI services are required.

## Build and test
Use Node 24. From this directory:
```sh
npm install
npm test
npm run build
```
The build extracts the original application shell, scripts, styles and illustrations into Cloudflare static assets. The Worker serves navigation and minimal demo APIs. Build output is generated, not committed.

## Cloudflare Workers Builds
Connect the GitHub repository to a Worker named `acorra`. Set production branch `main`, root directory `sites/cloudflare`, build command `npm run build`, deploy command `npm run deploy` and Node version 24. Install dependencies with npm. Configure a dedicated build token through Cloudflare. Do not use ChatGPT Sites identity headers as authentication. Verify /api/health, all five page routes, art, demo interaction and forged-header denial before retiring the original deployment.

This is a demo-only first migration; replacing account authentication and preserving any existing personal records are separate work.
