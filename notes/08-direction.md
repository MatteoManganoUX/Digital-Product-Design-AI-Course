---
title: "Note — Lezione 08 · Direction"
date: 2026-12-23
session_date: 2026-11-18
activity: lesson-notes
source: "Registrazione della Lezione 08 (Zoom, 18/11/2026, circa 3 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, direction, specifiche, prototipo, web-components, git, wireframe, contesto]
status: draft
related: [../wiki/lesson-08.html, ../lessons/05-direction.md, 07-scaffolding.md]
---

# Lezione 08 · Direction

Docente: Edoardo Torda. La lezione doveva essere sulla direzione visiva (la moodboard), ma è diventata quasi tutta un lab: lanciare le specifiche una alla volta e trasformarle in un primo prototipo funzionante, brutto ma completo. La moodboard slitta alla lezione successiva. Erano presenti in pochi, quindi molto spazio a domande e revisioni a schermo condiviso. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi. Non sono nelle note l'attesa iniziale e la pausa, dove la trascrizione automatica è illeggibile.*

## L'idea della lezione

Oggi le interfacce le fanno tutti: con un abbonamento a un coding agent chiunque produce un'interfaccia carina e funzionante. La differenza tra un professionista e un amatore, oltre a preparazione e sensibilità, è **l'approccio e la governance del progetto**. Il problema non è fare l'interfaccia, ma iterarci sopra per settimane: modifiche, nuove feature, richieste del cliente. Lo scaffolding della lezione 07 era il primo tassello; oggi si costruisce sopra quella struttura, un passo controllato alla volta.

## La specifica 00 di fondamenta

Un trucco che Edoardo ha imparato con l'esperienza: aggiungere una specifica che **non deriva dalle user story**, la numero 00, che mette le basi tecniche del progetto. Il prompt suggerito:

- crea una specifica 00 che metta le basi tecniche del progetto;
- solo front-end, niente back-end né API, perché serve a testare interfaccia, interazione e UX (dire anche il perché);
- usa i dati mock nella cartella dei dati;
- usa i web component per la UI;
- strutturala come le specifiche che esistono già, per uniformità.

Deve dire **come** si vuole il prototipo, non **cosa** deve fare: niente feature applicative, quelle arrivano dalle specifiche successive. A chi è uscita una specifica 00 troppo dettagliata (con già componenti e schermate del progetto) è stato detto di cancellarla.

**File di istruzioni e specifica non sono la stessa cosa.** Il file di istruzioni contiene regole valide sempre, che il modello legge per fare un altro compito ("crea un bottone, seguendo queste regole"). La specifica *è* il compito. Per questo lanciare la 00 come prompt funziona meglio che averla solo nelle istruzioni: il modello comincia subito a posare i mattoni nel modo giusto, e tutto ciò che costruisce dopo segue quella base. Non è obbligatoria: se il file di istruzioni è fatto bene, la prima specifica funzionale la rispetta comunque. Ci si accorge alla prima specifica se non è così (un unico HTML gigante) e si chiede un refactor.

Edoardo nella stessa specifica 00 mette anche il **contesto del progetto**: cos'è l'app, a cosa serve, se si incastra in un'app esistente. Vedi più sotto.

## I web component

Sono i componenti di Figma nel codice (anzi, il contrario: i componenti di Figma vengono da lì). Ogni pezzo di UI diventa un file a parte: il modello legge solo il file che deve modificare, le modifiche restano circoscritte, se qualcosa si rompe si annulla solo quel file, e si spendono meno token.

Un web component contiene nello stesso file logica (JavaScript), stile (CSS) e struttura (HTML). È l'eccezione alla regola della lezione 07 di separare i linguaggi, perché un componente deve essere autosufficiente. I file restano piccoli (un bottone, un toast, un badge: decine di righe), quindi il problema del file gigante non si pone.

Le cartelle `css/` e `js/` dello scaffolding servono ancora, per ciò che è globale:

- un CSS di reset, che azzera gli stili di partenza del browser;
- `tokens.css` con colori e spaziature come variabili. I componenti usano le variabili (per esempio `var(--space-lg)`), non i valori: cambiando il file dei token si aggiornano tutti i componenti. È esattamente come variabili e stili in Figma, con token globali, alias e specifici.

Se il modello, applicando la specifica 00, cancella le cartelle `css/` e `js/` perché ora c'è la cartella dei componenti, gli si chiede di rimetterle.

