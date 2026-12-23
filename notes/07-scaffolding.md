---
title: "Note — Lezione 07 · Scaffolding"
date: 2026-12-23
session_date: 2026-11-09
activity: lesson-notes
source: "Registrazione della Lezione 07 (Zoom, 09/11/2026, circa 3 h 20), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, scaffolding, struttura, file-di-istruzioni, html, css, javascript, mock-data, prototipo]
status: draft
related: [../wiki/lesson-07.html, ../lessons/04-scaffolding.md, 06-specification.md]
---

# Lezione 07 · Scaffolding

Docente: Edoardo Torda. Con questa lezione si entra nella seconda metà del processo: trasformare la ricerca in un prototipo vero. Prima parte frontale, un po' più tecnica del solito: cos'è lo scaffolding, perché spezzare il progetto in tanti file, quale tecnologia usare, i dati mock. Dopo la pausa, in pratica: Edoardo mostra un progetto reale già strutturato e poi ognuno genera il proprio file di istruzioni e la struttura di cartelle. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi. Non sono nelle note l'attesa iniziale e la pausa, dove la trascrizione automatica è illeggibile.*

## Prima di iniziare: le user story devono essere di dettaglio

Il compito della lezione precedente resta la priorità. Le user story devono cominciare a descrivere il funzionamento del prodotto: se sono troppo alte o vaghe, si mette in discussione il modello e si torna alla knowledge base per estrarne di più precise. E si spacchetta: niente file unici giganteschi. Dalla prossima lezione si lanciano le specifiche, quindi bisogna arrivare con la lista completa.

Una domanda frequente: nelle user story va scritto *come* l'interfaccia realizza una cosa (un bottone in alto a destra, un'icona, un link)? No. La user story contiene l'obiettivo dell'utente; il come, in questa fase, lo si lascia al modello. L'importante è che la funzionalità ci sia. Poi si rifà tutta la parte di UX e di interfaccia: se la proposta del modello ha valore la si tiene, altrimenti la si progetta. Il rischio da tenere d'occhio è la pigrizia di farsi andare bene quello che esce solo perché funziona.

## Cos'è lo scaffolding

È la costruzione dell'intelaiatura del progetto. Il paragone è con Figma: quando apri un file nuovo e crei le pagine (cover, componenti, icone, un playground), stai mettendo ordine nel file e anche nella testa. Qui si fa la stessa cosa con le cartelle. Il pannello a sinistra dell'IDE con l'albero dei file è l'equivalente del pannello pagine e livelli di Figma.

