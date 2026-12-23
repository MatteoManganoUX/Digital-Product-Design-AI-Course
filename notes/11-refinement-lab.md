---
title: "Note — Lezione 11 · Refinement Lab"
date: 2026-12-23
session_date: 2026-12-09
activity: lesson-notes
source: "Registrazione della Lezione 11 (Zoom, 09/12/2026, circa 3 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, refinement, lab, mcp, figma, plugin, token, hosting, disposable-software, user-test, presentazione]
status: draft
related: [../wiki/lesson-11.html, ../lessons/07-refinement.md, ../lessons/08-consolidation.md, 10-refinement.md]
---

# Lezione 11 · Refinement Lab

Docente: Alberto Andreetto, che sostituisce Edoardo Torda all'ultimo momento e senza passaggio di consegne. Lab senza slide: la prima ora a collegare Figma all'IDE con un server MCP e a provare il percorso inverso (dal codice a Figma), il resto lavoro individuale con domande e progetti mostrati a schermo. Alla fine, le istruzioni per il test della lezione successiva e per la presentazione finale. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi, e così i nomi di clienti, siti e servizi reali citati negli esempi. Non sono nelle note i saluti iniziali, i problemi audio di una partecipante e alcuni tratti di lavoro individuale, dove la trascrizione automatica ha prodotto solo frasi ripetute.*

## Cos'è un server MCP

MCP sta per Model Context Protocol. In pratica è il tramite che fa comunicare un'AI (Claude, Gemini o altro) con un altro software. Non è l'unico modo, ma è il più stabile e diffuso: guide ovunque, lo conoscono tutti.

- **L'AI non guarda, legge.** Con il server MCP Claude entra in Figma "dalla porta sul retro" e legge il design come dati: nodi, colori, misure. Il rosso che riproduce è esattamente quel rosso, non uno che "sembra".
- **Costa molti token.** L'alternativa che sta crescendo sono le CLI, più leggere (c'è una repository che si chiama CLI-Anything per crearne). Per ora sono più sperimentali, quindi il corso usa MCP.
- **Esistono più server MCP per lo stesso software.** Esempio di Alberto: un server MCP per Blender riscritto in Rust da un privato è circa venti volte più veloce di quello che usavano prima (una scena da 8 minuti a 1 minuto e mezzo).

## Collegare Figma all'IDE

Fatto dal vivo in Visual Studio Code, chiedendo a Claude "mi aiuti a installare il server MCP di Figma?". In 16 secondi ha collegato il server ufficiale di Figma.

1. Il server va installato **a livello utente**, non di progetto, così è disponibile in ogni progetto futuro.
2. **Riavviare la sessione** di chat: senza riavvio il server non compare.
3. Con `/mcp` si vede la lista dei server. Al primo giro Figma risulta disconnesso: serve il login con l'account Figma e dare l'accesso.
4. Quando risulta connesso, si vedono i tool che il server mette a disposizione.

Per usarlo: in Figma si copia il link del frame o dell'elemento (tasto destro → copia link alla selezione, o dalla dev mode), lo si incolla nel prompt ("crea un web component prendendo questo come reference", "cambia le barre come questo"). Il modello legge il nodo e lo traduce in codice; se il link è lo stesso, capisce che il design è stato modificato e aggiorna solo la differenza.

## Dal codice a Figma, e ritorno

Per portare il prototipo in Figma c'è l'**estensione ufficiale di Figma per Chrome**: "Capture design" copia la pagina (o "select element" un singolo elemento), e in Figma si incolla con Cmd+V. Non è uno screenshot: sono livelli modificabili con auto layout.

- **Scorrere tutta la pagina prima di copiarla**: le pagine web caricano gli elementi solo quando li vedi.
- **Non crea componenti né stili**: dieci schermate con la stessa call to action diventano dieci elementi separati. È una fotografia in livelli, non un file strutturato.
- **Prototipi in locale**: durante la lezione in un caso l'estensione non copiava immagini e pagine servite da localhost, e la causa non si è trovata. Il rimedio rapido è pubblicare il prototipo da qualche parte (anche gratis) e copiare dall'URL pubblico. In alternativa esiste un altro plugin, HTML to Figma, utile anche per capire se il problema è il plugin o altro.