**Due termini emersi durante l'esercizio.** Il modello ha chiesto se usare lo *Shadow DOM* (il DOM è la pagina; lo Shadow DOM è uno spazio dove il sistema dei web component assembla i pezzi prima di inserirli nella pagina) e il *local storage* (per ricordare lo stato quando si ricarica la pagina). Risposta: sì a entrambi, per ora. Ma è un compito a lungo termine: non conoscere la sintassi va bene, perché il codice lo scrive il modello; i concetti invece vanno imparati, come a suo tempo si è imparato cos'è un componente o un auto layout. Dire sempre "sì, fai tu" senza capire non è un metodo.

## Lanciare le specifiche, una alla volta

Due modi equivalenti: copiare il contenuto della specifica nel prompt, oppure scrivere "esegui quanto scritto in @nome-specifica". Per la prima specifica conviene aggiungere "seguendo le istruzioni in @nome-file-di-istruzioni"; dalle successive il modello continua su quella linea.

**Mai tutte insieme.** Una specifica, si controlla, se va bene commit (e push), poi la successiva. Se se ne lanciano venti e l'ultima fa un disastro, bisogna tornare indietro di tutto. Dobbiamo avere il controllo di un lavoro che non facciamo noi: l'accountability è nostra. E ogni specifica ha il suo commit, quindi la storia del progetto racconta cosa è stato fatto e quando.

**Commit non è inviare un prompt.** Commit è il salvataggio di uno stato su Git, con un commento; il prompt è un messaggio al modello. Commit e push sono due cose distinte: il commit salva in locale, il push carica sul repository online. Di solito si fanno insieme, ma senza connessione (in treno) si possono fare solo i commit e il push dopo. Attenzione: se il computer si rompe, i commit non caricati sono persi.

Cosa si è visto in pratica con Git:

- **annullare le ultime modifiche** non ancora salvate: dal pannello Source Control, selezionare i file e "Discard changes". Funziona bene solo se si fanno commit frequenti, altrimenti in quella lista c'è tutto e non si capisce cosa buttare;
- **eliminare un commit** già fatto: lo si può chiedere al modello, che ha accesso al terminale, magari passando il codice del commit. Col tempo conviene saperlo fare senza;
- **nella storia solo cose testate**: chi sviluppa spesso fa commit di tutto e rivede dopo; per un designer è meglio controllare prima e fare commit solo quando si è sicuri;
- **messaggi di commit che dicono qualcosa**: anche generati dall'AI (le stelline nell'IDE), ma vanno controllati. "Fix" non racconta niente di quel checkpoint;
- **far fare commit e push automatici al modello dopo ogni prompt** salva comunque le cose, ma salta il controllo. Meglio fare il commit a mano, dopo aver aperto e provato la pagina; il pulsante nell'IDE non spende token.

## Il server locale

Il modello dice di avviare un server Python per vedere il prototipo. Serve perché con i web component non basta il doppio clic su `index.html`: bisogna simulare sul proprio computer quello che fa un sito vero su un server. È un piccolo compromesso sulla semplicità, accettato per poter usare i componenti.

Se non si sa avviarlo, lo si chiede al modello. Il percorso che descrive Edoardo: prima lo si chiede al modello e si capisce a cosa serve; poi si scopre che è una riga da terminale e la si lancia senza spendere token; poi la si salva; poi magari ci si costruisce un piccolo strumento. "Se non sapete fare una cosa, chiedetela al modello" è il messaggio che vuole lasciare più di ogni altro.

## Cosa controllare dopo ogni specifica

Il primo controllo è solo **funzionale**: ci sono tutte le cose della specifica? Funzionano, cliccando? I dati sono inventati (è giusto: il file di istruzioni dice di usare dati mock).

Le specifiche sono il nostro wireframe, quindi si prendono le decisioni che si prenderebbero in fase di wireframe. Se si vede già che un blocco va spostato, che un bottone dovrebbe essere uno slider, che una cosa non è una pagina ma una modale, lo si chiede con un prompt in più, senza spenderci troppo tempo: ci sarà un momento per rifinire. Lo stile invece aspetta.

