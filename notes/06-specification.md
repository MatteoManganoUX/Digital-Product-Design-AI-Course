---
title: "Note — Lezione 06 · Specification"
date: 2026-12-22
session_date: 2026-11-02
activity: lesson-notes
source: "Registrazione della Lezione 06 (Zoom, 02/11/2026, circa 3 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, specification, spec, user-story, knowledge-base, tracciabilita, git, prompt]
status: draft
related: [../wiki/lesson-06.html, ../lessons/03-specification.md, 05-ideation-lab.md]
---

# Lezione 06 · Specification

Docente: Edoardo Torda, alla sua prima lezione dopo le cinque di Alberto. Prima parte di discussione: cos'è una specifica, cosa non ci deve stare, come aggiornare la knowledge base, perché fare commit spesso. Dopo la pausa, in pratica: ognuno scrive il proprio file di istruzioni per generare le specifiche e poi lo lancia, con revisioni a schermo condiviso. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo: esempi, risposte alle domande, errori corretti durante le revisioni.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi. Non sono nelle note la pausa e l'attesa iniziale, dove la trascrizione automatica è illeggibile.*

## L'idea della lezione

- Il metodo **non scardina il processo di design classico**: quello che si è fatto finora è desk research, con l'obiettivo di migliorare l'output.
- Prima la conoscenza finiva in strumenti di **presentazione** (slide, PDF, Miro) usati come se fossero **archivi**: nessuno trovava più niente, e il legame tra un dato e la decisione presa si perdeva ("l'abbiamo capito dalla ricerca, più o meno"). Ora il dato resta nella knowledge base e serve davvero a fare la UI.
- La specifica è il **culmine della ricerca**: la base su cui il designer prende le decisioni di design, lo sviluppatore quelle di sviluppo e il modello costruisce il suo contesto. "Letteralmente la parte più importante di tutto il processo."
- Il nome viene da qui: esiste già lo **spec driven development** nello sviluppo. Il corso prende gli approcci che funzionano con l'AI e li applica al design.

## Niente template obbligatori

Il tema che ha attraversato tutta la lezione:
- Non esiste un template unico. È importante capire la **logica** dietro un file; poi ognuno plasma la propria knowledge base: aggiungere, togliere, modificare.
- Più che una libreria di prompt conta **saper spiegare per iscritto** cosa vuoi ottenere. Non è banale: finora il lavoro del designer era visivo, e quell'istinto che ti fa disegnare non è facile da mettere in parole.
- Il processo è **iterativo**: scrivi, leggi quello che torna, capisci cosa manca, integri. Non serve fare tutto in un colpo.
- Libertà sì, ma con buon senso: se ognuno mette i file dove gli pare senza capire i concetti, il progetto diventa ingestibile. "Fate pace con i concetti e potrete fare come vi pare, bene."

**Lingua:**
- Knowledge base **in inglese** (lingua più comune, pronta per un progetto internazionale).
- I **prompt si possono scrivere in italiano**: i modelli capiscono bene qualunque lingua.
- Però nel prompt va sempre scritto che l'**output** deve essere in inglese e dove salvarlo, altrimenti il modello continua in italiano e la knowledge base diventa metà e metà.
- Curiosità: la lingua più efficiente in token sarebbe il cinese (un ideogramma, un concetto).

## Cos'è una specifica

- **Detta brutta**: sono i prompt che useremo per farci costruire il prototipo.
- **Detta meglio**: il testo che contiene intento, feature, user story e tutti i dati necessari per descrivere **una funzionalità** del prodotto, con la catena tracciata (da quali user story, quindi da quali feature, touchpoint, utenti).
- È come un **wireframe**, il libretto delle istruzioni del mobile IKEA: descrive **come funziona**, non com'è fatto.
- **Cosa non ci deve stare:**
  - dettagli tecnici e tecnologie (framework, linguaggi): quelli arrivano nella fase di **Scaffolding**, la lezione successiva;
  - stile, mood, look and feel.