**Il flusso proposto:** la struttura e il grosso si fanno nell'IDE, in codice, perché creare le schermate base in Figma richiede troppo tempo. Figma serve per le rifiniture che a parole sono troppo lunghe da spiegare (gradienti, angoli, dettagli di un componente). Si copia l'elemento in Figma, lo si sistema, si incolla il link nel prompt "rifallo come questo". Così si chiude il cerchio e Figma resta nel flusso.

**Un esempio visto in revisione:** una bottom sheet con il toast più largo del foglio, la maniglia troppo vicina al contenuto e margini esterni trascurati. Questi aggiustamenti si fanno in Figma, non a parole: quando chiedi al modello ritocchi quasi pixel perfect, "la probabilità che sbarelli è altissima".

## Risparmiare token

- **Il server MCP legge tutto, anche gli elementi nascosti.** Prima di passare un'interfaccia pesante: duplicarla, staccare le istanze dai componenti, eliminare tutto quello che è nascosto. Passargli il meno possibile.
- **Mai passare un file intero o una pagina lunga**: esaurisce i token della settimana. Con parsimonia, su pezzi piccoli.
- **Passare il codice invece del link costa zero.** Dalla dev mode (account a pagamento) o da un plugin si copia il codice dell'elemento e lo si incolla nel prompt; nel codice c'è tutto.
- **Una library intera:** in un progetto Alberto ha esportato i componenti della library Figma del cliente in file HTML con un plugin, li ha messi in una cartella e ha chiesto al modello di trasformarli in web component. Il risultato è stato un abaco di componenti in codice, ottenuto quasi gratis.
- **Generare una library in Figma dal codice** (token, variabili, componenti) via MCP si può fare, ma per progetti professionali non è sostenibile: consuma troppo, e i nomi degli stili non sono quelli che daresti tu. Si fa solo se il cliente lo chiede espressamente, e allora va messo a preventivo. Esempio citato: un cliente con una library di 375 componenti da portare in codice e poi riportare in Figma.

## Figma serve ancora?

Alberto non apre Figma da maggio, e nel frattempo ha progettato interfacce. "Lo puoi non usare solo se lo sai usare": deve essere una scelta consapevole. Nel settore ci si chiede se abbia ancora senso; esistono alternative open source e gratuite. Se un cliente lo impone si usa, per i progetti personali non c'è motivo di pagarlo.

## Skill di design e valore del designer

Domanda: conviene usare skill che sistemano da sole spaziature e basi del wireframe? Risposta: "quelle cose di base sono l'essenza di quello per cui siamo pagati". Scegliere quanta aria dare decide se l'interfaccia è compatta o ariosa. Usare una skill è come chiedere il lavoro a un team esterno: ha senso solo se sai valutare cosa ti restituisce, e a inizio carriera non è così. Per i progetti personali in cui conta che funzioni, va bene.

Un pensiero critico: "ci si accontenta del primo output che esce", e le interfacce si appiattiscono tutte uguali. Il tempo risparmiato con l'AI va investito nei dettagli che fanno sì che il design abbia valore perché l'hai fatto tu.

## Un approccio per l'interfaccia in codice

Per chi fatica a portare in codice la UI che ha in testa, Alberto descrive il suo modo, lo stesso che userebbe in Figma:

1. moodboard di colori, font e reference, da cui un `design.md` che tiene lo stile in un binario stretto;
2. in una sessione nuova (le sessioni lunghe rendono il modello meno preciso), una cartella `library` o `components` creata da te, così sai dov'è;
3. i componenti uno alla volta: i colori scritti nel prompt, il bottone disegnato in Figma e passato con il link, e così via fino ad avere un abaco;
4. in parallelo la struttura del prototipo va avanti; quando l'abaco è solido, si chiede di usare `design.md` e l'abaco per "vestire" la struttura.

Sulla precisione dei prompt: il modello è assertivo, quindi riempie ogni buco di informazione che lasci. Se non vuoi che lo riempia a caso, devi essere preciso, e per esserlo devi sapere cosa vuoi.

## Rifare un'app esistente

Chi ha scelto di ricostruire uguale un'app esistente senza averne il design system sta facendo un lavoro che non capiterà mai in un progetto reale: nessun cliente ti chiede di replicare un'app senza darti i suoi file. La consegna era integrare delle feature in un servizio, non replicarlo pixel per pixel. Per imparare non cambia niente, ma nel portfolio la parte copiata vale zero: chi guarda si concentra su quello che hai aggiunto. Se c'è tempo, meglio un'interfaccia propria.

