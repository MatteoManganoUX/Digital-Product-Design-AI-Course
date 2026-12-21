---
title: "Note — Lezione 02 · Ingestion"
date: 2026-12-21
session_date: 2026-10-05
activity: lesson-notes
source: "Registrazione della Lezione 02 (Zoom, 05/10/2026, circa 1 h 50 min), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, ingestion, ricerca, markdown, data-layer, knowledge-base]
status: draft
related: [../wiki/lesson-02.html, ../lessons/01-ingestion.md]
---

# Lezione 02 · Ingestion

Docente: Alberto Andreetto. Lezione di teoria con blocchi pratici: come fare ricerca con l'AI, cosa l'AI deve e non deve fare, poi il formato comune e la knowledge base. La pagina del corso e il capitolo coprono il metodo; queste note tengono quello che è stato detto dal vivo: esempi, risposte alle domande, consigli pratici.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; una parte (un progetto per un cliente mostrato a schermo) non è stata registrata.*

## Come funziona il corso

- Due tipi di lezione: **teoria** (come questa, con un po' di pratica) e **lab** (quasi tutta pratica, come il Research Lab della settimana dopo). In mezzo i compiti: tre ore insieme non bastano per costruire un progetto.
- Le domande si fanno nella call, non in privato: la risposta serve a tutti.
- Da questa settimana ogni studente ha un **tutor** (un'ora, prenotabile il mercoledì): il posto giusto per capire se il research plan ha senso e come organizzare i file.

## L'idea chiave

> La qualità di una ricerca dipende da **come strutturiamo i file e li rendiamo disponibili all'AI**, non da quanto materiale c'è.

- Buttare tutto dentro un'AI sperando nella magia è peggio che inutile: l'AI cerca sempre di **accontentarti**. Non ti dice mai "questa roba è ingestibile"; tira fuori *qualcosa*, fatto male, e tu pensi che sia andato tutto bene.
- Aneddoto: in un progetto reale un team ha caricato le interviste in un progetto di chat **dentro uno zip**. Lì l'AI non può aprire uno zip, quindi non funzionava niente e nessuno capiva perché.

## Ricerca guidata da persone e guidata dall'AI

| | Human-led (field) | AI-led (desk) |
|---|---|---|
| Cosa | Interviste, osservazioni, workshop, shadowing | Desk research, analisi competitiva, trend mapping, lettura di tanto materiale |
| Ruolo dell'AI | Solo supporto: trascrive, organizza; **non conduce mai l'interazione** | Fa il lavoro, meglio e più in fretta di noi; il designer comunque guida |
| Perché | Esitazioni, silenzi, fiducia, quello che *non* viene detto: l'AI non li coglie | Ampiezza e volume |

- Un'AI *potrebbe* condurre un'intervista, ma l'output servirebbe a poco. I lunghi silenzi che i designer usano apposta sono proprio quello che non sa gestire.
- I due tipi di attività producono contenuti diversi nello **stesso formato**, così un'intervista è confrontabile con un'analisi competitiva. *"Se capite questo concetto, siamo già a cavallo."*
- È il designer a decidere quali attività fa lui e quali l'AI.

## In cosa l'AI aiuta nella ricerca

- Prima di tutto la **trascrizione**. Ogni meeting, intervista e test è una fonte: registrare tutto, poi trascrivere. Alberto registra con il telefono e trascrive dopo, non in diretta ("in diretta qualcosa si rompe sempre"), e tiene la **fonte separata** dalla trascrizione.
  - Strumento mostrato: **TypeWhisper** (gratuito) con **Parakeet**, il modello di trascrizione di NVIDIA, scaricato e usato **in locale** (circa 600–700 MB). Ha una *watch folder*: ci metti un audio ed esce la trascrizione in markdown.
- **Riassunti** di documenti lunghi (nessuno legge tutto un report UE di 80 pagine).
- **Traduzione**, **retrieval** (trovare un dato preciso in tutto quello che hai raccolto), **clustering, pattern e trend mapping**: il muro di post-it, che ora l'AI fa meglio.
- **Consenso:** dire sempre che si sta registrando; registrare senza dirlo è illegale. Per le interviste non serve una liberatoria firmata: il consenso si può registrare all'inizio dell'audio. Con gli stakeholder di solito basta chiedere "va bene se registro?" a inizio meeting.

## I mattoni di una base di ricerca

Quattro gruppi di esempio (non esaustivi):

1. **Research plan**: guida tutto. L'AI deve leggerlo per sapere cosa farai: quante interviste, con chi, che desk, che field.
2. **Script e guide**: script delle interviste, guide per il field, checklist per osservazioni o mystery shopping, tutti in un posto solo. Lo script è il dettaglio di cosa chiedi o osservi.
3. **Consenso e recruiting**: liberatorie, come e chi recluti.
4. **Documenti dal campo**: le note prese durante la ricerca.

## Esercizio 1: una bozza di research plan

Tre file a partire dal proprio brief: `plan.md` (il piano completo, da migliorare dopo), un file per un'attività **human-led** (per esempio `interview.md`), un file che **guida l'AI** (per esempio `desk.md`, con tutte le istruzioni che servono all'AI per fare la desk research).

Consigli dati mentre si lavorava:

- **Mettere il brief nel data layer** come `brief.md`: tu il brief lo conosci, l'AI no, a meno che non sia un file.
- Se non sai come si scrive un research plan, non dare il volante all'AI: trova due o tre articoli sul metodo (IDEO, i classici) e mettili prima nel data layer.
- **Leggere e correggere** quello che ha prodotto l'AI: togliere l'intervista agli stakeholder che non farai, aggiungere quella che puoi fare.
- **Dire all'AI i vincoli reali**: una settimana, oltre al lavoro. Vuol dire due o tre interviste, un po' di desk, forse un po' di field, non 12 interviste. L'AI proporrà 18–20 domande per intervista; nessuna intervista ha 20 domande. Valutare la lunghezza è lo stesso controllo che faresti sul piano di un collega.
- Per le interviste: i **temi** li scrivi tu, le domande le fai abbozzare all'AI.
- Va bene anche lavorare in chat finché la risposta è giusta, e poi chiedere un file markdown.
- **Dare ai file un nome che dica il contenuto**: l'AI legge per primo il nome. "interview" dice qualcosa; un soprannome interno non dice niente.
- **Niente spazi nei nomi dei file**: trattini o parole attaccate, altrimenti i riferimenti si rompono.
- Con un abbonamento Claude, per questo progetto, non preoccuparsi dei token usando Opus a effort medio.
- Il field può essere piccolo: fermarsi un quarto d'ora durante il proprio tragitto per osservare è un'attività di field valida.

## Il formato comune: markdown

- **Un solo formato per tutti gli output.** Un PDF e un file markdown non sono confrontabili. I PDF sono il peggior input per un'AI: difficili da digerire e **costosissimi in token**. Per convertirli: chiedere all'AI (costoso se i file sono tanti) oppure, per i più tecnici, un convertitore locale da terminale.
- Perché markdown:
  1. **Testo semplice**: lo legge chiunque e qualsiasi AI, nessun formato proprietario, **nessun lock-in**, nessun export. È coerente con l'approccio del corso, indipendente dagli strumenti: gli stessi file funzionano con Claude, con un modello cinese o con Codex. Un file Word dipende da una funzione di una specifica AI.
  2. **Versionabile**: Git può unire due file markdown modificati; due PDF possono solo sovrascriversi.
  3. **Nativo per l'AI**: i modelli sono addestrati su enormi quantità di markdown.
  4. **Metadati dentro il file**.
- I dati tabellari (per esempio 1.000 risposte di un questionario) vanno in **CSV**, non in Excel.

## Com'è fatta una nota

- **Blocco di metadati** iniziale, identico in ogni file della ricerca: per esempio fonte, data, canale, metodo, confidence, tag. I campi li scegli tu, ma devono essere **generici** (niente che valga solo per le interviste, come "script usato"), così ogni fonte resta confrontabile e facile da scansionare.
- **Corpo diviso in unità**: ogni unità è autoconclusiva e ha un **titolo**, così l'AI salta quello che non le serve e risparmia token.
- **Il nome** è il primo indizio: per esempio `2026-10-12-interview-metro-commuter.md`.
- Le regole (il blocco di metadati, i tag ammessi) vanno in un file di istruzioni: `CLAUDE.md` o `AGENTS.md`. Dire "da adesso in poi…" in una chat non vale niente: la conversazione successiva non lo sa. Quando converti, indica esplicitamente il file di istruzioni ("strutturala seguendo le istruzioni in…").
- **Guardrail per i tag**: elencare i tag ammessi nel file di istruzioni e lasciare che l'AI possa solo *suggerirne* di nuovi. Altrimenti ti ritrovi con centinaia di tag diversi.
- Cosa ti danno i metadati: **scalabilità e retrieval** (per esempio "i trend tra gli over 60" legge solo i file con quel tag) e le **contraddizioni** (l'intervista dice A, il focus group dice B; zone grigie, cose ancora non chiare).

## I cinque passi

1. **Pianificare**: domande, metodo, chi, quando, come.
2. **Raccogliere**: interviste, field, desk. **Solo raccogliere**, senza ancora strutturare: in un progetto reale di tre settimane Alberto ha solo raccolto. Strutturare tutto alla fine è più semplice che farlo un pezzo alla volta.
3. **Trascrivere e strutturare**: revisione riga per riga, aggiungere le proprie note, controllare cosa manca (chiedere all'AI se serve altra desk).
4. **Collegare**: riferimenti incrociati tra le note, tag unificati. I collegamenti li fa l'AI, alla fine.
5. **Indicizzare**: `index.md`, la home page della ricerca: ogni nota con una descrizione. L'AI lo legge per primo per scegliere cosa aprire; un collega nuovo lo legge per capire la ricerca. *L'AI non legge tutto il data layer ogni volta: non è scalabile, va aiutata.*

- **Una trascrizione non è una nota.** La trascrizione grezza è un artefatto; la nota deriva da lei **più le tue note** scritte subito dopo l'intervista (le tue impressioni sono ciò che guida l'AI; con la sola trascrizione tanto valeva far fare l'intervista all'AI). La nota ha il blocco di metadati, le unità e i primi insight.
- **Mai sovrascrivere la trascrizione grezza** con la versione strutturata: ti servirà per aggiungere le citazioni in seguito.

## RAG, e perché qui non lo usiamo

- **RAG** (retrieval-augmented generation): i file caricati in un progetto di chat vengono spezzati in pezzi autoconsistenti, riassunti e salvati in un database. Quando chiedi qualcosa, l'AI cerca nel database, **non nei tuoi file**.
- Per questo una domanda precisa (una cella di un Excel enorme) fallisce o riceve una risposta inventata.
- Il corso lavora direttamente sul **data layer**: l'AI legge i file veri dentro l'IDE. Il RAG va comunque conosciuto: è ovunque e ve lo chiederanno.

## Il data layer

- **Data layer** = il sistema di cartelle con le informazioni su cui lavora l'AI.
- **Una fonte per file**, un argomento per file (come un'idea per post-it).
- **Cartelle con nomi che significano qualcosa** (per esempio note di ricerca, trascrizioni, raw), non `01`, `02`: il nome della cartella è un'informazione per l'AI.
- Struttura suggerita commentando il repo di uno studente: una cartella **raw** per il materiale non lavorato, una cartella `research` divisa in **guideline** (piano, script) e **output**.
- Metadati coerenti che le note siano 10 o 200.
- Le cartelle vuote non vanno su Git.

## Scegliere lo strumento in base al compito

- Non esiste uno strumento per tutto, esiste lo strumento giusto per il compito.
- **Esplorazione** (accesso al web, ampiezza): desk research, analisi competitiva, trend mapping. Si può usare anche la chat di Claude e poi salvare il risultato in markdown.
- **Ragionamento** (contesto lungo, profondità): analisi dettagliata di documenti lunghi. Il modello lo scegli tu nel menu dei modelli.
- Tante fonti di tipo diverso: dividerle in file autoconsistenti (`papers.md`, `forums.md`…) quando sono tante; un file unico va bene quando sono poche.
- **Dare un grado a ogni fonte** (primaria / secondaria / terziaria) e a ogni nota una **confidence** (alta / media / bassa), entrambi come metadati. Un report di McKinsey o dell'UE deve pesare più di un'osservazione fatta in banchina o di un gruppo Facebook; altrimenti l'AI li pesa allo stesso modo.
- **Verificare ogni citazione.** Se le chiedi delle citazioni, l'AI le inventa per accontentarti. In un progetto reale ha continuato a inventarle anche dopo che le era stato detto di non farlo, "perché non volevo deluderti". Se una citazione è troppo bella per essere vera, chiedi il punto esatto della trascrizione.
- **Tracciare tutto**: ogni insight deve dire da dove viene, altrimenti nessuno può dire che non è inventato.

## Strumenti visti di passaggio

- Il repo del corso di Alberto: knowledge base, lezioni, slide come template HTML, wiki; l'interfaccia della wiki è uscita da un solo prompt (circa un quarto d'ora di lavoro).
- **Zed** come IDE, con **OpenCode Go** (qualsiasi modello, per esempio GLM) e **modelli locali** (per esempio Qwen) selezionabili direttamente; **Ollama** è il server che fa girare i modelli locali. I modelli locali arrivano più avanti nel corso.
- In VS Code, assicurarsi di scrivere nel pannello di **Claude**, non nella chat di Copilot.

## Compiti per il Research Lab

1. Un **research plan** strutturato (cosa, come, quando).
2. Almeno **un'attività per tipo**: una human-led (un'intervista o un'osservazione sul campo) e la desk research fatta dall'AI, **letta e controllata**.
3. Una prima forma del **data layer**: cartelle, nomi dei file, metadati. `index.md` può aspettare: lo si fa insieme.

- Il minimo: un paio di interviste e un po' di desk research. Va bene intervistare amici o compagni di corso che corrispondono al target.
- Se un'intervista è davvero impossibile, si può **simulare**, ma allora bisogna scrivere anche la trascrizione simulata **e** le proprie note su di essa.
