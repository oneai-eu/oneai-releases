# OneAI v2026.12.31 — Agente browser con conferme, listino 2027 e Corporate Design

**Release Date:** 2027-01-01

Con questa release OneAI si arricchisce di un agente browser con conferma di sicurezza, del listino prezzi 2027, di kit di Corporate Design e di un controllo automatico dei dati sensibili. Abbiamo inoltre rinnovato da cima a fondo la modalità vocale e chiuso diverse vulnerabilità emerse da un penetration test esterno.

## Novità principali

**L'agente IA naviga sul web e chiede conferma prima dei passaggi irreversibili**
L'assistente può ora controllare una vera sessione del browser per conto vostro e mostrarla in tempo reale in un pannello laterale. Prima di compiere un'azione definitiva, come pagare, ordinare, inviare, firmare, pubblicare o eliminare, chiede la vostra conferma. Se desiderate approvare un'azione ricorrente, potete disattivare la richiesta per un singolo pulsante su un singolo sito web fino al termine della sessione. Grazie a Pascal, mantenete il controllo in ogni momento.

**Listino prezzi 2027 e nuovi tipi di licenza: Standard, Light, Max e Ospite**
Il nuovo listino si applica ai clienti che sottoscrivono a partire dal 2027. Le organizzazioni esistenti restano sul listino attuale.
- I team scelgono tra licenze **Standard**, **Light** e **Max**.
- Ogni cinque licenze a pagamento ricevete **una licenza ospite gratuita**.
- Le licenze Standard possono creare workflow, agenti, app e dataset senza limiti.
- I clienti Team e Gateway possono ora essere fatturati annualmente, e il cambio di piano avviene direttamente nell'app.
- Il componente aggiuntivo pacchetto pagine è stato dismesso.

Obaid ha realizzato l'intera implementazione di prezzi e licenze.

**Kit di Corporate Design**
Create kit con colori, logo, font e un vostro modello Word. Su richiesta possiamo compilarli automaticamente a partire dal vostro sito web. Documenti, presentazioni e download Word adottano automaticamente il design della vostra organizzazione e restano aggiornati quando il kit cambia. Realizzato da Pascal.

**Space PreAudit: controllo automatico dei dati sensibili**
Prima che un file venga analizzato o trasmesso all'IA, OneAI lo controlla ora automaticamente alla ricerca di valori sensibili come numeri di carta di credito, IBAN o credenziali. I valori rilevati vengono nascosti all'IA, sia che passino attraverso risultati di ricerca, risultati di strumenti o schede di workflow. In caso di dubbio, il sistema blocca anziché lasciar passare i dati. Questo rafforza in modo significativo i vostri requisiti di governance. Sviluppato da Mirko.

**Modalità vocale completamente rinnovata**
- L'assistente riconosce con maggiore affidabilità quando avete finito di parlare e risponde più velocemente.
- Durante l'elaborazione, racconta brevemente cosa sta facendo.
- La sintesi vocale funziona ora interamente con voci proprie su server europei, anziché tramite un fornitore statunitense.
- Novità anche la dettatura dal vivo durante la digitazione.
- Uno si accorge quando state solo ascoltando e legge ad alta voce per intero le domande lunghe dei progetti.

## Sicurezza

Un penetration test esterno ha individuato diverse vulnerabilità, tutte chiuse in questa release. Le misure più importanti:

- **Space PreAudit** impedisce che valori sensibili raggiungano l'IA (vedi sopra).
- **I file .env** non vengono più analizzati né letti dall'IA.
- **Le connessioni WebSocket** trasmettono ora il token di sessione in un header. Le connessioni di invio di chat e Uno verificano subito l'autenticazione.
- **Le regole di compliance e i contatti dei partner** sono visibili solo agli admin.
- **L'esportazione Markdown** dei documenti firma solo i file della propria organizzazione.
- **Connessioni Relay:** è consentita una sola connessione attiva per chiave e la revoca ha effetto immediato.
- **I token SCIM** possono essere ruotati con un periodo di tolleranza di 24 ore oppure sostituiti immediatamente.
- **I file provenienti da caselle Exchange on-premises** sono ora trattati come posta esterna.
- **Le operazioni ripetute di spostamento con sostituzione** non eliminano più il file per errore.
- L'annullamento dell'eliminazione di un'organizzazione e l'onboarding sono ora protetti dalle race condition.
- Più tipi di credenziali vengono oscurati nei log.

Un ringraziamento speciale a Justus e Mirko per la rapida e accurata risoluzione dei risultati del pentest.

## Miglioramenti

**Uno e agenti**
- Uno pianifica attività in più fasi e collabora con i progetti. Realizzato da Santi.
- Le approvazioni «Non chiedere più» sono ora disponibili anche per i dataset e le singole chat.
- La gestione dei server MCP è stata rinnovata.
- Le nuove chat iniziano ora di default con «Auto».

**Knowledge Spaces e Connectors**
- L'esplora file per gli Spaces è stato ridisegnato.
- I risultati di ricerca mostrano file, data, Space e fonte, con un link all'originale.
- La cronologia di sincronizzazione e gli strumenti dei Connectors sono presentati in modo più chiaro.

**App e workflow**
- Potete salvare i vostri modelli di app e utilizzare tre nuove app iniziali.
- Il codice delle app può essere sfogliato come albero di file, con un accesso diretto per tornare alla chat.
- I workflow funzionano in modo più affidabile e reagiscono con maggiore precisione agli eventi.
- La board della roadmap può essere compilata automaticamente e supporta descrizioni in Markdown.

**Interfaccia e onboarding**
- Un design system unificato garantisce finestre di dialogo, schede, badge e stati vuoti coerenti. L'Activity Hub e la campanella delle notifiche sono stati ridisegnati, e l'interfaccia della chat è più ordinata.
- La nuova home page «Primi passi» semplifica la creazione di progetti e Spaces. L'onboarding è ora disponibile interamente in tedesco. Oliver ha svolto la maggior parte di questo lavoro.

**Altre novità**
- I messaggi esterni inviati automaticamente riportano ora un'informativa sull'uso dell'IA.
- Sono disponibili nuovi modelli di immagini e i modelli dismessi vengono migrati automaticamente.
- Il oneAI Notetaker per Microsoft Teams è disponibile in rilascio limitato.
- Per le installazioni on-premise sono disponibili un registro delle licenze e la Licenza v3.

## Correzioni di bug

- La conferma delle attività tramite voce è ora più affidabile.
- Gli inviti non rendono più qualcuno admin per errore e «Fatto» chiude subito la finestra di dialogo.
- La connettività con l'IA è più affidabile: i messaggi di errore sono più chiari e Mistral funziona nell'UE.
- Le registrazioni vengono trascritte in modo più completo.
- Upload e indicizzazione sono più affidabili.
- Le revisioni dei documenti mantengono il layout originale.
- Il piano Starter mostra ora correttamente 14 giorni di audit log.
- I rifiuti dei worker segnalati in modo errato sono stati risolti. Grazie a Konstantin.

## Sotto il cofano

Abbiamo modernizzato l'infrastruttura interna (routing dei worker, ripristino del database vettoriale), adattato la configurazione di build e aggiornato le dipendenze.

## Grazie

Questa release è stata resa possibile da Pascal, Mirko, Oliver, Obaid, Justus, Santi e Konstantin.

*323 commit · 3.172 file modificati*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
