---
title: "Note — Lezione 10 · Refinement"
date: 2026-12-23
session_date: 2026-11-30
activity: lesson-notes
source: "Registrazione della Lezione 10 (Zoom, 30/11/2026, circa 3 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, refinement, design-md, prompt, git, branch, hosting, token, css, web-components, design-system]
status: draft
related: [../wiki/lesson-10.html, ../lessons/06-implementation.md, ../lessons/07-refinement.md, 09-implementation.md]
---

# Lezione 10 · Refinement

Docente: Edoardo Torda. Lezione tutta di tipo lab: poche premesse, poi due ore di lavoro individuale con revisioni a schermo condiviso, e un quarto d'ora finale sul modificare il codice a mano. Le slide c'erano ma non sono state usate: "in queste ultime lezioni preferisco che lavoriate e che le cose emergano da voi". La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi, e così i nomi dei servizi reali usati come riferimento. Non sono nelle note l'attesa iniziale, un crash della connessione del docente e i lunghi tratti di lavoro individuale, dove la trascrizione automatica ha prodotto solo frasi ripetute.*

## Il compito della serata

Si riprende da dove si era rimasti: moodboard consolidata, `design.md` rigenerato se la moodboard è cresciuta o le note sono più precise, poi il prompt "applica `design.md` al prototipo" e da lì una serie di prompt per sistemare l'interfaccia. L'obiettivo è uscire con un prototipo già vicino a quello finale; la lezione dopo serve alle rifiniture con Figma, e più il prototipo è completo più i test dell'ultima lezione danno informazioni utili. Tutto quello che esce dai test diventa nuova knowledge base: in un progetto vero è l'inizio della seconda iterazione.

## Cosa aggiornare quando cambi qualcosa

- **Modifiche di interfaccia** (stile, interazione, componenti): aggiornano al massimo `design.md`, e solo se cambiano il linguaggio che descrive. Si chiede al modello di descrivere lo stato attuale del progetto e di aggiornare il file. Le specifiche raramente scendono a quel dettaglio.
- **Nuove funzioni o funzioni che cambiano** (richiesta del cliente, insight dai test): si rifà il processo in piccolo, cioè ricerca sul punto, user story nuove o modificate, specifica, lancio.
- **Ritocchi** (spostare un elemento in una modale perché la pagina è troppo affollata, aggiungere uno step a un wizard): non si aggiorna niente.

Serve giudizio: "fino all'altro ieri della documentazione ce ne fregavamo tutti, adesso non dobbiamo commentare la virgola". Si documenta quello che chi viene dopo deve sapere.

## Git: piccole iterazioni e branch

Il versionamento è "l'arma più potente per avere il controllo". Lo scaffolding già limita i danni (il modello che sbaglia rompe il file del bottone, non tutto il progetto); il resto lo fa Git:

- una modifica per prompt, controllo, commit e push. "È come nei videogiochi: se non salvi la partita, ricominci da capo";
- se il modello ha rotto qualcosa e non sai leggere i file cambiati: scarta tutte le modifiche e rilancia il prompt corretto, sapendo cosa ha sbagliato;
- commit senza push va bene, ma finché non fai push il lavoro vive solo sul tuo computer;
- far fare commit e push al modello funziona e si può automatizzare, ma costa crediti. Edoardo preferisce farlo a mano (con il messaggio generato dall'AI): il commit è il suo checkpoint, il momento in cui verifica.

**Branch:** un ramo parallelo in cui il codice non tocca quello da cui parti. Nascono per lavorare in parallelo (io sull'header, tu sul menu, poi si fa il merge), ma si possono usare anche per più versioni di una pagina. Cambiare branch dall'IDE cambia tutti i file della cartella; un refresh nel browser mostra l'altra versione. Attenzione:

- quello che fai in un branch resta lì, e portarlo altrove (merge) non è immediato;
- se fai i branch troppo presto, il lavoro comune (scaffolding, base) va rifatto in ognuno. Meglio un progetto unico fino al 90% e poi le varianti;
- se le versioni sono proprio approcci diversi, conviene una cartella per prototipo accanto a una knowledge base condivisa, dicendo al modello in quale cartella lavorare (risparmi token).

## Design system del cliente

È il momento giusto per inserire i token di un design system esistente:

- **Design system pubblico** (esempi citati: IBM, Spotify): scarica il CSS (non i file per iOS o Android), mettilo nella cartella CSS e di' al modello di leggerlo prima di `design.md`. Se la repository è pubblica su GitHub non serve nemmeno scaricarla: basta il link, messo come riferimento in `design.md` o in un file di istruzioni a parte.
- **UI kit sviluppato**: si mette nel progetto, così card, bottoni e accordion vengono da lì.
- **Design system privato**: lo devi scaricare e mettere nella cartella.
- **Solo una library Figma**: esporta i token (Tokens Studio, oppure export JSON delle variabili), metti il JSON nel progetto e chiedi di creare o aggiornare `tokens.css`. "Sei tu l'MCP della situazione, a costo zero token." In alternativa Figma via MCP, che si vede la lezione dopo.
- **Con un design system, serve ancora `design.md`?** Se c'è solo il design system si può evitare. Ma una moodboard verticale ha senso anche lì: se progetti una sezione nuova (l'area profilo che non c'è), fai la moodboard su quella e lo stile lo erediti dal design system.

## Da wireframe colorato a interfaccia

La domanda più frequente della serata: "continua a sembrare un wireframe con i colori". È normale: `design.md` applicato al wireframe dà un wireframe colorato, con font, colori e primitive giuste (angoli tondi o squadrati) ma ancora brutto. "Con il file di design non arriverete mai al design definitivo." Il resto è il lavoro della serata:

- **guardare il prototipo da designer**: una select con tre voci per me è una tab; questo bottone per me è uno slider, uno stepper, un toggle. Trovare l'affordance giusta è il nostro lavoro, e la differenza tra wireframe e prodotto finito è anche la rifinitura dell'interazione, non solo l'estetica;
- **un prompt per modifica**, non tutto insieme, ognuno con il suo commit;
- **design critique**: come un design director davanti al lavoro di un junior, "questo va bene, questo si può migliorare";
- **se descrivere a parole è difficile**: uno schizzo su carta, oppure uno screenshot portato in Figma e corretto, usati per descrivere le modifiche;
- **per una botta di stile**: una reference precisa, non solo `design.md`. L'immagine trascinata nel prompt o il percorso dell'immagine nella moodboard;
- **la moodboard non si chiude**: se devi migliorare la lista prodotti, cerca app che lo fanno bene, prendi uno screenshot e di' "fai una cosa simile, ma con lo stile di `design.md`". Il modello fa il mashup. Ma non "rifallo uguale": a quel punto non stai più progettando, stai applicando uno stile;
- **modello**: Opus per le basi, Sonnet per label e colori, così si risparmiano quote.

È più difficile che spostare pixel in Figma: devi pensare a cosa vuoi prima di scriverlo. "Meno male: finalmente dobbiamo ragionare le cose, anche solo per metterle per iscritto."

Edoardo tiene Figma per ultimo: solo per le cose troppo particolari da descrivere. Racconta di non aver aperto Figma per lavoro da almeno sei mesi.

## Scrivere i prompt: precisi o vaghi

Un caso visto in revisione: `design.md` descriveva un blu notte, il prototipo usciva verde. Il secondo prompt "rileggi `design.md` e controlla gli stili: quelli attuali non corrispondono al riferimento" ha rotto l'interfaccia. Cosa se ne ricava:

- **più informazioni dai, più devono essere corrette.** Un dettaglio spiegato male vizia tutto l'output. Nei compiti di analisi a volte è meglio essere vaghi ("questa è la moodboard, guardala e fai il file") e controllare dopo, a meno di sapere esattamente cosa si vuole;
- **se l'interfaccia si rompe, dillo in modo vago**: "l'interfaccia si è rotta, fai un controllo". Se indichi tu la causa, magari punti al problema sbagliato; detto così, il modello ricontrolla tutto;
- **se ancora non va**: scarta le modifiche e allega direttamente lo screenshot della reference;
- **il modello non pensa**: predice la parola successiva così bene da sembrare che ragioni. "Tendiamo a umanizzarlo troppo";
- **il modello impara come lavori nella conversazione**: se chiedi sempre commit e push, a un certo punto te lo propone lui; se aggiorni spesso certi file, può iniziare ad aggiornarli da solo. Il paragrafo finale in cui dice cosa ha cambiato e cosa no va sempre letto;
- **se hai finito i crediti**: prova un altro modello (estensioni di altri provider nell'IDE, molte con quote gratuite). E fermalo subito se parte a generare decine di stati o casi d'uso che non servono al test: per testare un'interazione bastano due scambi, non tutti i casi della specifica.

Non usare Claude Design per questo: "è un prodotto confezionato per vendere la subscription; noi vogliamo usare i modelli".

## Vedere il prototipo sul telefono

Aprire la cartella dal telefono non funziona. Le strade:

- **hosting**: il modo più immediato. Basta quello base, perché il prototipo è solo HTML, CSS e JavaScript. Pochi euro all'anno: "probabilmente rientrerà negli strumenti del designer". Il link si condivide con cliente e colleghi, ma va aggiornato a ogni modifica (e la cache del telefono può mostrare la versione vecchia);
- **GitHub Pages**: hosting gratuito dalla repository (Settings → Pages, deploy dal branch; si controlla la pipeline in Actions). Richiede la repository pubblica: mai per un cliente;
- **artifact di Claude**: funziona, ma lega il progetto a un servizio di un solo fornitore, contro l'idea di un metodo indipendente dagli strumenti;
- **localhost condiviso sulla rete di casa**: si aggiorna in tempo reale, ma lo vede solo chi è sulla stessa rete.

L'importante è aver capito cosa si sta facendo: tre provider diversi per la stessa cosa.

Un'idea per i test: una dashboard di controllo ospitata accanto al prototipo, che modifica la stessa fonte dati da cui legge il prototipo. Così durante un test cambi scenario, mandi una notifica finta o un avviso mentre l'utente usa il telefono. Non funziona invece cambiare un file sul tuo computer e sperare che il telefono lo veda. Per un widget di sistema: simulare la home del telefono come prima schermata invece di scrivere codice nativo.

Le funzioni "finte" sono normali: uno scanner di ricette che restituisce voci a caso non ha dietro un motore OCR. Adesso si testa l'interazione (aprire la fotocamera, capire se serve una griglia per inquadrare), che è già molto più di un prototipo Figma. Se si vuole, si può chiedere al modello quale libreria serve e implementarla, con le stesse regole: una funzione, test, commit. Le funzioni rompono più facilmente dello stile.

## Asset e contenuti

Il modello non sa che il prototipo è finto: se gli chiedi cosa manca, ti fa la lista delle foto prodotto, pensando che userai le tue. Diglielo: "fai tu, prendi foto di questi prodotti". Se sono raggiungibili con un URL pubblico, le scarica; altrimenti le può generare.

## Architettura dell'informazione e library dei componenti

- **Site map**: se il prototipo è confuso nella gerarchia, fatti fare una site map come base dell'architettura dell'informazione. Ma metti nel prompt quello che hai visto navigando (questa sezione è inutile, questa è ingarbugliata): "siate voi i primi tester della vostra applicazione".
- **Pagina con tutti i componenti**: come la pagina dei componenti in Figma. Si vede tutto senza navigare il prototipo, ed è utile da mandare al cliente, soprattutto per far approvare l'applicazione del suo design system. Si farà tutti.

## Il server locale

Se il prototipo non si carica più, di solito è il server. Si copia l'errore e lo si incolla al modello. Se il modello non può avviare il server per permessi, ti dà il comando (`python3 -m http.server` con la porta) da incollare nel terminale e lasciare aperto. Oppure ti fai fare una piccola app che riavvia i server con un bottone: "createvi i vostri strumenti, passate da utilizzatori a maker". Orbital, l'IDE di Edoardo, apre il browser con il server già avviato.

## Modificare il codice a mano

L'ultimo quarto d'ora, "per mettervi la pulce nell'orecchio" (non è un compito):

- in `tokens.css` (o come l'avete chiamato) ci sono colori, font, radius, ombre, spaziature. Se non c'è, chiedetelo al modello;
- ogni web component nella cartella `components/` ha il suo stile, e i valori sono variabili: `padding: var(--space-sm)` rimanda a `tokens.css`, dove `--space-sm` vale `0.5rem`. Sono i token globali e alias dei design system in Figma, "para para";
- cambiare il peso del font da 600 a 400 nel bottone, o il colore primario in `tokens.css`, si fa a mano in un secondo, senza token e senza tempo. Gli IDE mostrano anche il color picker. Si salva e il prototipo cambia ovunque;
- se il codice non è commentato, chiedi al modello di commentarlo;
- controllate che i componenti esistano davvero: se la cartella `components/` è vuota, fermate il modello e fategli riportare l'interfaccia in web component.

"Il designer il codice l'ha incontrato sulla sua strada: non lo scriviamo da zero, ma cominciamo a farci amicizia."

## Compiti per la lezione successiva

1. Portare il prototipo il più vicino possibile a quello finale, prompt dopo prompt, commit dopo commit.
2. Se capita, aprire il codice e provare modifiche a mano: male che vada si torna indietro.

La lezione successiva è ancora un lab: il passaggio in più con Figma (il plugin ufficiale per copiare pagine e pezzi del prototipo in Figma, poi dev mode e MCP per riportare le modifiche nel codice), per chiudere il cerchio della rifinitura. Dopo, una lezione di test con Alberto e la presentazione finale.
