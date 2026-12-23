---
title: "Note — Lezione 09 · Implementation"
date: 2026-12-23
session_date: 2026-11-23
activity: lesson-notes
source: "Registrazione della Lezione 09 (Zoom, 23/11/2026, circa 3 h 10), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, implementation, direction, moodboard, design-md, stile, web-components, modelli, figma]
status: draft
related: [../wiki/lesson-09.html, ../lessons/05-direction.md, ../lessons/06-implementation.md, 08-direction.md]
---

# Lezione 09 · Implementation

Docente: Edoardo Torda. Il calendario la chiama Implementation, ma visto lo slittamento della lezione 08 qui si fa la direzione visiva rimandata: la moodboard, il file di istruzioni sullo stile (`design.md`) e il primo passaggio di stile sul prototipo. Breve ripasso iniziale, una mezz'ora di esercizio sulla moodboard, poi revisioni a schermo condiviso. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi. Non sono nelle note l'attesa iniziale e la mezz'ora di lavoro individuale, dove la trascrizione automatica è illeggibile.*

## Ripasso: prima il prototipo funzionale

Chi non l'ha ancora fatto deve lanciare le specifiche, una alla volta, partendo dalla specifica 00 di contesto (vedi lezione 08). Il prototipo è un wireframe: ingombri e funzionalità, niente stile. Se le specifiche sono troppo alte, si dettagliano chiedendo al modello di aggiungere comportamenti a partire dalla knowledge base. Può capitare (raramente, se il file di istruzioni chiedeva di raggruppare una o più user story) che una funzione sia sparsa su più specifiche e ne esca solo un pezzo.

Se nel prototipo manca qualcosa, probabilmente manca nella ricerca: si torna indietro, si aggiungono user story e specifiche. Il processo è iterativo.

## La direzione: prendere le redini dell'interfaccia

Finora abbiamo controllato i dati (ricerca, istruzioni, specifiche) e lasciato al modello il come. Ora si dà direzione allo stile **e** all'esperienza: flussi, interazioni, "dove clicco per far succedere cosa". Con il vantaggio di non partire da un foglio bianco, ma da un prototipo brutto e sbagliato da commentare.

Gli strumenti per farlo sono quattro, e questa lezione affronta il primo:

1. **la moodboard**, che diventa un file di istruzioni sullo stile e un prompt di refactor;
2. **prompt di modifica mirati** ("fallo come questa reference", "qui mettici un toggle, uno slider, uno stepper");
3. **modifiche a mano** nel codice, quando si sa dove mettere le mani (per esempio il raggio di un bottone nel suo web component);
4. **Figma**, come ultima spiaggia per il pixel: si importa il prototipo, si modifica, e lo si ricollega via MCP. Costa molti token.

## Una moodboard come sempre, ma grande

L'approccio non cambia rispetto a un progetto tradizionale: si collezionano reference che descrivono dove si vuole arrivare o che danno uno spunto (un font, un colore, un layout). Il remix fa parte del mestiere.

- **Lo strumento non conta**: Pinterest, Figma, FigJam, Miro (il peggiore, secondo Edoardo), anche Illustrator. Lo strumento deve essere invisibile, come la forchetta quando mangi un piatto di pasta: se pensi a come impugnarla, la pasta si fredda.
- **Deve essere ampia**: 200–250 reference, ognuna scelta per un motivo. Anche quelle brutte con un dettaglio bello si tengono.
- **Poi si sceglie**: dopo la raccolta viene la selezione (il "cherry picking"), e su ciò che si sceglie si scrivono **note**: cosa piace, cosa no. È la parte che il modello non può fare al posto nostro, perché dipende dalla nostra sensibilità e dal progetto.

## La moodboard dentro il progetto

Alla fine la moodboard deve stare nella cartella del progetto, dove lavora il coding agent:

- **una cartella `moodboard/` allo stesso livello della knowledge base, non dentro**. Non è conoscenza strategica: metterla nella knowledge base aggiunge rumore a indici e collegamenti. Non è vietato, ma va fatto sapendolo;
- **una cartella per reference**, con dentro l'immagine e un file Markdown di descrizione. È la coppia immagine + note che il modello legge. Non si crea a mano: si buttano tutte le immagini nella cartella e si chiede al modello di creare, per ognuna, una cartella con l'immagine e un Markdown vuoto;
- **le note si scrivono nel Markdown**, o si ricopiano lì quelle prese su Pinterest o Figma;
- **una sottocartella per le reference scelte** (per esempio `selected/`): così si referenzia solo quella, e il modello non deve aprire tutte le cartelle per scoprire quali hanno un commento. Quelle non scelte non si buttano.

