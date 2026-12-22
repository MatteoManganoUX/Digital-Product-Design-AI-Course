---
title: "Note — Lezione 03 · Research Lab"
date: 2026-12-22
session_date: 2026-10-12
activity: lesson-notes
source: "Registrazione della Lezione 03 (Zoom, 12/10/2026, circa 3 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, research-lab, ricerca, index, wiki, crosslink, tag, caveman, ponytail]
status: draft
related: [../wiki/lesson-03.html, ../lessons/01-ingestion.md, 02-ingestion.md]
---

# Lezione 03 · Research Lab

Docente: Alberto Andreetto. Lezione di tipo **lab**: poca teoria (l'indice e la wiki), due plugin da installare, poi un'ora di lavoro sul proprio progetto con revisioni a schermo condiviso. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo: spiegazioni, risposte alle domande, errori ricorrenti corretti durante le revisioni.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi. Non è nelle note la pausa.*

## Come funziona un lab

- Le lezioni alternano **teoria** e **lab**. Nei lab conta anche condividere con la classe: vedere come ha fatto un altro ("io così ha funzionato") fa risparmiare tempo a tutti.
- L'obiettivo della serata: ogni fonte deve diventare un'**evidenza strutturata, confrontabile e tracciabile**. È il gap da chiudere tra "ho fatto 20 interviste e ce le ho tutte in testa" e un sistema che non dipende dalla memoria del designer (che magari quel giorno ha dormito male e un insight se lo dimentica).

## A che punto si doveva essere

- Un **research plan** (quante interviste, con quale obiettivo, su quali temi la desk research).
- Almeno **una intervista e una nota di desk research**: due file, il minimo per collegarli.
- Una struttura di cartelle (interview, desk…), e magari l'inizio di un `index.md`.
- **Non servono tante interviste.** Anche in un progetto da mezzo milione di euro se ne fanno 5–7: 40 interviste non servono a nessuno. I numeri del corso sono realistici.

## Controllare quello che produce l'AI

- Rileggere tutto quello che l'AI produce non è scontato: è un'attività nuova del nostro lavoro, quella del **controllore**.
- Pensare all'AI come a un **team che lavora per te**: nessun manager porterebbe al proprio capo una ricerca del team senza controllarla. Perché farlo con l'AI?
- Per non dover controllare una montagna di materiale, **perimetrare la richiesta**: non "fammi una desk su tutto", ma fonti scelte, limiti, cosa lasciare fuori. Alberto spesso cerca lui le fonti (es. un report dell'Unione Europea) e le dà all'AI già selezionate.

## Una nota per ogni attività

- **Nota** = il file Markdown che riassume quello che è emerso da un'attività (un'intervista, una desk su un tema, un'osservazione…).
- **Una nota per attività**: intervista 1, intervista 2, desk su un tema, desk su un altro. Come un post-it: un post-it non contiene due insight di due interviste diverse.
- **Niente riassunti a metà** ("interview report" con tutte le interviste insieme, "analisi parziale"): mescolano mele e pere e rovinano il passo successivo. Le note devono restare tutte alla pari. Se servivano per preparare le domande, vanno tolte dal data layer.
- Il flusso di una intervista:
  1. materiali **grezzi** (*raw*): trascrizione, le proprie osservazioni, le note di chi era presente, anche l'audio;
  2. si chiede all'AI di generare **la nota dell'intervista** da quei file, **usando le proprie osservazioni per guidare gli insight** ("li ho scritti io") e seguendo la struttura definita nel `plan.md`;
  3. da lì in poi si usa **solo la nota**; i grezzi restano per la tracciabilità (es. per ritrovare una citazione).
- Consiglio pratico: provare con **una** intervista, controllare la nota finché è "proprio come me la immaginavo", poi chiedere di fare tutte le altre **usando quella come modello**.
- Le proprie note scriverle direttamente nell'IDE in Markdown, non in Word: si salta un passaggio.
- Una **survey** quantitativa diventa **un solo file** con i risultati aggregati (es. "75% va in metro"), non un file per rispondente. Se le domande erano aperte e poi c'è stato un approfondimento a voce, trattare ogni persona come un'intervista.

## Nomi dei file e cartelle

- **Il nome del file deve dire cosa c'è dentro.** `R17.md` o `participant-record-03.md` non dicono niente; meglio `nome-cognome-interview.md`, `desk-european-grocery-trends.md`. Un file `desk.md` non va bene: la desk è sempre su un argomento.
- Alberto è stato netto sui codici anonimi al posto dei nomi: se hai fatto l'intervista hai raccolto il consenso, quindi puoi trattare i dati (in un progetto reale con una liberatoria che dice anche come li tratti, es. in locale con un coding agent). Anonimizzare con l'AI ha comunque un limite: per anonimizzare deve leggere i dati.
- Niente **spazi** nei nomi di file e cartelle: rendono difficili i link.
- Separare **grezzi** e **note finali** in cartelle diverse, non annidate:
  - es. `raw-docs/interview/<persona>/` (trascrizione, osservazioni, audio) e `raw-docs/interview/` per lo script delle domande;
  - es. `research-docs/` per le note finali di **tutte** le attività (non solo le interviste, quindi non chiamarla "interview").
- I file generati si possono modificare a mano: "non perdete l'uso delle dita". Cambiare un colore o cancellare una riga a mano spesso è più veloce che chiederlo all'AI.

## index.md: la mappa della ricerca

- Un file `index.md` con **una riga per ogni nota** (data, tipo, chi, argomento, stato, urgenza… le colonne le decide il progetto).
- Si aggiorna **durante** la ricerca, non alla fine: nuova intervista → nuova nota → nuova riga.
- È il **punto d'ingresso** per l'AI (la prima cosa che legge, per sapere dove cercare) e per un collega che entra nel progetto.
- **Se una nota non è nell'indice, per l'AI e per i colleghi non esiste.**
- Metterlo nella **radice** del progetto: più è in alto, più è facile che l'AI lo legga subito. Si può anche istruire l'agente a leggerlo sempre per primo.
- Ci vanno **solo le note finali**, non i grezzi (trascrizioni, screenshot, audio) né README o brief. Perché: la nota cita già le sue fonti nei metadati, quindi dall'indice si arriva alla nota e dalla nota alla trascrizione. Mettere tutto nell'indice lo farebbe esplodere di rumore.
- Nel Markdown non esiste un modo per "commentare" una parte e farla ignorare all'AI: quello che è nella knowledge base viene letto. Per evitare letture inutili si usa l'indice.
- Una mappa di tutta la cartella del progetto non serve a questo scopo; se serve (es. per un handoff) va in `AGENTS.md` o in un README.

## Dalla raccolta alla wiki

- **Wiki** = note collegate tra loro, come Wikipedia. Lo fa l'AI.
- **Crosslink**: ogni nota ha nei metadati in alto (`related`) i link alle note che parlano della stessa cosa (es. l'intervista e la desk sullo stesso tema). In alto, perché sono le prime cose da leggere: prima di leggere il contenuto voglio sapere a cosa è collegato.
- I link devono essere **leggibili da una persona**, non solo dalla macchina: una frase che dice perché le due note sono collegate.
- **Tag**: li decide il designer (sono nel `plan.md`, sono parte della metodologia di ricerca, come si farebbe anche senza AI); poi l'AI li applica. **Coerenza**: non usare due tag per la stessa cosa. Servono anche a far *scartare* una nota senza leggerla tutta; per *trovare* la nota giusta c'è l'indice.
- Far emergere le **contraddizioni**: se tutte le evidenze vanno nella stessa direzione, c'è qualcosa che non va.
- **Test dei due clic**: da una nota a caso si deve arrivare al brief o al plan in due clic. Se manca un collegamento, l'AI lo deve **segnalare**, non inventare un link: un buco vuol dire che manca un'evidenza.
- Perché tutto questo: con una query l'AI parte da un punto preciso e si muove sulle note vicine, invece di leggere tutto. **Meno token, meno tempo.**
- Non strutturare troppo (non 6.000 ore sui tag), ma nemmeno troppo poco: sistemare a posteriori 300–400 note già collegate è quasi impossibile.
- Obsidian, suggerito per vedere il grafo dei collegamenti tra le note.
- Questo ambiente non finisce con la ricerca: ci entrano anche le riunioni col cliente, poi i test. Non è più una sequenza di fasi a silos.

## I due prompt di esempio

Alberto ha condiviso due prompt (sono nella wiki del corso). Sono **generici**: vanno adattati alla propria struttura di cartelle, "come un accessorio universale per l'auto, che va male su tutte le auto". Cosa vale la pena copiare:

- **Prompt per l'indice**: descrive la struttura del repository; una riga per file nel formato scelto; niente riassunti, commenti o interpretazioni; ordine per data; **non inventare** (se un campo manca, scrivere che manca); alla fine segnalare i file non leggibili o con metadati incoerenti.
- **Prompt per la wiki**: leggere prima la lista dei tag nel `plan.md` e usarla come unico vocabolario; aggiungere i `related` con una frase leggibile; unificare i sinonimi; marcare le contraddizioni con un tag; collegare per **evidenza**, non per somiglianza di scrittura; test dei due clic; lista finale delle contraddizioni.
- Dare sempre **esempi** all'AI: funziona molto meglio.
- Il prompt stesso era scritto come una nota (con metadati in alto), per coerenza con il resto.

## Plugin: Caveman e Ponytail

- **Caveman** (skill; esiste anche un proxy, non necessario): fa rispondere l'AI "come un cavernicolo", tagliando le frasi di cortesia. Risparmio citato: circa un terzo dei token in uscita. Livelli più spinti arrivano a rispondere in cinese (un ideogramma = un token): non usarli. Si attiva con `caveman on`, si spegne con `stop caveman`.
- **Ponytail**: l'AI ragiona come "lo sviluppatore senior più pigro della stanza". Prima di scrivere codice guarda cosa esiste già e lo riusa: così due bottoni chiesti in due sessioni non escono diversi. Meno codice scritto.
- Installazione: Caveman dal terminale, Ponytail dalla chat dell'agente (come plugin); si può fare anche tutto dall'IDE. I link sono nella wiki.
- Problemi incontrati e soluzioni:
  - **leggere quello che risponde l'AI**: spesso dice già cosa fare (riavviare l'estensione, aprire una nuova conversazione);
  - se manca **Node.js**, installarlo;
  - attenzione al **file selezionato** nella chat: il comando viene applicato a quel file;
  - in un IDE diverso da VS Code (es. Orbital) alcuni comandi possono non funzionare;
  - se non si riesce, chiedere all'agente stesso di installare il plugin, incollando il link del repository o il messaggio di errore.
- Non essere gentili con l'AI ("per favore"): sono token sprecati.

## Tutor

- Correzione rispetto alla prima lezione: le call con il tutor durano **mezz'ora**, non un'ora. Preferibilmente il mercoledì, ma ci si può accordare.

## Compiti per la lezione successiva

- Completare le attività di ricerca mancanti: materiali grezzi e **una nota per attività** nella cartella delle note finali.
- `index.md` completo, note collegate tra loro, contraddizioni e gap documentati.
- Le contraddizioni le risolve il designer, non l'AI: tra un'intervista fatta di corsa e un report su un campione enorme, probabilmente vince il report. Se non si chiede di farle emergere, l'AI cercherà di risolverle da sola, facendo danni.
- Espandere la ricerca guidata dall'AI (più desk: competitive analysis, trend…). Per un progetto del corso è meglio andare **in orizzontale**: due interviste, due desk, una competitive, una sui trend, piuttosto che 65 interviste e nient'altro.
- **Non** analizzare ancora: la sintesi è la lezione successiva.
- La bibliografia della wiki ha una sezione *design research* (come fare un'intervista, come scrivere un research plan) e i materiali scritti da Edoardo Torda, il secondo docente.
