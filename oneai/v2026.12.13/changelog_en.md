# OneAI v2026.12.13 — Agents Become Workflows

**Release Date:** 2026-12-13

## Highlights

**Agents move into the new Workflows**

Your agents now run as workflows, built on a visual canvas with triggers, steps, subagents, approvals and version history. Workflows can be started by a schedule, a file, an email, a chat message or a webhook. Finishing steps include sending an email, saving to a Knowledge Space, creating a file, setting variables and if/then conditions. With version history, every change is traceable and can be restored.

Existing agents were converted into workflows automatically. They start **switched off**, so you can review them and activate them deliberately. Thanks to Oliver, who led this overhaul.

**A dedicated licensing and billing platform for on-premise and partners**

Self-hosted OneAI installations now run entirely on their own license instead of Stripe. The subscription page, member limits and support cases show the license instead of SaaS pricing. Partners can manage annual contracts, seat types and scheduled organization deletions directly in their portal. Mirko was instrumental in building this platform.

**Documents and videos up to 500 MB, now searchable**

PDFs, Office files and videos up to 500 MB are now processed and made searchable. This applies to direct uploads as well as files from connected sources such as OneDrive or Google Drive. Thanks to Justus, even very large documents can now be used in Knowledge Spaces.

**Speech on our own servers in Germany**

Speech recognition now runs on OneAI's own Whisper model via the oneStack gateway in Germany, for audio files up to 49 MB. Text-to-speech uses our own voices in German, English, French, Spanish and Italian. There is no detour via OpenAI anymore. Thanks to Pascal for making this switch happen.

## Breaking Changes

This release includes several changes that need your attention:

- **Standalone agents are gone.** All existing agents in your organization were automatically converted into workflows and assigned to their creators. The new workflows are initially switched off. **Please review your workflows and activate them deliberately** before relying on scheduled or event-based automations.
- **The AGENTS_V2_ENABLED setting has been removed.** It no longer has any effect and can be deleted from your configuration.
- **On-premise installations ignore STRIPE_* settings.** Billing is handled exclusively through the license. Please enter your license on the new "Licence & Activation" page. Without a valid license, the installation starts in setup mode instead of refusing to boot.

In total, this release contains 8 breaking changes. Our support team is happy to help with any migration questions.

## Security

**Compliance patterns now detect significantly more**

Audit and Redact patterns now offer much broader protection:

- They also protect **direct API calls**, tool descriptions and stop sequences.
- Values split across multiple message parts are detected.
- Overlapping matches are treated as a whole.
- Values are found even in alternative written forms, for example when disguised with special characters or ligatures.
- The built-in default patterns now reliably detect passwords, international phone numbers, and card numbers and IBANs including checksums.

These improvements are the work of Mirko. In total, the release contains 4 security fixes.

## Improvements

- **Connectors:** Noticeably improved reliability for OneDrive, Google Drive and SharePoint integrations.
- **Chat:** Various improvements to the user interface.
- **Billing and quotas:** More consistent handling across all plans.

## Under the Hood

Document processing now runs as a streaming pipeline and reads stored files directly from object storage. All processed document chunks are also stored there, so the search index can be rebuilt from them at any time.

## Thank You

A sincere thank you to Mirko, Oliver, Pascal, Obaid, Justus and Santi for this substantial release.

---
*472 commits · 3,705 files changed · 6 contributors*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
