# UYIR — Blood Donor Finder

**Every Drop Matters. Every Life Counts.**

UYIR is an interactive frontend portfolio project that demonstrates how people in Sri Lanka could discover blood donors, create requests, and coordinate fictional responses through role-based dashboards.

All profiles, hospital names, requests, and contact details are fictional. Authentication and contact sharing are simulations. In a medical emergency, contact your hospital or official emergency services directly.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. On Windows PowerShell, use `npm.cmd` if the PowerShell wrapper is restricted. Use `npm run build` to generate `dist/` and `npm run preview` to inspect the production build locally.

## Browser checks

With the dev server running and Microsoft Edge installed, run `node scripts/check-browser.mjs` from the project directory. Set `UYIR_TEST_URL` to use a different URL, such as the production preview, or `UYIR_BROWSER_PATH` to select an installed Chromium executable. Add `--workflows` to skip the viewport matrix. Screenshots go into the Git-ignored `.qa/` directory.

## Demo accounts

Select a role and choose **Demo login**, or use the fixture credentials below.

| Role | Email | Fixture password |
| --- | --- | --- |
| Donor | `donor@example.test` | `UyirDemo2026!` |
| Requester | `requester@example.test` | `UyirDemo2026!` |

To practice contact consent, sign in as the donor, open **Requests**, accept **Green Harbour Hospital**, then grant fictional contact sharing. Log out and sign in as the requester to see the fictional address on that request. The donor can revoke consent from the same request. The footer’s **Reset demo data** restores the sample state.

## Features

- Hero artwork, selectable blood groups, quick donor search, demo statistics, an awareness section, and an FAQ.
- A directory with 22 fictional donor profiles, all eight blood groups, and filters for all 25 Sri Lankan districts. Dates display in Asia/Colombo.
- Ten initial fictional blood requests with search, pagination, request details, and a validated creation form.
- Donor availability, request decisions, donation history, consent controls, and requester close/cancel actions.
- Simulated registration, login, profiles, notifications, contact form, and reset. Role sessions exist in memory for the current page session. LocalStorage holds non-sensitive fictional changes only.
- Motion preferences, native modal dialogs, visible focus, and responsive layouts.

## Structure

```text
src/
  assets/       Local PNG art and self-hosted WOFF2 fonts
  components/   Shared UI, discovery cards, home sections, charts
  context/      Demo session, state, notifications
  dashboards/   Donor and requester features
  data/         Fictional fixtures
  hooks/        Demo context hook
  layouts/      Shared navigation and footer
  pages/        Public pages and dashboard entry point
  routes/       Access to the simulated dashboard session
  services/     LocalStorage access and directory filtering
  styles/       Design tokens, components, and responsive CSS
  utils/        Asia/Colombo date helpers
  App.jsx       React Router route definitions
  main.jsx      Application entry point
docs/           PRD and image/font credits
scripts/        Browser workflow and viewport checks
```

React, Vite, JavaScript, Bootstrap 5, Framer Motion, GSAP ScrollTrigger, React Router, Lucide, Recharts, and LocalStorage. See the [product requirements](docs/PRD.md) and [asset credits](docs/ASSET_CREDITS.md).

## Resume copy

**ATS summary**  
Built UYIR, a responsive React and Vite blood donor finder frontend featuring search, role-based dashboards, and LocalStorage-backed demo workflows.

- Built a React donor directory with URL-based filters, search, pagination, profile dialogs, and Sri Lanka district coverage.
- Implemented donor and requester dashboards with availability, request lifecycle management, simulated contact consent, and persistent demo state.
- Designed a responsive interface using Bootstrap, CSS, Framer Motion, GSAP ScrollTrigger, and Recharts, with self-hosted PNGs and reduced-motion support.

**Portfolio description**  
UYIR explores how Sri Lankan communities could find donors and coordinate blood requests through one interface. Visitors can filter a fictional donor directory, create sample requests, and switch between two dashboards to see how consent, responses, and request status changes work in a browser-only demonstration.
