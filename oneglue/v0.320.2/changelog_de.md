# OneGlue v0.320.2 — Neuigkeiten

**Veröffentlicht am:** 2026-12-02

**Externe Kundennummer für Organisationen**

- Jede Organisation kann jetzt eine externe Kundennummer tragen, zum Beispiel die Kundennummer aus Ihrem ERP-System. Sie erscheint im Kopf der Organisation und auf der Organisationskarte, und die Suche findet die Organisation über diese Nummer.
- Tenant-Admins setzen und ändern die Nummer dort, wo sie auch den Namen der Organisation bearbeiten. Jede Änderung steht im Audit-Log.

**Organisationsliste als CSV exportieren und Kundennummern importieren**

- Tenant-Admins exportieren die Liste der Organisationen als CSV-Datei, die sich direkt in Excel öffnen lässt: ID, Name, Slug, Status, übergeordnete Organisation, externe Kundennummer und Anlagedatum. Archivierte Organisationen sind mit ihrem Status enthalten.
- Die Kundennummern lassen sich per CSV zurückspielen. OneGlue zeigt zuerst eine Vorschau mit Zahlen (geändert, unverändert, nicht gefunden, ungültig) und übernimmt erst nach Ihrer Bestätigung. Der Import ordnet nur über ID oder Slug zu und ändert ausschließlich die Kundennummer.

**oneAI und API-Schlüssel**

- Fragt oneAI nach Ihren Organisationen, erhält es jetzt die vollständige Liste, auch bei mehr als 500 Organisationen, und kann eine Organisation über die externe Kundennummer finden.
- Neue persönliche API-Schlüssel haben standardmäßig ein Ablaufdatum. Ein Schlüssel ohne Ablauf entsteht nur, wenn Sie das ausdrücklich wählen; in der Liste steht dann „läuft nicht ab“.
