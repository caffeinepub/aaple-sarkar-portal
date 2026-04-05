# GovGuide Portal — Customer Support Chatbot

## Current State
The portal is a single-page React app (App.tsx) with sections: Home, Services, Help, About. It has English/Hindi language toggle, 4 service cards with detail panels, and YouTube tutorial embeds. There is no chatbot.

## Requested Changes (Diff)

### Add
- Floating chatbot button (bottom-right corner) that opens a chat window
- Rule-based chatbot called "Sarkar Mitra" (सरकार मित्र)
- Supports both English and Hindi (respects current lang toggle)
- Predefined quick-reply buttons for common topics:
  - Income Certificate, Caste Certificate, Domicile Certificate, Ration Card
  - Documents needed, Processing time, How to apply
  - Application rejected, Upload issue, Status pending
  - Contact helpline
- Typed input also accepted with keyword matching
- Bot responds with relevant info (steps, documents, processing time, helpline)
- Welcome greeting when chat is opened
- Chat history visible in scrollable window
- Minimize/close button
- Accessible ARIA labels

### Modify
- App.tsx: add Chatbot component and render it inside the root div

### Remove
- Nothing removed

## Implementation Plan
1. Add Chatbot component to App.tsx (inline, no new files needed)
2. Chatbot state: open/closed, messages array, user input
3. Bot logic: keyword matching on user input + quick reply buttons
4. Bilingual: all bot messages and quick replies in both EN/HI based on lang prop
5. UI: floating button bottom-right, chat panel with header, message bubbles, input bar, quick replies
6. Accessible: role=dialog, aria-label, focus management
