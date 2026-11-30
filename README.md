# NOVENTRIX LABS LTD

Responsive, English-language, single-page digital asset wallet marketing website. No build dependencies or third-party scripts.

## Run locally

```sh
python3 -m http.server 8080
```

Open http://localhost:8080.

## Deploy

Cloudflare Pages: connect this repository, select main, framework preset None, leave build command blank, and set output directory to the repository root (`.`). Or use GitHub Pages: Settings → Pages → Deploy from a branch → main / (root).

## Files

- index.html — page content, demo dashboard, company details, FAQ, SEO metadata.
- styles.css — responsive graphite/gold theme, animations, reduced-motion support.
- script.js — mobile navigation, scroll reveals, demo chart periods, balance visibility, asset information and dialogs.
- assets/mark.svg — original vector brand mark and favicon.
- _headers — Cloudflare Pages security response headers.
- robots.txt — crawler access rules.

## Production boundaries

This is a marketing website, not a live wallet. The displayed portfolio and charts are fictional. No account creation, backend, wallet keys, funds, or transactions are implemented. Before connecting a separate wallet application, confirm service availability, supported assets, regulatory disclosures, actual fees, support contacts, privacy policy and terms. Do not connect to another company's backend or reuse wallet keys. Add the confirmed application URL only after review.

Company information supplied by the project owner: NOVENTRIX LABS LTD, BC1616249, 2135 Allison Road, Suite 1004, Vancouver, BC V6T 1T5, Canada.
