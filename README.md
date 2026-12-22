# RigForge

> **Proprietary, All Rights Reserved.** This repository is public for hosting reasons only; it is **not** open source. See [LICENSE](LICENSE).

A demonstration online store for custom PCs, PC parts and gaming gear. Products and prices are samples, and orders are not real.

## Getting started

You need Node.js (LTS) and Yarn.

```bash
yarn install
cp .env.example .env   # optional: set the WhatsApp number
yarn dev               # http://localhost:3000
```

`yarn build` must succeed before a push is allowed. `yarn lint` runs ESLint.

## How the code is organised

By domain module, not by framework layer. `app/` only does routing.

| Module             | What it holds                                   |
| ------------------ | ----------------------------------------------- |
| `catalogue`        | Sample products, listing, filters, search       |
| `product`          | Product page and reviews                        |
| `prebuilts`        | Prebuilt PC list                                |
| `pc-builder`       | Step-by-step builder and compatibility checks   |
| `cart`, `checkout` | Cart drawer, order creation, confirmation       |
| `auth`             | Demo account kept in the browser                |
| `agent-tools`      | WebMCP tools for AI agents                      |
| `content`          | Home, contact, policies                         |
| `common`           | Shared components, constants, types and helpers |

Read [AGENTS.md](AGENTS.md) and [`agent-docs/`](agent-docs) for the rules contributors follow.

## Git workflow

Direct commits to `production` are blocked. Create a branch, commit with a [conventional commit](https://www.conventionalcommits.org) message, and open a PR to `production`.
