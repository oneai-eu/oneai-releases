# OneAI v2026.12.13 — Gli agenti diventano workflow

**Release Date:** 2026-12-13

## Novità principali

**Gli agenti si trasferiscono nei nuovi Workflow**

I vostri agenti ora vengono eseguiti in workflow, un canvas visuale con trigger, passaggi, sotto-agenti, approvazioni e cronologia delle versioni. I workflow possono essere avviati tramite una pianificazione, un file, un'e-mail, un messaggio in chat o un webhook. Tra i passaggi finali sono disponibili l'invio di un'e-mail, il salvataggio in un Knowledge Space, la creazione di un file, l'impostazione di variabili e le condizioni se/allora. Grazie alla cronologia delle versioni, ogni modifica è tracciabile e può essere ripristinata.

Gli agenti esistenti sono stati convertiti automaticamente in workflow. Partono **disattivati**, così potete esaminarli con calma e attivarli in modo consapevole. Un grande ringraziamento a Oliver, che ha guidato questa riprogettazione.

**Una piattaforma dedicata di licenze e fatturazione per on-premise e partner**

Le installazioni OneAI self-hosted ora funzionano interamente con una propria licenza anziché tramite Stripe. La pagina dell'abbonamento, i limiti dei membri e i casi di supporto mostrano la licenza invece dei prezzi SaaS. I partner possono gestire direttamente nel proprio portale contratti annuali, tipi di postazione ed eliminazioni pianificate di organizzazioni. Mirko ha avuto un ruolo determinante nella realizzazione di questa piattaforma.

**Documenti e video fino a 500 MB, ora ricercabili**

PDF, file Office e video fino a 500 MB vengono ora elaborati e resi ricercabili. Questo vale sia per i caricamenti diretti sia per i file provenienti da fonti collegate come OneDrive o Google Drive. Grazie a Justus, ora è possibile utilizzare nei Knowledge Spaces anche documenti molto voluminosi.

**Voce sui nostri server in Germania**

Il riconoscimento vocale ora funziona con il modello Whisper di OneAI tramite il gateway oneStack in Germania, per file audio fino a 49 MB. La sintesi vocale utilizza voci proprie in tedesco, inglese, francese, spagnolo e italiano. Non c'è più alcun passaggio intermedio tramite OpenAI. Grazie a Pascal per aver realizzato questo cambiamento.

## Modifiche importanti (Breaking Changes)

Questa release include diverse modifiche che richiedono la vostra attenzione:

- **Gli agenti autonomi non esistono più.** Tutti gli agenti esistenti della vostra organizzazione sono stati convertiti automaticamente in workflow e assegnati ai rispettivi creatori. I nuovi workflow sono inizialmente disattivati. **Vi preghiamo di verificare i vostri workflow e di attivarli in modo consapevole** prima di fare affidamento su automazioni pianificate o basate su eventi.
- **L'impostazione AGENTS_V2_ENABLED è stata rimossa.** Non ha più alcun effetto e può essere eliminata dalla vostra configurazione.
- **Le installazioni on-premise ignorano le impostazioni STRIPE_*.** La fatturazione avviene esclusivamente tramite la licenza. Inserite la vostra licenza nella nuova pagina «Licenza e attivazione». Senza una licenza valida, l'installazione si avvia in modalità di configurazione invece di rifiutarsi di partire.

In totale, questa release contiene 8 breaking change. Il nostro team di supporto è lieto di aiutarvi per qualsiasi domanda sulla migrazione.

## Sicurezza

**I pattern di compliance rilevano molto di più**

I pattern Audit e Redact ora offrono una protezione molto più ampia:

- Proteggono anche le **chiamate API dirette**, le descrizioni degli strumenti e le sequenze di arresto.
- Vengono rilevati i valori suddivisi su più parti di un messaggio.
- Le corrispondenze sovrapposte vengono trattate come un unico insieme.
- I valori vengono individuati anche in grafie alternative, ad esempio quando sono mascherati con caratteri speciali o legature.
- I pattern predefiniti inclusi ora rilevano in modo affidabile password, numeri di telefono internazionali, nonché numeri di carta e IBAN, comprese le somme di controllo.

Questi miglioramenti sono opera di Mirko. In totale, la release contiene 4 correzioni di sicurezza.

## Miglioramenti

- **Connectors:** affidabilità notevolmente migliorata per le integrazioni con OneDrive, Google Drive e SharePoint.
- **Chat:** vari miglioramenti all'interfaccia utente.
- **Fatturazione e quote:** gestione più coerente su tutti i piani.

## Sotto il cofano

L'elaborazione dei documenti ora funziona come pipeline di streaming e legge i file archiviati direttamente dall'object storage. Anche tutti i frammenti di documento elaborati vengono salvati lì, in modo che l'indice di ricerca possa essere ricostruito da essi in qualsiasi momento.

## Grazie al team

Un sincero ringraziamento a Mirko, Oliver, Pascal, Obaid, Justus e Santi per questa release così ricca.

---
*472 commit · 3.705 file modificati · 6 contributor*

---
*This changelog was generated automatically by the OneAI Changelog Pipeline.*