- Va **scritto esplicitamente** nel prompt di non specificare la tecnologia. Altrimenti il modello chiede se lo vuoi in React o Angular, oppure, peggio, parte e sceglie lui.
- Il prototipo, più avanti, sarà in semplice **HTML, CSS e JavaScript**: agnostico rispetto ai framework, comprensibile da chi non sviluppa e riutilizzabile da un progetto in Angular, React o altro.
- **Anatomia** (riprende la user story): **attore** (chi compie l'azione, è contesto utile per il modello), **azione** (cosa fa), **risposta** (cosa ottiene).
- **Una specifica non è una storia.** Il modello legge **tutte** le user story e raggruppa quelle affini. Si chiude un cerchio: la feature era stata spezzata in tante user story, ora più user story tornano in un unico contenitore.
  - Possono unirsi anche user story di feature diverse. Esempio: invece di una specifica "onboarding", una specifica "wizard / flussi guidati" usata per onboarding, tutorial e personalizzazione.
- **Le user story sono la cosa più preziosa** che abbiamo: capitalizzano tutta la ricerca precedente (utenti, feature, touchpoint). Il resto della knowledge base resta come contesto ("sappi che c'è, vattela a leggere"), ma la direttiva potrebbe essere secca: leggi le user story, raggruppale se serve, crea le specifiche.
- **Si parte da tutte le user story**, non solo da quelle del concept scelto: chi ci dice che non si è perso qualcosa di valore, magari una feature minore? Il modello fa un ultimo grande filtro e il designer lo valida. Le user story che non servono si **cancellano**: se esistono, il prodotto deve fare quella cosa.
- Il modello **scrive** le specifiche, il designer fa **review**: rilegge, certifica, aggiunge esperienza e intuizione dove mancano. Non serve inventarsi a tutti i costi qualcosa a mano: se la ricerca è fatta bene, nelle specifiche c'è già tutto. La knowledge base serve proprio a **rendere il modello indipendente**.
- Il front-end HTML della ricerca (Lezione 04) **non serve al modello**: è fatto per le persone, per comunicare la ricerca. È una presentazione, la knowledge base resta la fonte.

## Parlare con chi sviluppa

- Proprio perché non sono tecniche e contengono la logica del prodotto, le specifiche possono servire **anche agli sviluppatori**.
- È il momento giusto per chiedere allo sviluppo se ha bisogno di diciture, tag, formattazioni particolari. Esempio: un ID univoco per ogni specifica nei metadati, da usare per le epiche nel gestionale dello sviluppo.
- Così si esce dall'"agile mascherato" che in realtà è un waterfall (prima disegno, poi qualcuno sviluppa) e si lavora tutti sulla stessa base dati, senza rifare le cose venti volte.

## Aggiornare la knowledge base

La domanda nata in aula: il cliente cambia qualcosa (grande o piccolo), come si aggiorna tutto?
- La base è comune: si chiede al modello di aggiornare **prima la knowledge base** (i file markdown), **poi** l'eventuale HTML per le persone, che si rilegge la knowledge base e integra quello che manca.
- Chiedere "prendi il delta delle cose fatte in questa conversazione" non funziona bene (allucina o dimentica). Meglio indicare i file precisi con **@nome-file** / **@nome-cartella**.
- Un flusso possibile:
  - le richieste del cliente vanno in una cartella di ingresso (inbox, new-data...);
  - sempre in formato testuale: un PDF si trasforma in `.md`, così il modello lo legge meglio;
  - poi un prompt: "integra @file nella knowledge base in @cartella".
- Se non basta, in un'altra conversazione: "creami un prompt per aggiornare la knowledge base ogni volta che il cliente mi dà un'informazione, tenendo conto della sua struttura". Il risultato si salva come `ingestion.md` e da lì basta un prompt di una riga: "prendi questo file, mettilo lì, seguendo `ingestion.md`".
- È lo stesso concetto delle **skill** di Claude: istruzioni salvate in file, richiamate quando servono.
- Tenere uno storico delle modifiche del cliente si può aggiungere come anello della catena.
- **Richieste granulari**: un mega prompt "aggiorna questo, poi quello, poi l'HTML, poi fammi il caffè" consuma risorse inutili e, se una parte va male, devi buttare anche quelle andate bene.

## Commit e push, spesso

- "Fare commit e push è gratis: abusatene." Più lo storico è granulare, più si può tornare a un momento preciso. Un commit a settimana è "la roulette russa".
- Il flusso di Edoardo: un prompt per un compito, controllo, se va bene subito commit e push; se va male, "scarta modifiche" e si riprova con un prompt migliore. Esempio: prima la documentazione (commit), poi l'HTML (commit), non tutto insieme.
- Lo storico di Git dice chi ha fatto cosa e quando: se qualcuno chiede "perché il logo è diventato rosso?", la risposta è lì. Dimostrazione dal vivo sul repository delle slide del corso, che i docenti aggiornano con lo stesso processo.
- L'**index** è il primo file che il modello legge per capire dove andare.

## Struttura della knowledge base

- **Non esiste una struttura madre obbligatoria**, come non esiste un solo modo di fare design (l'Atomic Design non è l'unico).
- Riferimento consigliato: la **LLM Wiki di Andrej Karpathy**. Una cartella di ingresso (inbox o raw-data) per tutto il materiale grezzo, poi cartelle che si popolano con l'ingestion (index, note, articoli...). Durante l'ingestion **decide il modello**: il bello è vedere connessioni a cui non avevi pensato.
- Il nome delle cartelle conta meno del **perché**: "inbox" va spiegato, "raw-data" è più parlante per chi arriva.
- Un file di istruzioni (es. `agent.md`) spiega cosa fa ogni cartella. La regola di Edoardo: dopo l'ingestion, i file grezzi si **spostano in un archivio** e la inbox resta vuota. Così sai che quello che c'è dentro non è ancora stato processato, e il modello non rilegge tutto a ogni ingestion, consumando sempre più crediti.
- Per chi entra nel progetto non basta una struttura: serve un **README** che riassuma processi e strutture (e, se è troppo complesso, un HTML generato dal README).
- L'AI fa la parte pratica; la volontà di rendere il progetto spiegabile, la governance e la responsabilità delle scelte restano del designer.
- Edoardo ha mostrato **Orbital**, una versione modificata di VS Code costruita da lui (scaricabile da specdriven.design): oltre ai propri template ci si può costruire i propri strumenti. Per esempio un grafo dei collegamenti tra i file, simile a Obsidian, e un comando che inizializza la knowledge base.

## L'esercizio: il file di istruzioni per le specifiche

Invece di generare subito le specifiche, ognuno si crea **il proprio template**.

**1. Elencare cosa devono contenere le specifiche:**
- i riferimenti a tutta la ricerca (user story, feature, HMW, personas, concept...);
- la **logica di funzionamento** del prodotto;
- **nessun riferimento a tecnologie**;
- la loro destinazione: sono **prompt di integrazione** per il prototipo;
- **un file per specifica**, perché ognuna verrà lanciata come prompt, con un commit dopo ogni risultato sensato.

**2. Prompt in italiano:** "genera un file `.md` di istruzioni da usare per generare le specifiche; le specifiche devono seguire queste direttive:" e poi la lista. Si chiedono le **regole**, non ancora le specifiche.

**3. Correzioni emerse dalle revisioni:**
- **Le user story le sceglie il modello**, non il designer. Il modello vede relazioni che noi non vediamo, anche tecniche. Va scritto nelle istruzioni.
- **Più user story possono concorrere a una specifica.** "Una feature, una specifica" non è corretto: il modello deve leggere le user story, che sono più dettagliate.
- **Il file di istruzioni non deve contenere riferimenti al progetto.** Dovresti poterlo salvare sul computer e riusarlo in tutti i progetti futuri. Se dentro si parla della tua app, non è un template.
- **Il file stesso è l'istruzione**, non un contenitore con un prompt da copiare e incollare. Il prompt successivo diventa di una riga: "crea le specifiche seguendo le istruzioni in @istruzioni-specifiche.md".
- Il file di istruzioni **va scritto in inglese**, come il resto della knowledge base.
- Un errore tipico: chiedere "un template che contenga i riferimenti della mia knowledge base". Non è l'obiettivo: qui si descrive **come** devono essere le specifiche, a prescindere dal contenuto.
- Il file di istruzioni **non va nella knowledge base**: non contiene conoscenza del progetto, è un'istruzione per il modello (es. una cartella `instructions`). Le **specifiche** invece sì, perché parlano del progetto (cartella `specs`, `prompt` o come si preferisce).
- Si può scrivere nelle istruzioni anche **dove** creare le specifiche, così non serve ripeterlo nel prompt.
- **La prima specifica è di foundation**: racconta il progetto e getta le basi del prototipo. Dalla seconda in poi si descrivono le singole parti ("cose", non pagine: possono essere un pezzo di pagina o più pagine).
- Non serve preoccuparsi di quante specifiche usciranno: al massimo una per user story, quasi sempre meno perché vengono raggruppate.
- Per avere specifiche uniformi basta usare lo stesso file di istruzioni. Per essere ancora più sicuri, aggiungere un esempio di template.
- Metadati come titolo e data non migliorano il prototipo, ma sono altra tracciabilità: si possono tenere. Gli indispensabili sono **le user story usate** e **la descrizione** di cosa fare. Un campo di confidenza o priorità può servire per un backlog.

**4. Quale modello:**
- per scrivere il template basta un modello più leggero (Sonnet): costa meno crediti ed è più veloce;
- per generare le specifiche meglio uno più potente (Opus), perché lì serve intelligenza.

**5. Lanciare:** "crea le specifiche del progetto nella cartella X seguendo le istruzioni in @file", poi si leggono. Con pochi file si leggono tutti; con progetti enormi, a campione.

## Il progetto reale mostrato da Edoardo

Un progetto per una gara, descritto in modo generico:
- **Feature**: un file per ognuna, solo nome e cosa deve fare.
- **User story**: un file per ognuna, con titolo, touchpoint, profilo utente e feature di riferimento. Più user story descrivono insieme una feature (per esempio "onboarding in tre scelte" e "consenso granulare" fanno parte della stessa feature).
- **Specifiche** (lì chiamate prompt per pragmatismo): una di setup/foundation da eseguire prima di tutte, poi una per ogni parte. Ognuna dice quali user story usa e descrive cosa deve succedere ("all'apertura l'operatore deve vedere subito una panoramica..."), senza dire come farlo né con che stile.
- La catena arriva fino al **brief**: specifica → user story → feature → requisiti del bando. A chiunque chieda "perché la dashboard fa questo?" si risponde ricostruendo tutta la catena.

## Compiti per la lezione successiva

- **Spacchettare le user story**: se sono tutte in un unico `user-stories.md`, chiedere al modello di creare un file per ogni user story, senza buttare niente. Così si possono citare una per una. E il modello, per trovare quelle sull'onboarding, legge solo i titoli e apre pochi file invece di un file gigante: meno finestra di contesto, meno crediti. È il concetto della LLM Wiki: tanti file piccoli più un indice.
- Se mancano i collegamenti alle fonti, chiedere al modello di rielaborare i file tenendo conto delle fonti da cui erano nati.
- **Rifinire il file di istruzioni** e lanciarlo.
- Arrivare alla lezione con la cartella delle specifiche: un file per specifica, ognuno un prompt che spiega cosa deve fare il prodotto ("stai costruendo un prototipo front-end; questa app si apre con la mappa...").
- Nella lezione successiva (Scaffolding) si prepara l'ambiente e si lanciano le specifiche una per una, fino ad avere un wireframe funzionale di tutto quello che è uscito dalla ricerca.
