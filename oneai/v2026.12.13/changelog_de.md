# OneAI v2026.12.13 — Agenten werden zu Workflows

**Release Date:** 2026-12-13

## Highlights

**Agenten ziehen in die neuen Workflows um**

Ihre Agenten laufen ab sofort in Workflows, einem visuellen Canvas mit Triggern, Teilschritten, Unteragenten, Freigaben und Versionsverlauf. Workflows lassen sich per Zeitplan, Datei, E-Mail, Chat oder Webhook starten. Als Abschlussschritte stehen unter anderem E-Mail-Versand, Speichern in einem Wissensraum, Datei erstellen, Variablen setzen und Wenn-dann-Bedingungen zur Verfügung. Änderungen sind dank Versionsverlauf jederzeit nachvollziehbar und lassen sich wiederherstellen.

Bestehende Agenten wurden automatisch in Workflows umgewandelt. Sie starten zunächst **deaktiviert**, damit Sie sie in Ruhe prüfen und bewusst aktivieren können. Ein großer Dank geht an Oliver, der diesen Umbau verantwortet hat.

**Eigene Lizenz- und Abrechnungsplattform für On-Premise und Partner**

Selbstgehostete OneAI-Installationen laufen jetzt vollständig über eine eigene Lizenz statt über Stripe. Abo-Seite, Mitgliederlimits und Supportfälle zeigen die Lizenz statt SaaS-Preisen. Partner können Jahresverträge, Sitzplatztypen und geplante Organisations-Löschungen direkt in ihrem Portal verwalten. Mirko hat diese Plattform maßgeblich aufgebaut.

**Dokumente und Videos bis 500 MB durchsuchbar**

PDFs, Office-Dateien und Videos werden jetzt bis zu einer Größe von 500 MB verarbeitet und durchsuchbar gemacht. Das gilt für den direkten Upload ebenso wie für Dateien aus angebundenen Quellen wie OneDrive oder Google Drive. Dank Justus lassen sich damit auch sehr umfangreiche Dokumente in Wissensräumen nutzen.

**Sprache auf eigenen deutschen Servern**

Die Spracherkennung läuft jetzt über das eigene Whisper-Modell von OneAI auf dem oneStack-Gateway in Deutschland, für Audiodateien bis 49 MB. Die Sprachausgabe nutzt eigene Stimmen für Deutsch, Englisch, Französisch, Spanisch und Italienisch. Es gibt dafür keinen Umweg mehr über OpenAI. Danke an Pascal für diese Umstellung.

## Wichtige Änderungen (Breaking Changes)

Dieses Release enthält mehrere Änderungen, die Ihre Aufmerksamkeit erfordern:

- **Eigenständige Agenten entfallen.** Alle bestehenden Agenten Ihrer Organisation wurden automatisch in Workflows umgewandelt und dem jeweiligen Ersteller zugeordnet. Die neuen Workflows sind zunächst ausgeschaltet. **Bitte prüfen Sie Ihre Workflows und aktivieren Sie diese gezielt**, bevor Sie sich auf zeitgesteuerte oder ereignisbasierte Abläufe verlassen.
- **Die Einstellung AGENTS_V2_ENABLED wurde entfernt.** Sie hat keine Wirkung mehr und kann aus Ihrer Konfiguration gelöscht werden.
- **On-Premise-Installationen ignorieren STRIPE_*-Einstellungen.** Die Abrechnung erfolgt ausschließlich über die Lizenz. Bitte hinterlegen Sie Ihre Lizenz auf der neuen Seite „Lizenz & Aktivierung“. Ohne gültige Lizenz startet die Installation im Einrichtungsmodus, statt den Start zu verweigern.

Insgesamt enthält dieses Release 8 Breaking Changes. Bei Fragen zur Migration unterstützt Sie unser Support-Team gerne.

## Sicherheit

**Compliance-Muster erkennen deutlich mehr**

Audit- und Redact-Muster sind jetzt umfassender wirksam:

- Sie schützen auch **direkte API-Aufrufe**, Tool-Beschreibungen und Stoppsequenzen.
- Werte, die über mehrere Nachrichtenteile verteilt sind, werden erkannt.
- Überlappende Treffer werden als Ganzes behandelt.
- Werte werden auch in anderen Schreibweisen gefunden, etwa wenn sie mit Sonderzeichen oder Ligaturen getarnt sind.
- Die mitgelieferten Standardmuster erkennen jetzt zuverlässig Passwörter, internationale Telefonnummern sowie Kartennummern und IBANs inklusive Prüfsummen.

Diese Verbesserungen gehen auf Mirko zurück. Insgesamt enthält das Release 4 Sicherheitskorrekturen.

## Verbesserungen

- **Connectors:** Spürbar höhere Zuverlässigkeit bei der Anbindung von OneDrive, Google Drive und SharePoint.
- **Chat:** Verschiedene Verbesserungen an der Benutzeroberfläche.
- **Abrechnung und Kontingente:** Konsistentere Handhabung über alle Pläne hinweg.

## Unter der Haube

Die Dokumentenverarbeitung arbeitet jetzt als Streaming-Pipeline und liest gespeicherte Dateien direkt aus dem Objektspeicher. Alle verarbeiteten Dokumentabschnitte werden zusätzlich dort abgelegt, sodass der Suchindex jederzeit daraus neu aufgebaut werden kann.

## Danke an das Team

Ein herzlicher Dank an Mirko, Oliver, Pascal, Obaid, Justus und Santi für dieses umfangreiche Release.

---
*472 Commits · 3.705 geänderte Dateien · 6 Contributors*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
