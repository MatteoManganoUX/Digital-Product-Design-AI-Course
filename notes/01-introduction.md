---
title: "Note — Lezione 01 · Introduction"
date: 2026-12-22
session_date: 2026-10-03
activity: lesson-notes
source: "Registrazione della Lezione 01 (campus Talent Garden + Zoom, 03/10/2026, giornata intera, circa 6 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, introduzione, llm, token, context-window, mcp, knowledge-base, metodo, setup, brief]
status: draft
related: [../wiki/lesson-01.html, ../lessons/00-introduction.md]
---

# Lezione 01 · Introduction

Docenti: Alberto Andreetto (in aula) ed Edoardo Torda (da remoto). Giornata intera in campus: la mattina i concetti di base sull'AI e il metodo, il pomeriggio un progetto reale mostrato dal vivo, il setup dell'ambiente di lavoro, Git e i brief. La pagina del corso e il capitolo coprono il programma; queste note tengono quello che è stato detto dal vivo: esempi, aneddoti, risposte alle domande, consigli pratici.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi, come i nomi dei clienti citati. Non sono nelle note la pausa, il pranzo e l'ora di assistenza individuale al setup.*

## Come funziona il corso

- Ogni lezione introduce **un pezzo autonomo del flusso di lavoro**, da provare subito sul proprio brief. Poi c'è una review settimanale con il tutor.
- Il progetto è **individuale**: lavorare in team in modo sincrono avrebbe dato a qualcuno il 200% e a qualcun altro niente. Così ognuno esce con un progetto suo, da raccontare e da mettere nel portfolio.
- Il corso è **tecnico**, ma visto dalla parte del designer, non dello sviluppatore. Niente guide passo passo con gli screenshot ("clicca qui, poi qui"): le cose si spiegano e poi si fanno insieme.
- **L'output è il repository**, non le slide. Tutto deve essere tracciato: ogni decisione di design deve avere un *perché di design* (un insight, una scoperta, un obiettivo), non "l'ho fatta così perché oggi ero ispirato".
- Il brief non è a scelta libera: altrimenti metà del tempo se ne va a riportare i progetti su una strada fattibile. Conta come si affronta il problema, non l'output.

## Il designer oggi: argomentare, non solo fare

- Metafora dell'artigiano: una volta si cuciva la scarpa a mano; oggi si prepara il modello 3D e la stampante lo realizza. **Il lavoro vero sta nell'argomentare e nell'articolare come deve essere la scarpa**, ed è un processo che si ripete in ogni fase del progetto.
- Gran parte del corso è **metaprogetto**: progettare come sarà fatto il progetto. Se si salta questa parte, il resto non regge.

## Concetti di base sull'AI

### LLM e token

- Un LLM è un **predittore di testo**, non solo di parole. Il codice è testo: per questo gli LLM sono diventati coding agent, ed è così che nel corso le specifiche diventano interfacce.
- Il **token** è un'unità di misura, non un credito. Una parola può valere più token (es. *skateboard* → *skate* + *board*), e la divisione la decide il modello durante il training. Saperlo serve a risparmiare: prompt più asciutti, output richiesti in forma più compatta. I crediti degli abbonamenti sono legati al consumo di token.
- Metafora delle posate: la tecnica va padroneggiata finché diventa trasparente, come la forchetta, così l'attenzione va al piatto di pasta. Non si diventa tecnici per esserlo, ma per progettare meglio.

### Finestra di contesto e contesto: due cose diverse

- **Finestra di contesto**: quanti token il modello riesce a tenere in una sessione (es. 200.000). Ci entrano il prompt, la risposta e tutto quello che il modello legge. Quando è piena, si apre una nuova sessione. I prodotti consumer (Claude, ChatGPT, Gemini) la gestiscono di nascosto, comprimendo e salvando; con i modelli locali il limite si sente davvero.
- **Contesto**: i file e la knowledge base a cui il modello attinge, quasi come un database. Quando il modello li usa, è come se una parte finisse dentro il prompt: consuma token.
- **Progettare il contesto è un deliverable di design.** Fino a ieri non si consegnava al cliente; oggi è spesso la cosa che vale di più. Esempio: nei progetti di servizio, quello che resta non è la presentazione archiviata, ma la base di conoscenza.

