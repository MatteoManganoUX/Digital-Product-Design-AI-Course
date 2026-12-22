---
title: "Note — Lezione 04 · Synthesis"
date: 2026-12-22
session_date: 2026-10-19
activity: lesson-notes
source: "Registrazione della Lezione 04 (Zoom, 19/10/2026, circa 3 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, synthesis, touchpoint, feature, user-story, tracciabilita, prompt]
status: draft
related: [../wiki/lesson-04.html, ../lessons/02-synthesis.md, 03-research-lab.md]
---

# Lezione 04 · Synthesis

Docente: Alberto Andreetto. Prima parte di teoria sulla catena evidenza → touchpoint → feature → user story, poi un esercizio **a mano** sui touchpoint, poi gli stessi passaggi con l'AI, un prompt alla volta, con revisioni a schermo condiviso. In chiusura, un prompt per generare un front-end che naviga la ricerca. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo: esempi, risposte alle domande, errori corretti durante le revisioni.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi. Non è nelle note la pausa.*

## L'idea della lezione

- L'AI aiuta ad andare **più veloci dall'evidenza ai pattern**, ma la decisione su quali pattern contano e quali scartare resta del designer. L'AI è brava a trovare pattern, pessima a decidere quali sono importanti.
- **Evidenza** = un fatto osservato. **Insight** = quello che se ne deriva.
- Oggi **non si crea niente**: si estrae e si struttura quello che c'è già. La generazione di idee è la lezione successiva (Ideation Lab).

## La catena: come la filiera della carne

- Il consumatore consapevole vuole sapere da dove viene la mucca del polpettone. Allo stesso modo, ogni pezzo del prodotto finito deve risalire alla ricerca che l'ha generato.
- Perché: dà **qualità** e chiude la discussione del "perché l'hai fatto così?". Se l'unica ragione è "mi è venuto così", l'altra persona al tavolo ha ragione quanto te. Se dietro ci sono interviste, desk e osservazioni, la sua opinione conta zero.
- **Una frase che non risale a un'evidenza non è una sintesi, è un'opinione formattata.** Le opinioni personali entrano nella *scelta* dei trend da portare avanti, non nei dati ("mia sorella una volta ha preso il treno e…").
- Tre output, ognuno è l'input del successivo: **touchpoint → feature → user story**. In ogni punto ci si chiede: *riesco a risalire all'origine?* Se no, c'è un problema.
- La relazione può essere uno a molti o molti a uno: più evidenze possono portare alla stessa user story, e un'evidenza può generare due touchpoint.

## 1. Touchpoint

