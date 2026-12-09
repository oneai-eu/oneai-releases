# OneGlue v0.338.0 — What's New

**Released:** 2026-12-10

**Security update**

- GlueAgent commands that query information from another Windows computer only run without a prompt when that computer belongs to your tenant and you are allowed to see it. For unknown targets, OneGlue asks once.
- The public keys of your passkeys are now additionally stored encrypted.
- Two findings from automated code scanning are fixed: web addresses and error codes are checked more strictly.

The only change in how you use OneGlue is the new prompt for unknown target computers.
