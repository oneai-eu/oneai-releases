# OneGlue v0.320.2 — What's New

**Released:** 2026-12-02

**External customer number for organizations**

- Every organization can now carry an external customer number, for example the customer number from your ERP system. It appears in the organization header and on the organization card, and search finds the organization by this number.
- Tenant admins set and change the number where they also edit the organization's name. Every change is recorded in the audit log.

**Export the organization list as CSV and import customer numbers**

- Tenant admins export the list of organizations as a CSV file that opens directly in Excel: ID, name, slug, status, parent organization, external customer number and creation date. Archived organizations are included with their status.
- Customer numbers can be imported back from CSV. OneGlue first shows a preview with counts (changed, unchanged, not found, invalid) and applies them only after you confirm. The import matches only by ID or slug and changes nothing but the customer number.

**oneAI and API keys**

- When oneAI asks for your organizations, it now gets the complete list, also with more than 500 organizations, and can find an organization by its external customer number.
- New personal API keys get an expiry date by default. A key without expiry is created only when you choose that explicitly; the list then shows "does not expire".
