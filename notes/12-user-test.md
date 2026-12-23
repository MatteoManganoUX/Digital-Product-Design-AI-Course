---
title: "Note — Lezione 12 · User test e Handoff"
date: 2026-12-23
session_date: 2026-12-14
activity: lesson-notes
source: "Registrazione della Lezione 12 (Zoom, circa 2 h 45; il file è datato 12/12/2026), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, validation, user-test, agent-test, spec-check, script, report, backlog, severity, presentazione]
status: draft
related: [../wiki/lesson-12.html, ../lessons/08-consolidation.md, ../lessons/09-validation.md, 11-refinement-lab.md]
---

# Lezione 12 · User test e Handoff

Docente: Alberto Andreetto. Lezione pratica in quattro tempi: scrivere lo script del test, farsi testare il prototipo da un compagno, ripetere lo stesso test con un agente, ricavare report e backlog. La registrazione parte a lezione già iniziata (dalla spiegazione dello spec check), quindi l'introduzione non c'è. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi, e così i nomi dei servizi reali. Non sono nelle note le chiacchiere fuori tema e i tratti di lavoro individuale, dove la trascrizione automatica ha prodotto solo frasi ripetute.*

## Spec check e user test

- **Spec check**: il prototipo fa quello che dicono user story e specifiche? Se una user story chiede una ricerca e il prototipo non la permette, il test è già fallito. Sembra ovvio, ma in un prodotto vero con duecento o trecento requisiti nessuno se li ricorda tutti. Trova le cose **mancanti o rotte**.
- **User test**: qualcuno, senza aiuto, riesce a fare quello che la funzione doveva permettere? Trova le cose che **ci sono ma non sono chiare**.

## Prima dello script: le decisioni

- **Goal**: la domanda a cui il test risponde, per esempio "l'utente riesce a confermare la spesa suggerita nel carrello?". Senza goal il test è troppo vago.
- **Task**: da 3 a 5, cose che un utente reale farebbe davvero. "Trova il latte parzialmente scremato" sì; "trovalo, aggiungilo, toglilo, prendi un'altra variante" no. In un test vero (40–45 minuti) al massimo 5–6 task; se ne servono dieci, probabilmente sono troppo di dettaglio.
- **Quanti utenti**: 3–5. Con cinque si trova circa il 70–80% dei problemi di usabilità; per il resto ne servirebbero molti di più, e il gioco non vale la candela. Gli utenti si pagano: 50–80 euro in Italia, 120–130 nel Regno Unito, circa 200 a Dubai. Un round completo a Londra (sala, rimborsi, agenzia) è costato circa 5.000 euro.
- **Tempo**: in aula al massimo 12 minuti per sessione, quindi task da 2–4 minuti ciascuno.
- **Cosa registrare**: schermo e voce (la trascrizione viene da sé), più **le tue note**. "Se finite lì, il test ve lo sta facendo l'AI, non voi."
- **Criteri di successo**: decisi prima. Deciderli dopo "è barare".

## Scrivere un buon task

- **Mai nomi di interfaccia**: "sei in stazione e vuoi sapere se il tuo treno è in orario", non "clicca sul badge del ritardo". Se il task dice dove cliccare non stai testando niente.
- **Task indipendenti**: se il task 2 parte dalla fine del task 1 e l'utente fallisce il primo, cadono a cascata anche gli altri, e non lo puoi aiutare. Ogni task deve poter partire da solo, in qualsiasi ordine.

## Lo script con l'AI

Il vantaggio rispetto al solito: l'AI che aiuta a scrivere lo script conosce tutto il progetto, cioè ogni feature, ogni stato e, se `design.md` è fatto bene, anche tono di voce e lessico. Lo script quindi riusa le stesse parole del prodotto. Se le dici il tipo di utenti del round (per esempio pendolari che cambiano mezzo), lo calibra su di loro.

