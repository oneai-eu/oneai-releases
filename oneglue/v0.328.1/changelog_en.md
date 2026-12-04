# OneGlue v0.328.1 — What's New

**Released:** 2026-12-04

**Agents: reads run without a click, changes ask first**

- Commands that only read still run without a prompt, for example `ip -br a` or `cat /etc/hostname`.
- Commands that upload files, send data, write or run something now ask for your confirmation before they start, even when they look like a query, for example `curl -T` or `sort … -o`.
- Agent replies mask more kinds of credentials, such as private keys, sign-in details in URLs and `KEY=VALUE` lines. The audit log entry is masked the same way.

**Sign-in and notifications**

- Sign-in sessions are now bound to the address where you signed in. If you open a second tenant's address in the same browser, OneGlue asks you to sign in there. The update signs nobody out: existing sessions keep working until they end, after at most 24 hours.
- Emails about approval requests now open the request in OneGlue. You decide there after signing in; the link in the email decides nothing.
- When a platform administrator opens read access to your tenant in an emergency, the tenant admins receive a notice email with the reason and the time window, and your tenant's audit log shows an entry.