Si può anche far descrivere l'immagine al modello (colori, tipografia, mood), ma solo per le reference scelte, per non sprecare token. Le descrizioni del modello sono generiche e piene di buzzword; il valore è nelle note nostre, che dicono al modello su cosa concentrarsi ("di questa mi interessa la tipografia").

**Le reference non servono solo per lo stile.** Edoardo ha mostrato un suo progetto: da una dashboard aveva preso solo l'idea di una texture di puntini che si muove al passaggio del mouse, e l'impostazione della mappa in 3D. La mappa a tutto schermo però non veniva dalla reference ma dalla ricerca (gli utenti guardano prima la mappa, poi le card), quindi dalle user story e dalle specifiche. Il risultato era un mix di più reference e di decisioni sue.

**Con un'app o un design system esistente** (un restyling, o una funzione da aggiungere a un'app che il cliente non vuole toccare): la moodboard contiene soprattutto le schermate esistenti. Una buona idea emersa in aula: due sottocartelle, una con l'esistente (la base da seguire) e una con le ispirazioni per i pezzi nuovi, così si possono dare compiti diversi a ciascuna. È "curare il dataset", come si fa nella knowledge base separando user story e touchpoint. Per le reference prese per un componente (una card, una tab bar), va scritto esplicitamente: "ignora lo stile, guarda la struttura".

**Due ricerche diverse.** La ricerca di informazioni (che produce user story e specifiche) e la ricerca visiva (la moodboard) vivono nello stesso progetto ma in momenti diversi. Non conviene raccogliere reference visive durante il benchmark: come non si pensa al font mentre si fa il wireframe, si compartimenta per non mettere troppa carne al fuoco.

**La moodboard è anche un materiale da presentare.** È nel repository, quindi versionata con Git e condivisibile col team. Per un cliente o una gara si può chiedere al modello di impaginarla in una pagina HTML, con le note riscritte in bella. Lo stesso vale per la presentazione finale: generarla dal progetto, non a mano.

## Il file di istruzioni sullo stile: design.md

Dalle reference scelte si genera un nuovo file di istruzioni (`design.md`, `styleguide.md`, il nome è libero): una style guide condensata in Markdown. Non c'è un template; di solito contiene palette, tipografia, mood, tone of voice, i componenti principali delle reference, spunti di microinterazioni (ombre, effetti, trattamento delle immagini).

Il prompt: crea un file di istruzioni che descriva lo stile, **tenendo in considerazione le note** sulle reference, e indica la cartella delle scelte. Se non si citano le note, il modello potrebbe interpretare solo le immagini.

Cosa è emerso:

- **valori troppo precisi**: se il modello prova a indovinare font e codici colore esatti, o li si verifica (cercando il font) o si chiede di restare più descrittivi;
- **libertà prese dal modello** (per esempio istruzioni su come applicare lo stile al prototipo): vanno lette e tenute se hanno senso. Il modello conosce la conversazione e il progetto, e tende a "lanciarsi in avanti";
- **un file solo o tanti**: dipende. Qui conviene tenerlo unito, perché tiene insieme tutto il contesto e non rischia di rompere niente (non è codice). Spezzare ha senso nel prototipo, dove una modifica può rompere altro;
- **linee guida di accessibilità**: invece di riscriverle in un file, si può dare il link alla pagina ufficiale; i modelli navigano. Fanno eccezione i modelli in locale o gli ambienti chiusi del cliente, dove servono le informazioni in un file;
- **è un file vivo**: la moodboard si amplierà nei prossimi giorni (servono un paio d'ore o mezza giornata, non mezz'ora), e si chiederà di evolvere `design.md` con le nuove reference e con le idee sulle microinterazioni.

## La scelta del modello

Qui la scelta del modello diventa concreta. I modelli più potenti (Opus, Fable) leggono e interpretano meglio; Sonnet è più efficiente e consuma meno crediti. Alcuni modelli sono particolarmente bravi nel front-end creativo (Edoardo ha citato Kimi, un modello cinese). Il consiglio:

- un modello forte per i passaggi che mettono la base (generare `design.md`, applicare lo stile la prima volta);
- un modello più leggero per fine tuning e manutenzione;
- se avanzano crediti, lanciare lo stesso compito con più modelli per vedere la differenza;
- sul livello di effort, non c'è una risposta giusta: lo si prova.

## Il primo passaggio di stile