- **Mai un prompt generico** ("write a usability test for my app" dà uno script buono per tutto e per niente). Specifico: "leggi la repo e la spec, scrivi uno script di 12 minuti con quattro task per questo utente, copri lo stato annullato", e per ogni task il percorso atteso.
- **Struttura**: introduzione, think aloud, task, follow-up.
- **Introduzione**: spiegare che si testa il prodotto, non la persona. Le persone, come le AI, tendono a compiacerti e a dirti quello che vuoi sentire.
- **Think aloud**: chiedere di pensare ad alta voce. È innaturale (nessuno parla mentre naviga un sito), per questo va chiesto.
- **Follow-up**: "cosa ti aspettavi?". Il trucco di Alberto: prima di ogni clic, "cosa pensi che succederà?". Detto prima del clic è un insight fortissimo, detto dopo non serve.
- **Leggerlo prima**: lo script lo leggi tu all'utente, quindi va riletto e controllato sul prototipo. Lo script non si manda mai all'utente.
- **Si salva in `test/script.md`**: una cartella `test/` dove finisce tutto.
- **Un test plan**: un singolo user test sta dentro un piano più ampio, come la ricerca dentro il research plan (euristiche, dati, altri tipi di test). Alberto ha segnalato una skill pubblica per Claude che impacchetta i principi di Steve Krug e del Nielsen Norman Group per la valutazione euristica: rispetto alla sua analisi a mano ha trovato circa 25 insight in più.

## Condurre il test

- **Non aiutare mai l'utente.** Se fa una domanda, la si rigira: "cosa pensi di dover fare?".
- **Il silenzio va bene**: tre o quattro minuti senza parlare sono un dato. Nella cultura italiana si tende a riempirli; non farlo.
- **Domande aperte**: se la risposta possibile è sì o no, la domanda è sbagliata.
- **Se l'utente si incastra**: va bene, è un insight. Non deve per forza riuscire. Quando è troppo incastrato, task fallito e si passa al successivo, senza farlo sbattere per tutta la sessione.
- **Consenso alla registrazione**: va sempre chiesto, è un obbligo legale e non una gentilezza. Può essere orale, registrato all'inizio.
- **Modalità in aula**: a coppie su una call; il tester apre il link pubblico sul proprio computer e condivide lo schermo, il moderatore legge lo script e registra. Il prototipo si prova con la simulazione dispositivo del browser.