## Disposable software

Una studentessa ha mostrato un widget Figma fatto da sé per vedere token, componenti e struttura del proprio prototipo. È l'esempio di **disposable software**: software creato per un bisogno specifico, anche durante una riunione, e magari mai più usato. Invece di adattarsi a un plugin che copre il 70% del bisogno, te lo fai al 100%. Alberto si è fatto così un gestionale per la stampa 3D e uno per le finanze personali. "Non dovete arrivarci tutti, ma già sapere che si può fare è importante."

Una nota sulla struttura del codice: due cartelle `components` (una per JS, una per CSS) generano confusione. Ma "non stiamo scrivendo codice per la produzione, stiamo facendo un prototipo da designer": se funziona va bene, attenzione a non finire in un rabbit hole di ottimizzazioni.

## Hosting e cosa pubblicare

- **Comprare uno spazio** (una ventina di euro l'anno) più un dominio che punta lì: ogni progetto diventa `dominio/nome-progetto`. Anche la wiki del corso è pubblicata così. "Finché la roba sta nel cassetto non la vede nessuno": Alberto pubblica tutto subito, senza password.
- **Servizi gratuiti** (Vercel, GitHub Pages, AWS), con i loro vincoli.
- **Si pubblica la distribution**, non il progetto con i sorgenti: una cartella leggera fatta per funzionare online.
- **Se il prototipo ha bisogno di un server** (gira su `localhost:8080` e non si apre con doppio clic), non basta caricarlo in una cartella: serve un hosting che faccia girare il server, o va semplificato.
- **La prova del nove:** dal Finder, doppio clic su `index.html` (deve chiamarsi così). Se si apre e funziona tutto, funzionerà anche online.

## Preparare il test della lezione successiva

Nella lezione successiva gli studenti si testano a coppie il prototipo a vicenda, con coppie già decise da Alberto. Per farlo serve un URL pubblico:

- chi sa pubblicare da sé lo fa e manda un messaggio;
- gli altri mandano entro venerdì sera uno zip del prototipo (con il prompt di esportazione che Alberto manda su Slack), in una cartella `nome-cognome`; si possono mandare anche più prototipi.

**Come pensare il test:**

- **lo script lo scrive ognuno**: il corso non insegna come si fanno i test utente (task, goal, come intervenire), come non ha insegnato la ricerca. Conviene ripassarli;
- **il test durerà 10–15 minuti**, non i soliti 45;
- **non si guida l'utente**: dirgli cosa scrivere in una chat finta inficia il test. Se la parte conversazionale non è il focus, la si lascia fuori; se lo è, la si fa pilotata sapendo che in un test reale non si farebbe;
- **simulare il contesto invece di farlo vivere**: per una funzione che appare dopo tre ordini, il prototipo parte già con il carrello suggerito e lo scenario dice "immagina di aver già usato l'app molte volte";
- **costruire il prototipo attorno ai task**: se hai caricato solo i latticini, il task è "prendi le cose per la colazione". Chiedere materiale in anticipo falsa il test, ma durante il test si può chiedere ("scrivi su un post-it cinque cose da comprare");
- **i prototipi di test non sono end-to-end**: si porta solo il pezzo che si vuole testare, saltando per esempio l'onboarding, e si possono usare più prototipi in un test;
- **niente pannelli di controllo nella stessa schermata**: il tester li vedrebbe. Per simulare notifiche o casi serve un pannello separato, su un altro dispositivo. Il test si fa sul telefono o con la simulazione dispositivo di Chrome, non con una cornice di telefono disegnata nella pagina.

## Presentazione finale

Sabato 19 dicembre, in presenza in campus. Ognuno ha circa **5 minuti** per un pitch del progetto: cosa è, come è stato fatto, come se i docenti fossero i clienti. Nessun voto (sono tutti promossi), ma feedback dal vivo. Il resto della giornata: attività insieme, un momento sul corso e temi collaterali sull'AI.

## Compiti per la lezione successiva

1. Collegare Figma all'IDE con il server MCP e provare il giro Figma → codice → Figma su un elemento piccolo.
2. Avere un prototipo testabile e un URL pubblico, oppure mandare lo zip entro venerdì sera.
3. Preparare lo script del proprio test, ripassando come si scrivono task e script.
