# GovGuide Portal

## Current State
The project has a static HTML/CSS/JS portal (Aaple Sarkar) served via React redirect. Files in `public/` include `login.html`, `dashboard.html`, `apply.html`, `my-applications.html`, `style.css`, and `app.js`. The React `App.tsx` simply redirects to `login.html`.

## Requested Changes (Diff)

### Add
- Full React single-page app titled "GovGuide Portal"
- Home section with hero, tagline, and 3 benefit cards (Easy, Transparent, No Agent Required)
- Services section with 4 service cards: Income Certificate, Caste Certificate, Domicile Certificate, Ration Card
- Service detail panel (shown dynamically) with: embedded responsive YouTube iframe, step-by-step instructions, required documents list, estimated processing time
- Help section with 3 problem/solution cards: Application Rejected, Document Upload Issue, Status Pending
- About section with platform description
- Navigation bar: Home, Services, Help, About with smooth scroll
- Search bar to filter services
- Language toggle button (English / Hindi) — Hindi replaces English text with placeholder Hindi text
- Footer with disclaimer: "This is an educational prototype"
- Smooth scrolling for nav links
- Mobile hamburger menu for small screens

### Modify
- Replace `App.tsx` redirect logic with full GovGuide Portal SPA
- Remove login/dashboard/apply HTML files from public (no longer needed)
- Update `index.css` to support the new design tokens

### Remove
- Static HTML pages: `login.html`, `dashboard.html`, `apply.html`, `my-applications.html`
- `style.css` and `app.js` from public (replaced by React)

## Implementation Plan
1. Rewrite `App.tsx` with full GovGuide Portal layout
2. Add service data (4 services) with YouTube video IDs, steps, documents, processing time
3. Add help FAQ data (3 items)
4. Implement search filter on services
5. Implement language toggle with English/Hindi content map
6. Implement smooth scroll navigation and mobile menu
7. Style with Tailwind CSS — blue/white government theme
8. Responsive layout (mobile-first)
9. No backend needed — all frontend only
