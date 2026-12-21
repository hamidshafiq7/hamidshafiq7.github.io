# Hamid Shafiq — Cybersecurity Portfolio (`hamidshafiq7.github.io`)

Personal cybersecurity portfolio and résumé engineered for GitHub Pages (`HTML5`, `CSS3`, `Vanilla JS` — zero build steps or external frameworks required).

## Design System & Features

- **Color Palette**: `#06080b` obsidian canvas, `#0e1217` / `#141921` surface cards, `#4fe084` / `#2bb56a` emerald security accent, and `#f2f4f5` / `#99a0a8` typography.
- **Typography**: `Chakra Petch` (display headings), `IBM Plex Sans` (body), and `IBM Plex Mono` (terminal, metadata, and badges).
- **Animated Cybersecurity Rain Background**: Multi-depth HTML5 `<canvas>` stream dropping cybersecurity payloads, opcodes, network flags, and hex strings from background to foreground in `#4fe084` (automatically respects `prefers-reduced-motion`).
- **Live GitHub Repository Sync**: Fetches public repositories from `@HamidShafiq7` via the GitHub REST API, auto-upgrades featured repository links, and appends any remaining non-fork repositories while falling back cleanly to the static 9-project grid offline.
- **Certificate Previews & Modal**: High-resolution lightbox preview modal with `220×170` retina thumbnails (`assets/certs/`), provider-aware verification links, and print-ready URLs on `/resume/`.
- **Pages Included**:
  - `index.html` — Hero with interactive role terminal, About, Skills (`01`–`04`), Selected Repositories, Certifications (10 credentials, 9 with previews), and Contact.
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
    ├── certs/
    │   ├── advanced-threat-hunting-incident-response.jpg
    │   ├── advanced-threat-hunting-incident-response-thumb.jpg
    │   ├── cyber-security-technology-governance.jpg
    │   ├── cyber-security-technology-governance-thumb.jpg
    │   ├── fortinet-network-security.jpg
    │   ├── fortinet-network-security-thumb.jpg
    │   ├── foundations-of-log-analysis-cyber-defense.jpg
    │   ├── foundations-of-log-analysis-cyber-defense-thumb.jpg
    │   ├── google-cybersecurity.jpg
    │   ├── google-cybersecurity-thumb.jpg
    │   ├── introduction-to-critical-infrastructure-protection.jpg
    │   ├── introduction-to-critical-infrastructure-protection-thumb.jpg
    │   ├── introduction-to-linux-lfs101.jpg
    │   ├── introduction-to-linux-lfs101-thumb.jpg
    │   ├── iot-for-everyone.jpg
    │   ├── iot-for-everyone-thumb.jpg
    │   ├── sap-crystal-reports-2020.jpg
    │   └── sap-crystal-reports-2020-thumb.jpg
    ├── css/
    │   └── style.css
    └── js/
        └── main.js
```

## Deployment on GitHub Pages

1. Push all files in this directory to the `main` branch of `HamidShafiq7/hamidshafiq7.github.io`.
2. In **Settings → Pages**, set **Source** to `Deploy from a branch` (`main` / `/ (root)`).
3. Your site will serve live at `https://hamidshafiq7.github.io/`.