Il prompt di refactor: prendi il prototipo, assicurati che **ogni componente della UI sia un web component**, e applica le istruzioni in `@design.md`. Si rifà tutto il prototipo, non una specifica alla volta. Un compagno ha aggiunto una verifica esplicita: se trovi elementi scritti direttamente nelle pagine, sostituiscili con il web component; se non esiste, crealo; poi applica lo stile. Ridondante, ma va bene.

Poi, come secondo prompt, si può dare la reference più forte e dire "segui questa per il layout", trascinando l'immagine nel prompt. Il modello la seguirà da vicino (rischio di un clone) ma può essere una buona base. Perché non farlo subito? Perché `design.md` guiderà tutte le modifiche future: un bottone aggiunto, un refactor, un pezzo nuovo. La reference serve per la botta iniziale, il file mantiene vivo lo stile. Si arriverà a non dover più modificare, ma solo chiedere: "mettimi uno stepper" e lo stepper arriva già nello stile giusto.

**L'ordine conta.** Prima il prototipo funzionale con tutte le schermate, poi lo stile. Chi copia subito una reference uno a uno ottiene quella reference, ma non un'istruzione generale ricavata da tutte. E la qualità di `design.md` dipende dalla moodboard: tre immagini con due commenti striminziti danno una style guide generica.

## Quando lo stile non si applica ovunque

Un caso visto in aula: una modifica (lo sfondo di un elemento della lista) applicata in un punto e non negli altri. Significa che quell'elemento **non è un componente**: alcune pagine erano state fatte prima, con elementi uguali ma scritti a mano. In Figma è come un elemento staccato dal componente.

La soluzione non è cercare a mano, ma chiedere un **audit** di tutta la codebase: ogni elemento di UI che non è un componente va sostituito con il componente esistente, o con uno nuovo da creare. Non serve saper scrivere codice, ma serve che venga l'idea di fare un audit o un refactor (riorganizzare il codice senza cambiarne il comportamento).

Se il modello non capisce cosa sono i web component, gli si può dare la documentazione ufficiale, oppure farsi scrivere una guida in un'altra chat e passarla come istruzione. Aiuta anche aprire una chat nuova, senza il contesto sbagliato.

**Figma troppo presto.** Chi aveva già portato il prototipo in Figma e ritorno, prima di avere i web component, si è trovato un modello che inseguiva Figma invece della struttura. Figma va usato alla fine, solo per il pixel, quando la codebase usa i componenti al 100%: allora si dice "prendi il bottone corrispondente su Figma". Se si fossero fatti commit a ogni passo, sarebbe bastato tornare indietro di uno.

## Asset: icone, immagini, illustrazioni

Non conviene farle generare al coding agent: i risultati sono pessimi. Valgono i flussi di sempre: icon set comprati o del cliente, illustrazioni fatte a mano, immagini da modelli generativi specifici (usando nel prompt le informazioni della style guide, come il tone of voice).

Poi si crea una cartella `assets/` nel prototipo (con sottocartelle per immagini, icone, font, favicon), ci si mettono i file e si dice al modello dove usarli. Per le icone: nel file di istruzioni e nel prompt, "usa solo le icone nella cartella icon". Se hanno nomi parlanti (`home.png`), il modello le sceglie quasi sempre giuste.

## Aggiornare le specifiche?

Se nel prototipo si sposta una funzione o se ne aggiunge una non prevista, le specifiche diventano vecchie. Per il corso si può anche non aggiornarle: la specifica è il ponte tra ricerca e prototipo, e lo si è già attraversato. In un progetto vero conviene, perché le specifiche possono essere la base da passare allo sviluppo. Il modo più economico: a ogni modifica aggiungere nel prompt "aggiorna la specifica della pagina con la modifica appena fatta". Riscriverle tutte alla fine è un compito in più e più rischioso. Le user story invece non si toccano: dicono cosa, non come.

## Compiti per la lezione successiva

1. Finire il prototipo funzionale, se non è fatto.
2. Ampliare la moodboard con calma, con note sulle reference scelte.
3. Produrre un `design.md` fatto bene.
4. Se avanza tempo: lanciare il refactor "prendi `design.md` e il prototipo e rifallo con queste istruzioni".

La lezione successiva è di refinement, tipo lab: screenshot, controllo dei web component, modifiche mirate. Nell'ultima ora e mezza, Figma e il collegamento via MCP. Un'idea anticipata: generare una pagina HTML con tutti i web component (un UI kit), importarla in Figma come library modificabile, e chiedere al modello di allineare il codice alla library. Utile per i clienti che chiedono ancora la library in Figma tra i deliverable: si lavora nel codice, poi si importa e si sistemano componenti e auto layout in mezza giornata.