Qui conta ancora di più che su Figma, perché si lavora con un assistente, il modello, che deve sapersi muovere nel progetto. E serve a far durare il prototipo nel tempo: un progetto su cui si lavora per settimane, o su cui il cliente torna dopo tre mesi con una nuova richiesta, non deve collassare in "spaghetti code" (tiri uno spaghetto da una parte e non sai cosa succede dall'altra). Senza scaffolding è come aprire il coding agent e chiedere "mi fai il sito?": è un gioco, non un approccio professionale.

## Il prototipo non è il prodotto

Il warning più importante della lezione. Questi strumenti permettono di arrivare fino al prodotto finale, ed è un attimo scivolare dal prototipare allo sviluppare. Ma rilasciare un prodotto richiede pratiche di controllo e gestione che non ci competono, e il nostro compito resta progettare: capire i problemi, trovare soluzioni.

La regola pratica: se una procedura non ti avvicina al prototipo ma al rifinire il prodotto o a capire come verrà rilasciato, sei fuori obiettivo. Se ti incastri su una libreria che non funziona, stai facendo sviluppo. Aiutare lo sviluppo va benissimo, ma se aiutare lo sviluppo ti fa progettare peggio, si sceglie di progettare.

Anche lo stile resta fuori: come le specifiche sono un wireframe, il prototipo di questa fase deve avere tutte le funzionalità e nient'altro. Niente variabili di colore, niente alias e token per ora; si prepara solo il posto dove andranno.

## Tanti file piccoli invece di un file gigante

Chi ha provato a generare interfacce in chat ha di solito ottenuto un unico `index.html` con migliaia di righe. Il problema è lo stesso visto con la knowledge base:

- **costo**: per modificare un bottone il modello deve leggersi tutto il file, magari 6.000 righe, e i crediti finiscono;
- **contesto saturo**: quelle righe restano nel contesto; il modello per sistemare il bottone ha letto anche gli accordion, la home, le icone, e aumenta il rischio che, sistemato il bottone, si rompa altro.

Spezzando, si chiede di modificare solo il file dei bottoni e il modello legge solo quello. Non è un'invenzione dell'AI: è come si sviluppa da sempre. Anzi, Figma ha preso dallo sviluppo i concetti di componente, di stile (le classi CSS sono un nome che contiene proprietà, applicato dove serve), di layout responsive. Il messaggio: vogliamo lavorare nel codice come lavoriamo su Figma.

Una sfumatura: il file unico va evitato quasi sempre, ma ha una proprietà (tutto ciò che contiene viene letto insieme, nello stesso contesto) che in rari casi può servire. Per esempio un componente con struttura e stile nello stesso file. L'importante è sapere cosa si sta facendo.

## Quale tecnologia: HTML, CSS e JavaScript

Il consiglio forte è uno stack agnostico, senza dipendenze da framework (React, Angular e simili): HTML, CSS e JavaScript "vanilla", cioè di base. Due motivi:

- sono i linguaggi più accessibili: anche senza conoscerli, aprendo i file si comincia a capirli, e non si combatte con dipendenze e build;
- restare semplici non spreca niente: chi sviluppa può prendere quell'HTML e integrarlo nel proprio framework. Il prototipo diventa anche un pezzo di handoff.

**Il caso delle app native.** Per un'app iOS (Swift) o Android (Kotlin) si potrebbe prototipare direttamente nel linguaggio nativo, ma vuol dire compilare a ogni modifica, installare Xcode e gli strumenti di sviluppo (gigabyte), capire build, profili e certificati. Si fa solo se ci si muove già bene in quegli ambienti. Il consiglio è l'altra strada: simulare l'app con tecnologie web, descrivendo nel file di istruzioni il dispositivo da emulare (orientamento, viewport, status bar). Si perde il codice riutilizzabile così com'è, ma chi sviluppa oggi usa anch'esso i modelli per tradurre l'HTML nel linguaggio che vuole.

Una precisazione richiesta in aula: il percorso del corso si ferma a un prototipo il più dettagliato possibile, interattivo, che rispetta tutte le specifiche e ha la forma e l'esperienza che abbiamo in testa. Per i test è molto più di una serie di PNG collegati: hover, click e responsive ci sono già.

## Come si struttura la cartella

Le cartelle del prototipo stanno **dentro la cartella del progetto, allo stesso livello della knowledge base, non dentro**. Nella knowledge base sta il mondo dei dati e delle informazioni; fuori sta il prototipo. Le specifiche restano nella knowledge base: sono l'ultimo anello della ricerca e descrivono il progetto, non come costruirlo.

Le cartelle tipiche (i nomi sono convenzioni, non regole):

- `pages/` con un file HTML per pagina (la struttura);
- `css/` con i fogli di stile, tra cui il futuro `tokens.css`;
- `js/` con la logica;
- `components/`, che richiama i componenti di Figma;
- `assets/` con font, icone, immagini;
- `data/` con i dati mock;
- `instructions/` con i file di istruzioni.

La libertà di scegliere i nomi è una responsabilità: se si lavora in team ci si allinea, e ci si chiede se chi svilupperà li capirà.

## I file di istruzioni

Si chiamano spesso `agents.md`, ma il nome è libero. Edoardo preferisce tanti file con nomi che dicono cosa contengono (una base del progetto, uno per lo stile, uno per i componenti), da richiamare con `@` nel prompt. Alcuni nomi vengono letti in automatico da certi strumenti (per esempio `CLAUDE.md` da Claude Code): è comodo, ma il metodo deve funzionare con qualunque modello, e un unico file con tutte le istruzioni ripropone il problema del file gigante. Si perde l'automatismo, si guadagnano istruzioni mirate che si possono combinare.

Perché Markdown e non testo semplice: il grassetto con gli asterischi viene letto dal modello come enfasi. Nel file d'esempio di Edoardo, "**front-end only prototype**" è in grassetto proprio perché è il concetto più importante.

## I dati mock

Nel 2026 il lorem ipsum non ha più senso: non fa risparmiare tempo e non dà l'idea del contenuto. Si chiede al modello di inventare dati realistici e, soprattutto, di metterli **in file separati nella cartella `data/`** (profili, filtri, testi, configurazioni) che il prototipo legge. Tre vantaggi:

1. **modifiche chirurgiche**: per cambiare i filtri il modello legge solo il file dei filtri; pochi token, pochi errori;
2. **si capiscono anche senza modello**: per aggiungere un filtro si apre il file, si copia una riga e la si modifica a mano, senza spendere una richiesta;
3. **dati veri gratis**: se il cliente manda i suoi dati nello stesso formato, basta sostituire il file e il prototipo si aggiorna. In teoria si potrebbe anche collegare un servizio del cliente.

Se non si sa quali campi servono (per esempio per un punto su una mappa), si chiede al modello di fare domande e si decide insieme cosa tenere. Non è obbligatorio: etichette e voci di menu possono stare nell'HTML. Ma tutto ciò che può vivere in un file esterno conviene metterlo lì.

## Parlare con chi sviluppa, adesso

Lo scaffolding è il momento migliore per sedersi con gli sviluppatori, se ce ne sono nel team. Hai tutte le specifiche e sai dove sta andando il progetto, ma non hai ancora scritto codice. Se ti chiedono di chiamare una cartella in un altro modo perché è così nei loro progetti, non costa niente. Se ti chiedono di usare il loro framework complesso, si dice di no. Molte delle istruzioni del file di Edoardo vengono proprio da una conversazione con uno sviluppatore sulle loro best practice.

## Il progetto reale mostrato da Edoardo

Un progetto avanzato con tre prototipi (due app e una dashboard) nella stessa cartella, accanto alla knowledge base. Le cartelle con il punto iniziale (create dagli strumenti) si ignorano. Cose da notare:

- `tokens.css` con colori, spaziature, raggi, ombre: per cambiare il colore primario lo si può fare a mano, anche con il color picker dell'IDE, senza chiedere al modello;
- `data/` con i punti di una mappa (id, nome, tipo, stato) e un file di soglie che fanno scattare gli avvisi;
- i suoi file di istruzioni: base del progetto, guida di stile, componenti, e uno per simulare un'app mobile con tecnologie web.

Il file della base del progetto contiene: natura del progetto (prototipo solo front-end: niente back-end, API, server), stack (vanilla, niente framework, build tool o librerie esterne se non giustificate), struttura dei file secondo le best practice, dove andrà lo stile, dati mock centralizzati e realistici, e un riepilogo finale dei vincoli. Lui non ha scritto quella struttura: ha dato al modello una lista di requisiti, ha riletto il risultato e l'ha corretto. Esattamente come per il file delle specifiche.

## L'esercizio: la base del progetto

Il prompt dettato in aula, da adattare (contano i concetti, non le parole):

- genera un file di istruzioni per mettere le basi del prototipo;
- prototipo solo front-end, niente back-end, serve a simulare e testare la UI;
- HTML, CSS e JavaScript vanilla, niente framework né stack complessi;
- best practice per i file: CSS e JavaScript in cartelle dedicate, più cartelle per asset, dati e istruzioni;
- ogni contenuto del prototipo viene da dati mock descritti in file nella cartella dei dati.

Poi un secondo prompt: "inizializza il prototipo seguendo le istruzioni in @nome-del-file". Il risultato è la struttura di cartelle con qualche file segnaposto (la solita pagina blu di prova): va bene così, verrà sovrascritta.

Cosa è emerso durante l'esercizio:

- **la lingua**: un prompt in italiano genera il file in italiano. Visto che il file andrà riutilizzato, meglio farlo in inglese;
- **si modificano anche i file**: non solo prompt. Si può correggere il file a mano, anche alla buona, e poi chiedere al modello di sistemarlo. È così che si risparmiano crediti;
- **file più ricco del previsto**: a qualcuno il modello ha aggiunto principi di design e una "definition of done". Se aiuta a restare semplici e ordinati, lo si tiene e si prova; se poi non dà risultati, si toglie;
- **il server locale**: il modello suggerisce di aprire il prototipo con un piccolo server locale invece del doppio clic su `index.html`. È una best practice anche con tecnologie base: alcune funzioni di JavaScript e molte librerie girano solo così. Si può togliere, ma tanto lo si può chiedere al modello;
- **fermare il modello**: a chi il modello è partito a costruire tutto il prototipo (perché nella sessione precedente si era parlato di specifiche da usare per il prototipo), va bloccato. Oggi solo la struttura;
- **cartelle spostate**: se si spostano cartelle della knowledge base, chiedere poi al modello di aggiornare gli indici.

## Riutilizzare, non rifare ogni volta

Il file di istruzioni non si rigenera a ogni progetto: lo si salva, lo si raffina nel tempo (anche grazie agli sviluppatori) e lo si riusa. Chi ha già una struttura di cartelle consolidata la copia e parte da lì.

Edoardo ha mostrato Orbital (il suo IDE basato su VS Code): un wizard "Project Setup" crea cartelle e file di istruzioni in tre clic, senza AI, da template preparati prima. Ma il punto è un altro: il metodo deve essere agnostico (qualunque IDE, qualunque modello), e bisogna capire cosa c'è dietro un automatismo prima di usarlo. Come con Figma: tanti premono "create component" senza aver capito il concetto, e si vedono librerie con migliaia di componenti senza senso. Una volta capito, ci si può costruire i propri strumenti: è il metaprogetto.

## User story, concept e specifiche

Una discussione nata da chi aveva un file di concept finale (il riassunto dell'Ideation) che il modello continuava a usare invece delle user story:

- le user story bastano per generare le specifiche, perché raccolgono già touchpoint, feature e personas;
- prima di togliere il concept, chiedere al modello di verificare che tutte le decisioni del concept siano nelle user story, e di integrare quelle mancanti (anche creando user story nuove);
- poi spostare il concept in una cartella a parte, senza buttarlo.

Ma nessun dogma: le user story si arricchiscono diventando specifiche, raggruppandole e attingendo dal resto della knowledge base. Se il modello ha letto anche la prioritizzazione e le specifiche tornano, va bene. È sbagliato solo se rileggendo le specifiche non tornano.

Sul numero: avere quasi tante specifiche quante user story non è un errore in sé. È sbagliato se è una regola imposta ("una specifica per ogni user story"), non se è il risultato libero del modello. Non bisogna confrontare il proprio numero con quello di un altro progetto.

Sull'app esistente indicata nel brief: è giusto che le user story descrivano solo la parte nuova, perché l'obiettivo è progettare il pezzo che si incastra nell'app, non ricrearla. Sarebbe stato utile mettere nella knowledge base una expert review dell'app esistente. Lo stile e la struttura dell'app esistente si affrontano più avanti, nella moodboard e nella fase di refinement; per un'app da simulare, le misure del dispositivo vanno nel file di istruzioni (lo stile, invece, in un futuro `design.md`).

## Compiti per la lezione successiva

1. Se non è fatto, priorità assoluta: user story di dettaglio, un file ciascuna (si può chiedere al modello di spezzare il file unico).
2. Generare le specifiche con il file di istruzioni della lezione 06: il modello legge tutte le user story e le raggruppa. Rileggerle: devono descrivere le funzionalità ("pagina di onboarding con quattro step"), senza stile e senza interazioni.
3. Avere lo scaffolding pronto: la struttura di cartelle e il file di istruzioni che dice al modello come gestire i file.

Dalla prossima lezione si lanciano le specifiche una alla volta: si testa, poi la successiva, fino ad avere tutto il prototipo. Brutto e senza stile, ma con dentro tutto quello che ci deve essere.
