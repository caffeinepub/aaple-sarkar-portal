# Aaple Sarkar Portal

## Current State
New project — no existing files.

## Requested Changes (Diff)

### Add
- `index.html` — Login page with username field, localStorage auth, redirect to dashboard
- `dashboard.html` — Dashboard with service category cards, chatbot, DigiLocker button, video tutorial
- `apply.html` — Service application form (name, service dropdown 20+ services, file upload simulation)
- `my-applications.html` — List of submitted applications with simulated status
- `style.css` — Government-style blue header, clean layout, mobile responsive
- `app.js` — All JS logic: auth, localStorage CRUD, chatbot rules, DigiLocker simulation, validation

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Create `style.css` — blue header (#00529B government blue), clean sans-serif, card grid, responsive breakpoints
2. Create `app.js` — auth helpers, application CRUD (localStorage), chatbot Q&A rules, status simulation
3. Create `index.html` — login form, username + submit, redirect on success
4. Create `dashboard.html` — header with user name, service category cards, chatbot panel, DigiLocker button, YouTube tutorial embed
5. Create `apply.html` — form: full name, mobile, address, service dropdown (20+ options), document upload (simulated), submit saves to localStorage
6. Create `my-applications.html` — reads localStorage, renders table with App ID, service, date, status badge
