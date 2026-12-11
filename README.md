# Hamid Shafiq — Cybersecurity Portfolio (`[hamidshafiq7.github.io](https://hamidshafiq7.github.io/)`)

Personal cybersecurity portfolio and résumé engineered for GitHub Pages (`HTML5`, `CSS3`, `Vanilla JS` — zero build steps or external frameworks required).

## Design System & Features

- **Color Palette**: `#06080b` obsidian canvas, `#0e1217` / `#141921` surface cards, `#4fe084` / `#2bb56a` emerald security accent, and `#f2f4f5` / `#99a0a8` typography.
- **Typography**: `Chakra Petch` (display headings), `IBM Plex Sans` (body), and `IBM Plex Mono` (terminal, metadata, and badges).
- **Animated Cybersecurity Rain Background**: Multi-depth HTML5 `<canvas>` stream dropping cybersecurity payloads, opcodes, network flags, and hex strings from background to foreground in `#4fe084` (automatically respects `prefers-reduced-motion`).
- **Pages Included**:
  - `index.html` — Hero with interactive role terminal, About, Skills (`01`–`04`), Selected Repositories, Certifications, and Contact.
  - `resume/index.html` — Dedicated web & print-ready résumé (`/resume/`).
  - `404.html` — Custom 404 error page for GitHub Pages.

## Repository Structure

```text
hamidshafiq7.github.io/
├── index.html
├── 404.html
├── README.md
├── _config.yml
├── .nojekyll
├── resume/
│   └── index.html
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## Deployment on GitHub Pages

1. Push all files in this directory to the `main` branch of `HamidShafiq7/hamidshafiq7.github.io`.
2. In **Settings → Pages**, set **Source** to `Deploy from a branch` (`main` / `/ (root)`).
3. Your site will serve live at `https://hamidshafiq7.github.io/`.
