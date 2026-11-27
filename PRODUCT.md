# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Engineering hiring managers and technical leads evaluating candidates for Software Engineer and AI Platform Engineer roles.
- **Secondary:** Technical recruiters and HR teams reviewing bilingual (`EN` / `VI`) profiles and downloading ATS-ready CVs.

## Product Purpose

Provide a bilingual (`EN` / `VI`) single-page engineering portfolio and a synchronized, print-first 2-page A4 ATS-clean CV for **Nguyen Hoai Nam** (`Nguyễn Hoài Nam`). Success means a technical evaluator can quickly verify architecture depth, production impact across distributed systems and AI agent platforms, and export or share an accurate EN/VI CV without friction.

## Positioning

End-to-end engineering ownership bridging high-throughput distributed systems (NestJS microservices, Kafka Saga/CQRS, Redis Cluster, Elasticsearch) and production AI agent infrastructure (multi-tenant MCP servers, multi-provider LLM gateways with automated failover, per-turn credit metering, and hybrid RAG).

## Operating Context

- **Dual-surface delivery:** Main portfolio (`index.html`) for interactive reading and architecture inspection, paired with standalone print-first CV pages (`/cv.html`, `/cv-vi.html`) exported to tagged 2-page A4 PDFs via headless Chromium (`cv-pdf-plugin.js`) on every `vite build`.
- **Bilingual workflow:** `EN` and `VI` language switching persisted in `localStorage` (`portfolio-pro:lang`), synced with `?lang=en|vi` query parameters and `<html lang>`.
- **Theme preference:** Light by default with dark mode support, persisted in `localStorage` (`portfolio-pro:theme`) and applied before first paint in `index.html`.
- **Multi-version deployment:** Published via `.github/workflows/deploy.yml` to GitHub Pages, with `feature/professional-portfolio` served at both root `/` and `/v3/` alongside `v1`, `v2`, and `v4`.

## Capabilities and Constraints

- **Single source of truth:** All profile, experience, project, skill, education, and award data live in `src/data/profile.js` (English) and `src/data/profile.vi.js` (Vietnamese), merged by `src/data/localize.js` so portfolio and CV PDFs never drift.
- **ATS-safe PDF structure:** `/cv.html` and `/cv-vi.html` must preserve linear text stream order (avoiding CSS positioning tricks that scramble PDF extraction), use `--export-tagged-pdf`, and load `Be Vietnam Pro` with `display=block` for crisp Vietnamese diacritics.
- **Zero UI framework overhead:** Built on React 19, Vite 8, and plain CSS custom properties without external UI component libraries.

## Brand Commitments

- **Identity:** Nguyen Hoai Nam (`Nguyễn Hoài Nam`) — Software & AI Platform Engineer based in Ha Noi, Vietnam (`ICT UTC+7`).
- **Confirmed channels:** `namxg1@gmail.com`, `+84 383 337 842`, GitHub `@hoainambeco`, LinkedIn `in/namnguyen1024`.

## Evidence on Hand

- **Career history (`src/data/profile.js`, `src/data/profile.vi.js`):** SotaTek JSC (2026–Present), IGB Soft JSC (2025–2026), DATH Solutions JSC (2024–2025), Bytesoft Vietnam JSC (2022–2024).
- **Projects & architecture diagrams:** 6 projects (SotaAgents, LLM Gateway Proxy, CareerViet, Acanet, BOffice, Bvote) and 3 bilingual SVG architecture diagrams (`src/components/SotaAgentsDiagram.jsx`, `src/components/LlmGatewayDiagram.jsx`, `src/components/CareerVietDiagram.jsx`).
- **Education & awards:** University of Transport and Communications (UTC), FPT Polytechnic College; Runner-up — Movement Olympus Hackathon (2024).
- **Assets:** `public/favicon.svg`, `public/og.png`.
- **Absences:** No third-party testimonials, client quotes, or unverified benchmarks exist; future work must not fabricate them.

## Product Principles

1. **Single source of truth over duplicated copy:** Portfolio and CV PDFs read from the same structured profile data so updates happen once and stay consistent across `EN` and `VI`.
2. **Proof over claims:** Lead with concrete system architectures, production metrics, and verifiable project links rather than generic buzzwords.
3. **ATS and print fidelity:** Keep CV output strictly 2-page A4, tagged, and linearly extractable alongside the interactive web portfolio.
4. **Bilingual parity:** Maintain complete, natural `EN` and `VI` parity across UI labels, profile content, diagrams, and downloadable PDFs.

## Accessibility & Inclusion

- Skip-to-content link (`#main`), semantic landmarks, and keyboard-accessible navigation.
- Tagged PDF export (`--export-tagged-pdf`) for screen readers and ATS parsers.
- Bilingual `EN` / `VI` support and user-selectable light/dark themes.