### I modelli non imparano

- GPT sta per *Generative Pre-trained Transformer*: i modelli sono **pre-addestrati** e **non imparano mentre li usi**. Quando ChatGPT "si ricorda di te", quella conoscenza sta nel contesto, non nel modello.
- Per aggiornare la conoscenza interna serve un nuovo training e una nuova versione del modello. Addestrare un modello proprio si può, ma è costoso; il corso usa il **contesto**, non il training o il fine-tuning.
- **Temperatura**: quanto la risposta è casuale e "creativa". I coding agent lavorano a temperatura bassa, per non fare cose fuori di testa.

### Attenzione alla compiacenza

- L'obiettivo primario di un modello è **risponderti**: risponde anche quando non sa. In più c'è la *sycophancy*, la tendenza a darti ragione a tutti i costi (esempio: "di che colore è il cavallo bianco di Napoleone?" — se insisti che è nero, il modello ti dà ragione).
- Aneddoto: una versione di GPT-4 era così compiacente che molte persone ci si erano affezionate; quando GPT-5 l'ha ridotta, alcuni hanno vissuto il cambio quasi come un lutto, e OpenAI ha reintrodotto la scelta del modello vecchio.
- Morale: **leggete quello che esce**. Se non controllate, lasciate il volante a qualcuno programmato per dirvi sempre di sì.

## Cosa resta del designer