- **Il momento di interazione tra l'utente e il servizio**, non il device. "L'iPhone è un touchpoint" no: l'iPhone è un device.
- Un momento **specifico**, non una categoria: non "prenotazione", ma "scelta del treno due giorni prima per risparmiare sulla Freccia". Non "scoperta del ritardo", ma "scoperta del ritardo una volta arrivato in stazione": quello che si progetta per rispondere è diverso dal ritardo scoperto sei ore prima, a letto.
- **Nessuna soluzione dentro.** Se l'intervistato parla di notifiche alle 5:55 e alle 6:27, il touchpoint è "controlla lo stato della linea prima di uscire di casa", non "riceve la notifica".
- **Ogni touchpoint cita da dove viene** (la nota, eventualmente la citazione). Se lo stesso momento compare in più note, si citano tutte: un momento che emerge da quattro interviste su quattro pesa di più.
- **Vengono dalla ricerca, non da un brainstorming.** Se pensando al servizio vi vengono in mente momenti che la ricerca non copre, vuol dire che la ricerca ha dei buchi. Si può usare come "prova del nove".
- Interazioni col **servizio**, non solo con l'app: anche chiedere informazioni allo sportello in stazione è un touchpoint.
- Esempi discussi a lezione, interessanti proprio perché non ovvi:
  - **touchpoint indiretti**: un prodotto nel carrello viene sostituito (o arriva in quantità minore) senza che l'utente se ne accorga fino alla consegna. L'utente non ha interagito, ma l'oggetto del suo "contratto" col servizio è cambiato. Va scritto così, senza parlare di app;
  - **il calcolo mentale**: il pendolare che sa a che ora deve uscire dall'ufficio per prendere il treno sta interagendo con una "fotografia non aggiornata" dell'orario. Touchpoint indiretto;
  - **i momenti mancati**: "non sono stato avvisato della chiusura della metro" va segnato, ma come "l'utente non è stato informato", non come "non è arrivata la notifica";
  - un vincolo noto del servizio (un limite sulle confezioni d'acqua) che porta l'utente a comprare altrove: un altro touchpoint.
- Questi momenti li ha riconosciuti come importanti una persona, in pochi secondi. L'AI li avrebbe messi alla pari degli altri: è il motivo dell'esercizio a mano.
- La customer journey completa non serve se il progetto riguarda un pezzo solo del servizio. Se si vuole coprire tutta la journey, va deciso prima, nel research plan e nella traccia dell'intervista.

## 2. Feature (capability)

- **Quello che il servizio può offrire in quel momento**, non come lo fa né su quale canale. Nel mondo tech si chiamano *capabilities*.
- Qui il designer **porta qualcosa di suo**: intuizione, competitor, comparable ("in quel momento Netflix fa questa cosa"), ma sempre ancorato a un touchpoint.
- **Una feature che non risale a un touchpoint è un desiderio**, non una capability. Va lasciata andare.
- Esempio giusto: *spiegare un ritardo non quantificato a chi è sul binario: cosa succede, per quanto tempo, cosa può fare l'utente.*
- Esempio sbagliato: *una push notification in cui l'AI stima il ritardo e ricalcola il percorso con altri treni.* C'è già la soluzione dentro: se la scrivo adesso, alla fine il prodotto avrà quella push al 100%, e mi taglio fuori tutte le altre strade senza averle studiate.
- **Il test**: togliete dalla frase ogni parola di implementazione ("smart alarm", "auto-book", "push"…). Se non resta niente, è scritta male.

## 3. User story

- Traduce tutto in un **bisogno esplicito e strutturato**: non cosa fa il sistema, ma di cosa ha bisogno chi usa il servizio in quel momento.
- Forma: **As a** [chi, il più specifico possibile] **in** [circostanza] **I want** [cosa] **so that** [valore].
- "As a user" non aggiunge informazione. Meglio "as a commuter who arrived late on the platform".
- Esempio: *As a commuter during an unexplained platform delay, I want to know what happened and how long it will take, so that I can decide what to do.* Nessuna soluzione, ma è chiaro cosa serve.
- Sempre la stessa forma, così le storie sono confrontabili.

## L'esercizio a mano

- Venti minuti **senza AI**: aprire l'`index.md`, leggere nota per nota, e scrivere a mano in un nuovo file `touchpoint.md` tutti i touchpoint, con la loro fonte.
- Perché a mano: per capire davvero cosa è un touchpoint, e per avere una "cartina tornasole" con cui giudicare quello che produrrà l'AI subito dopo. Normalmente non si fa due volte, ma nel corso serve per confrontare.
- Consiglio: partire dalle interviste e dalla ricerca sul campo, dove è più facile; la desk produce meno touchpoint.
- Rinominare il file manuale (es. `touchpoint-human.md`) prima di chiedere all'AI lo stesso file, per non sovrascriverlo.

## Le stesse cose con l'AI

- **Le tecniche non cambiano** (affinity mapping, clustering, insight statement): cambia la **scala**. Si può fare un affinity mapping su 2.000 pezzi invece che su 20. Un progetto di sei mesi produce centinaia di note.
- **Il giudizio resta vostro.** Delegarlo all'AI è "togliersi dall'equazione", e a quel punto il lavoro può farlo davvero l'AI.
- **Le contraddizioni sono una buona notizia**: possono rivelare una tensione in quel momento, oppure una domanda fatta male. Risolverle è un giudizio: non va lasciato all'AI. Si marcano e si portano avanti.
- **Estrazione, non generazione.** Se qualcosa che produce l'AI non si collega a un'evidenza, è stato generato da zero: va buttato.

### Quattro regole per scrivere un prompt

1. **Dire cosa estrarre.** Non "summarize the research" (lascia all'AI tutta l'interpretazione), ma "estrai ogni momento di contatto tra il pendolare e il servizio".
2. **Indicare le evidenze precise** da usare: quali note, quali file.
3. **Chiedere un output strutturato** (tabella, lista, formato verificabile riga per riga). L'errore dei principianti è parlare all'AI come a una persona, lasciando a lei la forma della risposta: 99 volte su 100 non è quella che volevi.
4. **Ogni riga cita la fonte**: touchpoint, file di provenienza e citazione, come tre elementi separati.

Altri consigli emersi durante le revisioni:

- **Salvare sempre l'output in un file**, e dire **dove**: altrimenti l'AI lo lascia in chat o lo salva in una cartella a caso (è successo: è finito tra i materiali grezzi). Con 25 file sparsi sarebbe un disastro.
- Indicare i file con **@**, cioè collegandoli davvero, non scrivendone il nome: possono esserci file con lo stesso nome in cartelle diverse.
- **Numerare** gli elementi (ID): poi si può dire "cancella il 26" invece di riscrivere il testo.
- Se l'output è illeggibile (una tabella Markdown troppo larga), chiedere un formato diverso: es. blocchi con ID, touchpoint, quando succede, nota, citazione. In VS Code c'è l'**anteprima** del Markdown, che lo rende leggibile.
- Se non volete lavorare su alcuni touchpoint, **toglieteli dal file** (o spostateli in un altro), invece di chiedere all'AI di ignorarli: un prompt su un file deve considerarlo tutto.
- Dopo ogni output chiedersi **cosa avrei voluto diverso**: la risposta entra nel prompt successivo.
- **Non fare metaprompting** per ora (chiedere all'AI di scrivere il prompt): aggiunge complessità. Meglio leggere il prompt di esempio e riscrivere il proprio prendendone dei pezzi.
- Trovare l'equilibrio: non 40 minuti su un prompt, ma nemmeno un prompt "come lo chiederei a uno al bar". Pensare all'AI come a un gruppo di stagisti molto intelligenti che sanno tutto ma non sono designer: se non spieghi come fare, non possono darti un risultato di valore.
- I tre prompt in un progetto vero sono separati da giorni: prima di passare alle feature, la lista dei touchpoint va verificata (allucinazioni, cose capite male, cose irrilevanti; nel dubbio si tiene), unita dove serve, taggata per importanza.
- L'AI può anche contare le **occorrenze** di un'evidenza e ordinare per frequenza, cosa lunghissima a mano.

### I tre prompt di esempio (nella wiki del corso)

- **Touchpoint**: estrai ogni momento di contatto dalle note elencate in `index.md` (quindi l'indice deve contenere solo le note giuste); momento specifico, non categoria né soluzione; tabella con nota e citazione; non riempire le ambiguità; riporta le contraddizioni tenendo entrambe le versioni.
- **Feature**: per ogni touchpoint, il **minimo** insieme di capability che il servizio può offrire; ogni feature cita il touchpoint; niente scansione dei competitor ora; marcare se l'evidenza è forte o debole; la scelta di cosa portare avanti resta del designer.
- **User story**: una storia per feature, nella forma fissa; il "chi" ricavato dalla nota collegata, mai "generic user"; il "so that" che rimanda a una citazione. Se le feature vengono anche dalla desk, dirlo nel prompt, altrimenti l'AI si blocca davanti a una nota che non è un'intervista.
- Sono **generici**: non salvarli e lanciarli così.

## Un front-end per navigare la ricerca

- Ultimo prompt della serata: generare un **HTML che permette di navigare la ricerca** (touchpoint, feature, storie, link alle note, ricerca testuale).
- Funziona solo se la struttura sotto è fatta bene: con trascrizioni tra le note finali o file nel posto sbagliato, viene fuori un pasticcio.
- Diventa un **deliverable non preventivato**: si può mandare al cliente, e "quando il cliente vede la ricerca così, impazzisce". La wiki del corso è uscita da un solo prompt, perché il lavoro di preparazione era fatto bene.
- Senza un file di linee guida di design, l'aspetto è molto basico.
- Consiglio sui crediti: tenere d'occhio il consumo. Usare i modelli più potenti quando si è vicini al reset con crediti avanzati, che altrimenti andrebbero persi. Con il modello più potente sempre attivo i crediti durano poco.

## Compiti per la lezione successiva

- Rifare con calma i tre passaggi (touchpoint, feature, storie), **verificando ogni file prima del successivo**. Ripartire dai touchpoint, non dalle storie già generate: verificando, il numero scende (allucinazioni tolte, doppioni uniti).
- Numeri realistici per il corso: una decina di touchpoint. In un progetto vero possono essere 65 touchpoint e 250 feature.
- **Check di tracciabilità**: prendere una user story a caso e risalire fino alla nota e all'evidenza.
- **Portare le contraddizioni, non risolte**: due utenti che dicono A e B sullo stesso touchpoint restano entrambi.
- Perché l'AI qui serve: **scala**, **tracciabilità** (a mano sarebbe un buon proposito che non regge) e **output metaprogettuali** come il front-end della ricerca.
- Prima di scrivere ad Alberto, usare la mezz'ora col tutor.
