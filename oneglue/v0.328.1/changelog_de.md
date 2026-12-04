# OneGlue v0.328.1 — Neuigkeiten

**Veröffentlicht am:** 2026-12-04

**Agenten: Lesen ohne Klick, Ändern mit Bestätigung**

- Kommandos, die nur lesen, laufen weiter ohne Rückfrage, zum Beispiel `ip -br a` oder `cat /etc/hostname`.
- Kommandos, die Dateien hochladen, Daten senden, schreiben oder etwas ausführen, fragen jetzt vor dem Start nach Ihrer Bestätigung, auch wenn sie wie eine Abfrage aussehen, zum Beispiel `curl -T` oder `sort … -o`.
- Antworten des Agenten schwärzen mehr Arten von Zugangsdaten, etwa private Schlüssel, Anmeldedaten in URLs und `KEY=VALUE`-Zeilen. Der Eintrag im Audit-Log ist genauso geschwärzt.

**Anmeldung und Benachrichtigungen**

- Anmeldesitzungen sind jetzt an die Adresse gebunden, unter der Sie sich angemeldet haben. Öffnen Sie im selben Browser die Adresse eines zweiten Tenants, fragt OneGlue dort neu nach der Anmeldung. Das Update meldet niemanden ab: Bestehende Sitzungen laufen weiter, bis sie nach höchstens 24 Stunden enden.
- Mails zu Freigabeanfragen öffnen jetzt die Anfrage in OneGlue. Dort entscheiden Sie nach der Anmeldung; der Link in der Mail entscheidet nichts.
- Öffnet ein Plattform-Administrator im Notfall einen lesenden Zugriff auf Ihren Tenant, erhalten die Tenant-Admins eine Hinweis-Mail mit Grund und Zeitraum, und das Audit-Log Ihres Tenants zeigt einen Eintrag.
