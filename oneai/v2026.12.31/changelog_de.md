# OneAI v2026.12.31 — Browser-Agent mit Rückfragen, Preisliste 2027 und Corporate Design

**Release Date:** 2027-01-01

Mit diesem Release erweitern wir OneAI um einen Browser-Agenten mit Sicherheitsabfrage, die Preisliste 2027, Corporate-Design-Kits und eine automatische Prüfung auf sensible Daten. Außerdem haben wir den Sprachmodus grundlegend überarbeitet und mehrere Sicherheitslücken geschlossen, die ein externer Penetrationstest aufgedeckt hat.

## Highlights

**KI-Agent surft im Browser und fragt vor endgültigen Schritten nach**
Der Assistent steuert jetzt eine echte Browser-Sitzung für Sie und zeigt sie live in einem Seitenbereich. Bevor er etwas Endgültiges tut, etwa bezahlen, bestellen, senden, unterschreiben, veröffentlichen oder löschen, holt er Ihre Bestätigung ein. Wenn Sie eine Aktion wiederholt freigeben möchten, können Sie die Rückfrage für eine einzelne Schaltfläche auf einer einzelnen Webseite bis zum Ende der Sitzung ausschalten. Dank Pascal behalten Sie jederzeit die Kontrolle.

**Preisliste 2027 und neue Sitzarten: Standard, Light, Max und Gast**
Für Kunden, die ab 2027 neu abschließen, gilt die neue Preisliste. Bestehende Organisationen bleiben auf ihrer bisherigen Liste.
- Teams wählen zwischen **Standard-**, **Light-** und **Max-Sitzen**.
- Pro fünf bezahlten Sitzen gibt es einen **kostenlosen Gastzugang**.
- Standard-Sitze dürfen unbegrenzt eigene Workflows, Agenten, Apps und Datensätze anlegen.
- Team- und Gateway-Kunden können jetzt jährlich abrechnen, und der Tarifwechsel läuft direkt in der App.
- Die Seitenpaket-Zusatzleistung entfällt.

Die komplette Umsetzung stammt von Obaid.

**Corporate Design Kits**
Legen Sie Kits mit Farben, Logo, Schriften und einer eigenen Word-Vorlage an. Auf Wunsch befüllen wir sie automatisch von Ihrer Webseite. Dokumente, Präsentationen und Word-Downloads übernehmen das Design Ihrer Organisation automatisch und bleiben bei Änderungen am Kit aktuell. Umgesetzt von Pascal.

**Space PreAudit: automatische Prüfung auf sensible Daten**
Bevor eine Datei durchsucht oder an die KI weitergegeben wird, prüft OneAI sie jetzt automatisch auf sensible Werte wie Kreditkartennummern, IBANs oder Zugangsdaten. Gefundene Werte werden vor der KI verborgen, egal ob sie über Suchergebnisse, Tool-Ergebnisse oder Workflow-Karten laufen. Im Zweifel wird blockiert, nicht durchgelassen. Das stärkt Ihre Governance-Anforderungen deutlich. Entwickelt von Mirko.

**Sprachmodus grundlegend überarbeitet**
- Der Assistent erkennt zuverlässiger, wann Sie zu sprechen aufgehört haben, und reagiert schneller.
- Während der Bearbeitung erzählt er kurz, was er gerade tut.
- Die Sprachausgabe läuft vollständig über eigene Stimmen auf europäischen Servern statt über einen US-Anbieter.
- Neu ist außerdem Live-Diktat beim Tippen.
- Uno merkt, wenn Sie nur zuhören, und liest lange Projektfragen vollständig vor.

## Sicherheit

Ein externer Penetrationstest hat mehrere Schwachstellen aufgedeckt, die wir in diesem Release geschlossen haben. Die wichtigsten Maßnahmen:

- **Space PreAudit** schützt vor der Weitergabe sensibler Werte an die KI (siehe oben).
- **.env-Dateien** werden nicht mehr durchsucht oder von der KI gelesen.
- **WebSocket-Verbindungen** übertragen das Sitzungstoken jetzt in einem Header. Chat- und Uno-Sende-Verbindungen prüfen die Anmeldung sofort.
- **Compliance-Regeln und Partnerkontakt** sind nur noch für Admins sichtbar.
- **Markdown-Export** von Dokumenten signiert nur noch Dateien der eigenen Organisation.
- **Relay-Verbindungen:** Pro Schlüssel ist nur eine aktive Verbindung möglich, ein Widerruf wirkt sofort.
- **SCIM-Token** lassen sich mit einer Übergangsfrist von 24 Stunden erneuern oder sofort ersetzen.
- **Dateien aus On-Premises-Exchange-Postfächern** gelten jetzt als externe Mail.
- **Eine wiederholte Verschiebung mit Ersetzung** löscht die Datei nicht mehr versehentlich.
- Der Abbruch einer Organisationslöschung und das Onboarding laufen jetzt race-condition-sicher.
- Mehr Arten von Zugangsdaten werden in Protokollen unkenntlich gemacht.

Besonderer Dank gilt Justus und Mirko für die schnelle und gründliche Behebung der Pentest-Funde.

## Verbesserungen

**Uno und Agenten**
- Uno plant mehrstufige Aufgaben und arbeitet mit Projekten zusammen. Umgesetzt von Santi.
- Freigaben nach dem Muster 'Ohne erneut zu fragen' gibt es jetzt auch für Datensätze und einzelne Chats.
- Die MCP-Serververwaltung wurde überarbeitet.
- Neue Chats starten automatisch mit 'Auto'.

**Wissensräume und Connectors**
- Der Datei-Explorer für Spaces ist neu gestaltet.
- Suchtreffer zeigen Datei, Datum, Space und Quelle und verlinken auf das Original.
- Sync-Verlauf und Connector-Tools sind übersichtlicher dargestellt.

**Apps und Workflows**
- Sie können eigene App-Vorlagen sichern und drei neue Starter-Apps nutzen.
- App-Code lässt sich als Dateibaum durchstöbern, und es gibt einen direkten Weg zurück zum Chat.
- Workflows laufen zuverlässiger und reagieren gezielter auf Ereignisse.
- Das Roadmap-Board lässt sich automatisch befüllen und unterstützt Markdown-Beschreibungen.

**Oberfläche und Onboarding**
- Ein einheitliches Design-System sorgt für konsistente Dialoge, Karten, Badges und Leerzustände. Activity Hub und Benachrichtigungsglocke sind neu gestaltet, die Chat-Oberfläche ist aufgeräumter.
- Die neue Startseite 'Erste Schritte' vereinfacht das Anlegen von Projekten und Spaces. Das Onboarding ist jetzt durchgängig auf Deutsch verfügbar. Oliver hat hier den Großteil der Arbeit geleistet.

**Weitere Neuerungen**
- Automatisiert versendete externe Nachrichten tragen jetzt einen KI-Hinweis.
- Neue Bildmodelle sind verfügbar, ausgemusterte Modelle werden automatisch umgestellt.
- Der oneAI Notetaker für Microsoft Teams ist eingeschränkt verfügbar.
- Für On-Premise-Installationen gibt es ein Lizenzregister und Lizenz-v3.

## Fehlerbehebungen

- Aufgaben lassen sich per Sprache zuverlässiger bestätigen.
- Einladungen machen niemanden mehr versehentlich zum Admin, und 'Fertig' schließt den Dialog sofort.
- Die KI-Anbindung ist zuverlässiger: Fehlermeldungen sind aussagekräftiger, und Mistral läuft in der EU.
- Aufnahmen werden vollständiger transkribiert.
- Uploads und Indexierung sind zuverlässiger.
- Dokument-Revisionen behalten ihr ursprüngliches Layout.
- Der Starter-Plan zeigt korrekt 14 Tage Audit-Log an.
- Falsch gemeldete Worker-Ablehnungen sind behoben. Danke an Konstantin.

## Unter der Haube

Wir haben die interne Infrastruktur modernisiert (Worker-Routing, Wiederherstellung der Vektordatenbank), Build-Konfigurationen angepasst und Abhängigkeiten aktualisiert.

## Danke

Dieses Release verdanken wir Pascal, Mirko, Oliver, Obaid, Justus, Santi und Konstantin.

*323 Commits · 3.172 geänderte Dateien*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