**Dal test di prova con Alberto come tester** (un'app per pendolari), cosa è emerso in dieci minuti:
- non era chiaro il vantaggio di salvare un viaggio abituale;
- la richiesta di attivare la posizione dava troppo poche informazioni su cosa viene tracciato e quando: "così mi fido poco";
- una call to action passava da "aggiungi" a "segui" per la stessa azione, e l'utente si chiedeva se fosse un'altra funzione;
- per scegliere tra due percorsi mancavano le informazioni (orario di arrivo, dove si cambia), e la durata da sola non bastava;
- i controlli del test (un pannello per scegliere lo scenario) non devono essere in mano all'utente: in presenza li imposta il moderatore, altrimenti un utente qualsiasi passerebbe metà del test lì.

"Con dieci minuti hai già una lista di cose da sistemare; pensa con quattro test da 40 minuti."

## Lo stesso test con un agente

Un utente lo puoi testare una volta sola: per un paio d'anni non lo puoi richiamare sulla stessa cosa. Con un agente invece puoi ripetere il test quante volte vuoi, anche dopo ogni correzione.

- **Come funziona**: l'agente apre un browser reale (non lo vedi), clicca e naviga. Gli servono solo lo script e il link.
- **Cosa restituisce**: un log passo per passo, screenshot ed errori della pagina. Il log è il suo "transcript".
- **Il prompt**: "apri questo link, segui esattamente lo script, un task alla volta, usa solo quello che l'utente può vedere, dopo ogni passo scrivi cosa hai fatto e visto". Chiedere il log **step by step** (altrimenti dà solo l'esito finale) e uno screenshot ogni volta che si blocca. Dire dove salvare l'output (per esempio in `test/agent/`). Niente login nel percorso.
- **Il limite**: l'agente non si confonde. Il cambio da "aggiungi" a "segui" probabilmente non lo nota. L'umano mostra cosa **confonde**; l'agente mostra cosa **si rompe** (dead end, bottoni che non funzionano, errori, risultati strani).
- **Il valore è nell'unione**: un problema trovato da uno solo va ricontrollato; trovato da entrambi è sicuro.
- **Non sostituisce gli utenti**: "non andate al lavoro a dire che possiamo fare a meno degli utenti perché facciamo solo test con gli agenti".
- **Modello**: uno più capace, per non avere falsi problemi. Una sessione nuova per liberare contesto. Per raffiche di screenshot, dove non serve intelligenza, un modello locale costa zero.
- **È lento**: apre davvero il browser, quindi un test lungo richiede tempo.

## Dalle prove al report

Gli ingredienti:
1. il **transcript** del test con l'utente. Va fatto **in locale**: la voce degli utenti non si carica su servizi di terzi. Alberto usa un'app locale con Parakeet (il modello di NVIDIA), che trascrive in pochi secondi. Senza transcript non c'è prova del test umano, e senza quello report e backlog non si possono fare;
2. il **log dell'agente**;
3. **le tue note**, in un file separato con lo stesso nome del test (`test01.md` e `test01-note.md`). "Se togliete le vostre note dall'equazione, vi state togliendo dall'equazione": è lì che si guida l'AI su dove guardare. Tenerle separate le rende la fonte di verità;
4. **specifiche e codice**, che ci sono già.

Il **report** elenca i finding, ognuno con:
- **evidenza** (la frase o il minuto del transcript, lo screenshot);
- **posizione** (il componente e la sezione di specifica);
- **gravità** da 1 a 4: 1 cosmetico, 2 errore, 3 rallenta molto, 4 blocca il task;
- **tipo**: strutturale (il flusso è progettato male, va cambiato l'ordine dei passi) o di superficie (testi, stile). Richiedono tempi e impegno diversi.

## Dal report al backlog e alla correzione

- **Un finding, un ticket**: mai dieci finding in un ticket. Ogni ticket porta con sé evidenza e sezione di specifica, per poter sempre risalire la filiera.
- **Ordine**: prima la gravità, poi lo sforzo. Alberto mescola: gravità 4 a sforzo basso, poi 4 medio, poi 4 alto, poi i 3. Il primo ticket è quello importante e veloce (una call to action dimenticata che blocca tutto: valore alto, sforzo minimo).
- **Se l'errore viene dalla specifica**, si corregge anche la specifica, altrimenti ce la si porta dietro.
- **Correggere un ticket alla volta**, con un prompt preciso: "solo questo ticket, solo questo file, nient'altro". Altrimenti il modello corregge anche cose che crede sbagliate "per farti un favore" e rompe il resto. Poi si controlla che abbia cambiato solo quello.
- **Rifar girare lo stesso script sull'agente**: deve trovare meno problemi. Se cambi lo script, i due giri non sono più confrontabili.

I prompt di esempio (script, esecuzione dell'agente, report, backlog, più un template per le note) sono stati condivisi su Slack. Al solito sono generici: "non incollateli e sperate in Dio, apriteli e prendete i pezzi che servono".

## Un insight vale anche su dati finti

Due risultati mostrati alla fine: un report con ID, titolo, evidenza (con le parole e il minuto), componente, gravità e fonte; e un backlog con ID del task, titolo, evidenza, posizione, gravità e sforzo. Con un solo test la qualità è limitata, ma la struttura è quella giusta: da lì si apre una sessione e si dice "prendi `backlog.md` e risolviamo i task uno per uno".

## La giornata finale

Sabato in presenza in campus, dalle 10:
- **prima parte**: retrospettiva, confronto con le aspettative della prima lezione, qualche tema tangente sull'AI (per esempio Claude collegato a Blender via MCP, la valutazione euristica in corso);
- **seconda parte**: il pitch di ognuno, **tra 5 e 10 minuti**, rigorosamente a tempo: "se a sette minuti non avete fatto vedere il prototipo, non lo farete vedere". Come davanti a un cliente: problema, assunzioni, ricerca, cosa è emerso, la soluzione. Come presentarlo lo decidi tu, prova del prototipo compresa, ma sempre dentro il tempo. Feedback dai docenti, nessun voto.

Per sabato non serve ripubblicare il prototipo: lo si può mostrare dal proprio computer.

## Compiti

1. Fare il proprio round di test (lo script, almeno un test con una persona, lo stesso test con l'agente), poi report, backlog e correzioni. In aula si è fatto un assaggio; "il primo e il secondo ve li cucinate a casa".
2. Preparare il pitch per la giornata finale.
