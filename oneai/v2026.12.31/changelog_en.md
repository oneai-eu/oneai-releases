# OneAI v2026.12.31 — Browser Agent with Confirmations, 2027 Pricing and Corporate Design

**Release Date:** 2027-01-01

This release adds a browser agent with a safety confirmation, the 2027 price list, Corporate Design kits, and automatic screening for sensitive data. We have also reworked voice mode from the ground up and closed several security issues found in an external penetration test.

## Highlights

**AI agent browses the web and asks before irreversible steps**
The assistant can now control a real browser session on your behalf and show it live in a side panel. Before it does anything final, such as paying, ordering, sending, signing, publishing, or deleting, it asks for your confirmation. If you want to approve a recurring action, you can turn off the prompt for a single button on a single website until the session ends. Thanks to Pascal, you stay in control at all times.

**2027 price list and new seat types: Standard, Light, Max and Guest**
The new price list applies to customers who sign up from 2027 onward. Existing organizations stay on their current list.
- Teams choose between **Standard**, **Light**, and **Max** seats.
- For every five paid seats, you get **one free guest seat**.
- Standard seats can create unlimited workflows, agents, apps, and datasets.
- Team and Gateway customers can now be billed annually, and plan changes happen directly in the app.
- The page-package add-on has been discontinued.

Obaid built the entire pricing and seat implementation.

**Corporate Design kits**
Create kits with colors, logo, fonts, and your own Word template. We can also populate them automatically from your website. Documents, presentations, and Word downloads automatically adopt your organization's design and stay current when the kit changes. Built by Pascal.

**Space PreAudit: automatic screening for sensitive data**
Before a file is searched or passed to the AI, OneAI now automatically checks it for sensitive values such as credit card numbers, IBANs, or credentials. Any values found are hidden from the AI, whether they flow through search results, tool results, or workflow cards. When in doubt, the system blocks rather than lets data through. This significantly strengthens your governance posture. Developed by Mirko.

**Voice mode reworked from the ground up**
- The assistant detects more reliably when you have finished speaking and responds faster.
- While working, it briefly narrates what it is doing.
- Speech output now runs entirely on our own voices on European servers instead of a US provider.
- Live dictation while typing is new as well.
- Uno notices when you are only listening and reads long project questions aloud in full.

## Security

An external penetration test uncovered several vulnerabilities, all of which are closed in this release. The most important measures:

- **Space PreAudit** prevents sensitive values from reaching the AI (see above).
- **.env files** are no longer searched or read by the AI.
- **WebSocket connections** now transmit the session token in a header. Chat and Uno send connections verify authentication immediately.
- **Compliance rules and partner contact** details are now visible to admins only.
- **Markdown export** of documents now signs only files belonging to your own organization.
- **Relay connections:** Only one active connection per key is allowed, and revocation takes effect immediately.
- **SCIM tokens** can be rotated with a 24-hour grace period or replaced immediately.
- **Files from on-premises Exchange mailboxes** are now treated as external mail.
- **Repeated move-with-replace operations** no longer delete the file by accident.
- Canceling an organization deletion and onboarding are now race-condition safe.
- More types of credentials are masked in logs.

Special thanks to Justus and Mirko for the fast and thorough resolution of the pentest findings.

## Improvements

**Uno and agents**
- Uno plans multi-step tasks and works together with projects. Built by Santi.
- 'Don't ask again' approvals are now available for datasets and individual chats.
- MCP server management has been reworked.
- New chats now start with 'Auto' by default.

**Knowledge Spaces and connectors**
- The file explorer for Spaces has been redesigned.
- Search results show file, date, Space, and source, and link to the original.
- Sync history and connector tools are presented more clearly.

**Apps and workflows**
- You can save your own app templates and use three new starter apps.
- App code can be browsed as a file tree, with a direct way back to the chat.
- Workflows run more reliably and respond more precisely to events.
- The roadmap board can be populated automatically and supports Markdown descriptions.

**Interface and onboarding**
- A unified design system brings consistent dialogs, cards, badges, and empty states. The Activity Hub and notification bell have been redesigned, and the chat interface is cleaner.
- The new 'Getting Started' home page makes it easier to create projects and Spaces. Onboarding is now fully available in German. Oliver did the bulk of this work.

**Additional updates**
- Automatically sent external messages now carry an AI disclosure.
- New image models are available, and retired models are migrated automatically.
- The oneAI Notetaker for Microsoft Teams is available in limited release.
- On-premise installations get a license registry and License v3.

## Bug Fixes

- Confirming tasks by voice is now more reliable.
- Invitations no longer make someone an admin by accident, and 'Done' closes the dialog immediately.
- AI connectivity is more reliable: error messages are more meaningful, and Mistral runs in the EU.
- Recordings are transcribed more completely.
- Uploads and indexing are more reliable.
- Document revisions keep their original layout.
- The Starter plan now correctly shows 14 days of audit log.
- Incorrectly reported worker rejections are resolved. Thanks to Konstantin.

## Under the Hood

We modernized internal infrastructure (worker routing, vector database recovery), adjusted build configuration, and updated dependencies.

## Thank You

This release was made possible by Pascal, Mirko, Oliver, Obaid, Justus, Santi, and Konstantin.

*323 commits · 3,172 files changed*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