**Queste modifiche non vanno riportate nelle specifiche.** La specifica descrive il comportamento; bottoni, posizioni e dimensioni sono dettagli di interfaccia, il fine tuning di quando si "smanetta" su Figma con la musica in cuffia. Documentare tutto rischia di confondere un modello futuro (un documento dice dove vanno i bottoni, poi uno stile dice un'altra cosa). Il commit con un buon messaggio basta a tracciare la decisione. E le specifiche non si riusano su un altro progetto: da qui in poi tutto è verticale sul progetto, si riusano solo istruzioni e scaffolding.

**Casi d'uso diversi nello stesso prototipo** (utente senza tratta impostata, treno in ritardo, treno cancellato, primo accesso): non conviene fare un prototipo per caso, perché poi ogni modifica va fatta quattro volte. Due strade:

- uno switch visibile nel prototipo, che chiede all'inizio quale caso testare (come si faceva in Figma con flussi diversi);
- la preferita da Edoardo: un **file di configurazione** con i casi e un valore vero/falso per ciascuno. Il prototipo lo legge all'avvio e mostra solo il caso attivo. Più versatile, non sporca l'interfaccia, e funziona anche su telefono dove non c'è spazio per gli switch.

## Mancano l'architettura e il contesto

Il problema più comune emerso dalle revisioni: le specifiche dicono cosa fa una funzione, ma non dove sta, in che ordine, dentro quale pagina. Il risultato sono blocchi sparsi su una pagina sola.

- **L'architettura dell'informazione** andava fatta in fase di ricerca, insieme a touchpoint e personas. Se manca, la si ricava adesso dalle user story: si chiede al modello una bozza di architettura, la si rilegge e la si corregge (quasi sicuramente non seguirà quello che avevamo in mente). Non c'è un template che sostituisca il processo di design: se capisci che serve una system map o un'architettura, la fai, come nel design tradizionale. Cambia solo l'output finale, le specifiche.
- **Il contesto del progetto**: un prompt (o meglio, una parte della specifica 00) che spiega a grandi linee cos'è l'app, a cosa serve, se si incastra in un'app esistente. Si può partire dal file di concept fatto nella lezione 05, che era proprio il riepilogo del progetto. Il contesto cambia come le pagine vengono costruite: dopo averlo dato, si ricontrolla, commit, e si va avanti.

Per chi progetta una funzione dentro un'app che esiste già: la specifica deve raccontare dove si inserisce (per esempio "nella pagina lista prodotti c'è una funzione che si chiama…"). Si può anche mandare uno screenshot dell'app esistente come riferimento, ma dicendo esplicitamente di prendere solo la struttura (tab bar, navigation bar, lista, icone) e non lo stile, altrimenti il modello copia anche quello.

Un altro consiglio a chi ha un prototipo con una sola pagina (per esempio un assistente in chat): è un pretesto per imparare il metodo, quindi conviene arricchirlo. Inventare qualche pagina in più, o far comparire nella chat card, grafici e altri elementi di interfaccia, così il lavoro sullo stile nelle prossime lezioni avrà qualcosa su cui esercitarsi. E le specifiche devono descrivere l'interfaccia, non la logica dell'assistente: tutto resta simulato.

## Progettare resta il nostro lavoro

Un esempio nato a fine lezione: una lista della spesa incollata, che il prototipo divide in prodotti solo se ci sono le virgole. Copiando dalle note del telefono le virgole non ci sono. Non è un problema tecnico: è una decisione di progetto (separatori, oppure un modello AI che interpreta il testo, con i suoi casi ambigui). Si potrebbe anche collegare un vero modello AI tramite API, che si paga a parte rispetto all'abbonamento, ma ora la priorità è progettare l'esperienza.

E sui piani di lavoro generati dal modello (lancia la specifica, prova, valuta, itera): vanno bene, ma il piano deve essere il nostro. Prima si capisce il processo, poi si automatizza; altrimenti si finisce a dire "ok, ok, ok" a tutto.

## Compiti per la lezione successiva

1. Se non è fatta, la specifica 00 con basi tecniche e contesto del progetto (o almeno un prompt di contesto che citi il file di concept).
2. Se manca, una bozza di architettura dell'informazione, ricavata dalle user story e corretta a mano.
3. Lanciare tutte le specifiche, una alla volta: controllare, sistemare con prompt in più se serve, commit e push, poi la successiva.
4. Arrivare con un prototipo brutto ma navigabile, con tutte le funzionalità, e una lista delle cose che non vanno.

Nella prossima lezione: un'ora di domande, poi la moodboard. Non solo di stile, ma anche con riferimenti di UX (anche da interfacce con uno stile che non piace). Più avanti, andata e ritorno con Figma per le parti troppo complesse da descrivere a parole: importare il prototipo come layout modificabile, con l'auto layout già fatto, ridisegnare a mano solo dove serve, e riportarlo nel codice.