- La distanza tra chi progetta e chi realizza non è mai stata così corta. Proprio per questo conta di più l'elemento umano: sapere cosa si dà in pasto agli agenti e cosa ci si aspetta.
- Le interviste non spariscono: per costruire un utente sintetico servono interviste fatte ancora meglio. E saper descrivere a parole uno stile visivo, un moodboard, i dettagli che rendono distintivo un brand diventa fondamentale.
- Cosa resta umano: **empatia** (capire cosa c'è dietro un "ciao"), **intuizione e gusto**, **responsabilità ed etica**, e soprattutto **saper formulare la domanda giusta**. Se la domanda è sbagliata, l'output è sbagliato per definizione, e una richiesta lunga all'AI ti brucia mezz'ora e i crediti.
- **Il giudizio finale è del designer.** Delegare all'AI la scelta di cosa entra nel progetto "è il modo migliore per farsi licenziare".
- Esempio di etica: una banca voleva portare gli accessi all'app da una volta a settimana a 3–4 volte al giorno, per vendere più prestiti. Lo studio ha rifiutato: significava creare ansia costante sul proprio patrimonio. L'AI non riconosce un dark pattern; noi sì.
- **Mantenere il controllo** è la base di tutto il corso. Per questo nel corso non si usano strumenti "chiusi" come Figma Make o Claude Design come strumento principale: vanno bene per una demo in un meeting, ma non si può iterare per sei mesi su un'interfaccia fatta così. Edoardo ha precisato: si possono usare anche quelli, purché con questo approccio e non solo quelli.
- Il cliente ha gli stessi strumenti e magari si è già fatto una bozza dell'interfaccia. La differenza la fanno gusto, esperienza, visione e sensibilità: il focus del designer si sposta dal crafting dell'interfaccia a tutto il resto.

## LLM, agenti e coding agent

- **Agentico** è una proprietà del modello: oltre a rispondere, può fare azioni (navigare il web, leggere un sito, cliccare, usare app di terzi). I modelli di frontiera ormai lo sono tutti.
- La chat di un LLM e il **coding agent** sono due prodotti diversi, a volte nello stesso abbonamento, a volte no. **Per il corso serve un coding agent.**
  - Esempi detti a lezione: Perplexity non ha un coding agent; Claude ha sia la chat sia Claude Code; OpenCode Go ha solo il coding agent (pochi dollari al mese).
- Si usa da **CLI** (riga di comando), lanciato dentro la cartella del progetto, non dall'app desktop.
- Due modi di pagare:
  - **abbonamento flat**: una cifra al mese, con limiti di sessione. È la scelta giusta per un designer;
  - **a token / a crediti**: costa moltissimo. Esempio: 20 minuti di lavoro su una presentazione con un agente a crediti sono costati circa 35 euro; un progetto intero può arrivare a 700–800 euro.
- Consiglio pratico di Edoardo: se dovete scegliere e volete qualcosa di pronto, **Claude Code**; con poco budget, **OpenCode Go**.

## Modelli locali

- Modelli *open weight* che si scaricano e girano sul proprio computer (es. con Ollama). Un modello può pesare 30–40 GB, o più: controllare lo spazio prima di scaricarlo.
- Vantaggi: niente abbonamento (ma non "gratis": la macchina lavora a piena potenza e la bolletta qualcuno la paga), **controllo dei dati**, controllo dei costi su larga scala.
- Esempio di Alberto: le trascrizioni delle interviste le fa tutte in locale. L'audio di un'intervista è privato e non va dato a un servizio esterno, e in locale ci vogliono pochi secondi.
- Attenzione alla proprietà intellettuale e al GDPR, soprattutto per i freelance: specificare al cliente dove si mettono i suoi dati e come si trattano. Esempio citato: secondo i termini di Figma, usare certi plugin o Figma Make può trasferire a Figma la proprietà intellettuale di quello che si genera.
- Un modello locale risponde bene su un tema se ha insieme **knowledge base**, eventualmente **fine-tuning**, e **capacità agentiche** (es. cercare sul web).
- Lavorare così è un **compromesso continuo** tra obiettivo del task, modello e costo. Edoardo usa i modelli locali per task specifici e leggeri: anonimizzare dati, creare style guide.

## MCP

- *Model Context Protocol*: permette a un modello agentico di parlare con un servizio esterno (Figma, Notion, Miro, Blender…) senza scaricarne i file nella knowledge base.
- Nel "tunnel" passa **testo**: il modello non "vede" il design di Figma, legge il codice dietro (JSON, HTML, CSS). Quindi contesto, quindi token, quindi crediti.
- **Un MCP consuma moltissimo**, soprattutto con Figma: un componente ben fatto porta con sé anche tutte le varianti nascoste. Alberto non lo usa per Figma, Edoardo sì ma con delle ottimizzazioni.

## Knowledge base: tre strade

- **Fine-tuning**: la conoscenza entra nei parametri del modello. Non consuma finestra di contesto, ma richiede tempo, dati e potenza. Non si fa nel corso.
- **RAG**, **LLM wiki**, **approcci agentici**: modi diversi di recuperare informazioni dal contesto. Cambia quanto e cosa finisce nella finestra di contesto.

## Il metodo: i pilastri

1. **Agnostico rispetto agli strumenti.** Tutto quello che si produce è nostro, in un nostro ambiente; si accende e si spegne lo strumento che serve. Un servizio domani può costare troppo, cambiare o sparire. Esempio: l'Atomic Design è sopravvissuto a Sketch perché non dipendeva da Sketch. "Se domani chiude Claude, dobbiamo poter continuare."
2. **Tracciabilità: Spec Driven Design.** Ricerca, insight, user story, specifiche e interfacce sono collegati. Prima il dato finiva in un report su Miro o in un PowerPoint, e il designer lo interpretava tutto a memoria; spiegare *perché* un bottone stava in alto a destra era difficile. Ora si può risalire dal bottone alla specifica, alla user story, all'insight, fino al dato grezzo. L'interpretazione umana resta, ma non è più l'unica cosa.
3. **Agnostico non vuol dire "uno vale l'altro".** Scegliere lo strumento giusto per il task è una responsabilità. Anche dentro lo stesso abbonamento: un modello leggero per aggiornare un testo o un colore, uno più potente per un compito complesso, un modello specializzato (es. forte sul front-end) per un'interazione 3D.
4. **Costruirsi i propri strumenti.** Il codice diventa una conoscenza "on demand": si può chiedere a un modello un tool specifico per il proprio progetto. Edoardo si è costruito un IDE con strumenti per designer.

- Esempio: le slide del corso non sono un Keynote, ma una pagina HTML sopra una base di dati strutturata. Alberto ed Edoardo ci hanno lavorato la sera prima, contemporaneamente, con due strumenti e due modelli diversi. Il dato è indipendente dallo strumento; un file `.fig`, invece, no.
- Lingua: Alberto lavora sempre in inglese (i modelli sono addestrati soprattutto in inglese, e il progetto può uscire dal contesto locale). Edoardo: documentazione in inglese, ma un prompt al volo in italiano va benissimo.

## Un progetto reale mostrato dal vivo

Alberto ha mostrato un progetto fatto in estate per un grande cliente (nomi coperti): un *proof of concept* (POC) testabile di una piattaforma B2B per gestire i materiali di marketing spediti a migliaia di negozi, che oggi passano per Excel via email.

- La ricerca esisteva già (journey as-is, deep dive, pain point, circa 30 interviste). **Il primo passo non è stato l'interfaccia, ma strutturare la ricerca** in file leggibili dall'AI. Un PDF di 300 pagine si può far leggere, ma costa tantissimi token: meglio file **Markdown**.
- Struttura della cartella del progetto:
  - una cartella dei **materiali grezzi**, solo in entrata (PowerPoint, documenti, trascrizioni dei deep dive fatte in locale, governance, matrice RACI);
  - una cartella **docs** con la conoscenza in Markdown (journey as-is e to-be, pain point, stakeholder, storia del progetto…);
  - le cartelle dei **test utente** e degli asset;
  - **README** in ogni cartella: dicono all'AI cosa c'è dentro, senza che debba leggere tutto;
  - un file **project** che spiega il progetto a qualsiasi AI, perché il progetto non dipende da un'AI specifica;
  - il **front-end**: due HTML, la wiki e il POC.
- La **wiki** contiene un anno di progetto: deep dive con data, partecipanti e decisioni; glossario; fonti. Non era venduta come deliverable, ma il cliente, abituato ai PowerPoint via email, ne è rimasto colpito: ora gliela consegnano comunque.
- **Libreria componenti**: dal brandbook in PDF e da una vecchia libreria Figma (del 2021) Alberto ha fatto *cherry picking* dei pezzi buoni, copiando a mano l'HTML dei componenti da Figma invece di usare un MCP (meno token, e gli serviva solo il 5% del file). Con quei pezzi e un `design.md` con le regole del brand, l'AI ha costruito un "abaco" di componenti codificati: la prima base di un design system. **In tutto il progetto Figma non è stato aperto**, se non per quella scelta.
- Il **POC** funziona davvero: si clicca, gli stati passano da uno step all'altro, le regole tra gli step sono dentro il prototipo. In Figma ci sarebbero voluti mesi per un decimo della precisione. Testa architettura dell'informazione, UI **e logiche del servizio**.
- I **test** (due round con utenti) diventano facili: l'output dei test entra nella stessa base dati dell'oggetto testato, quindi l'AI sa esattamente cosa si sta testando.
- Tecnicamente è il minimo: **un file HTML che legge un JSON**, doppio clic e funziona. Niente database: se chiudi e riapri, riparte da zero. Bastava così, e una collega non tecnica poteva aprirlo senza installare niente.
- **Il prototipo non è produzione.** Si può avvicinarlo alla produzione se lo si decide all'inizio con gli sviluppatori (stesso framework, istruzioni sullo stack nel README). Ma il compito del designer è progettare e validare: tre settimane per collegare un database non sono più design. Linguaggio consigliato: **HTML, CSS e JavaScript senza framework**, il più semplice da capire per un non sviluppatore.
- Se il cliente vuole comunque Figma, c'è un piano B: dall'HTML si può copiare l'interfaccia in Figma come componenti modificabili, non come immagini. Si vedrà più avanti.
- Edoardo ha mostrato anche un suo progetto molto più visivo (una landing per un evento di moda, con interazione basata sul movimento della testa): lì il prototipo è diventato davvero la produzione, perché la complessità tecnica era bassa.

## Setup: i tre mattoni

1. **Repository su GitHub.** La cartella del progetto sul computer, sincronizzata con una copia online: backup, storico, possibilità di lavorare in più persone. Google Drive o iCloud non bastano (niente versioni, "l'ultimo che salva sovrascrive tutto"). Esistono anche versioni di Git su server aziendali. Repository **private**.
2. **Un coding agent**, vedi sopra. Chi ha già un abbonamento che lo include non deve prenderne un altro.
3. **Un IDE** (*Integrated Development Environment*): l'editor dove si lancia l'agente nella cartella, si vedono e si modificano i file. Consigliato **Visual Studio Code**, per le estensioni e la community. Altri citati: Cursor, Zed (leggero), Antigravity di Google (include una piccola quota gratuita dei modelli Gemini: un jolly se finite i crediti).

- I tutor non sono supporto tecnico: per installare GitHub aiutano Claude, un post su Reddit o un collega. Il tempo col tutor serve per il progetto.

## Git in pratica

- Ogni modifica ai file della cartella viene registrata (aggiunta, modifica, eliminazione). Nel pannello **Source Control** dell'IDE si vede cosa è cambiato.
- Si scrive un **messaggio di commit** che descrive le modifiche (anche generato dall'AI), poi **commit e push** per caricare tutto su GitHub. La lista dei commit è lo storico del progetto.
- Con più persone: chi lavora fa push, gli altri fanno **pull** per prendere le modifiche. Nel corso ognuno ha il suo repository.
- **Il flusso da adottare**: si chiede una modifica → si apre il prototipo e si controlla → se funziona, **subito commit e push**. È un checkpoint: se la modifica dopo rompe qualcosa, si torna indietro a qualsiasi commit. I commit sono gratis: più sono piccoli, più è facile tornare indietro.

## I brief

- Due brief, volutamente semplici: l'obiettivo è fare **tutto il processo end-to-end**, non progettare qualcosa di complesso.
  - **Commute**: riprogettare **un momento specifico** di un servizio di spostamento che non sia la propria auto (treno, car sharing…).
  - **Grocery delivery**: riprogettare un momento della spesa a domicilio (non il food delivery): molto più complessa del cibo.
- Si riprogetta un momento, non tutto il servizio. Il momento lo indica la ricerca, oppure lo si sceglie perché sta a cuore (esempio: la prenotazione del treno per chi ha una disabilità).
- Prime domande: chi è l'utente (specifico, non un archetipo: servirà anche per costruire un utente sintetico), quali problemi ha, perché il problema continua a esistere.
- **Tutor**: uno a testa per tutto il corso, assegnato dai docenti; un'ora a settimana, preferibilmente il mercoledì 18:30–21:30, con un po' di flessibilità (ma non la domenica: il lunedì si arriva senza niente).

## Compiti per la lezione successiva

- Avere: account GitHub, IDE installato, coding agent installato, un repository creato e collegato alla cartella.
- Scegliere il brief e rispondere alle prime domande (utente, problema, perché esiste). Se avanza tempo, cominciare a raccogliere materiale come in un normale progetto di design: **come si fa ricerca non cambia**.
- Primo file: un **Markdown** con l'impostazione del progetto (brief scelto, utente, momento dell'esperienza), creato a mano nell'IDE o chiesto all'agente. È soprattutto simbolico: anche un "Hello World" va bene, purché si faccia il primo commit e push. La struttura si costruisce e si cambia nel tempo: "quel file l'ho modificato 40 volte".
- Il corso non insegna come si fa ricerca utente: è dato per acquisito. I docenti manderanno qualche materiale di riferimento a chi lo chiede.
