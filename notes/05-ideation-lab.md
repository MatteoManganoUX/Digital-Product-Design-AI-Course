---
title: "Note — Lezione 05 · Ideation Lab"
date: 2026-12-22
session_date: 2026-10-26
activity: lesson-notes
source: "Registrazione della Lezione 05 (Zoom, 26/10/2026, circa 3 h), trascritta in locale; la trascrizione non è pubblicata"
author: "Matteo Mangano"
channel: course
tags: [note, ideation, how-might-we, concept, cluster, prioritizzazione, direzione, prompt]
status: draft
related: [../wiki/lesson-05.html, 04-synthesis.md]
---

# Lezione 05 · Ideation Lab

Docente: Alberto Andreetto. Lezione di tipo **lab**, l'ultima con Alberto prima della parte con Edoardo Torda. Il percorso della serata: dalle user story agli How Might We (a mano), soluzioni a mano, soluzioni con l'AI, unione e cluster, prioritizzazione, documento di direzione. Ogni passaggio con revisioni a schermo condiviso. La pagina del corso copre il metodo; queste note tengono quello che è stato detto dal vivo: esempi, risposte alle domande, errori corretti durante le revisioni.

*Note scritte con parole nostre dalla registrazione. Nomi e domande dei compagni sono esclusi; gli esempi presi dai loro progetti sono riportati senza nomi. Non sono nelle note i tratti in cui la trascrizione automatica è illeggibile.*

## L'idea della lezione

- L'AI aiuta ad **allargare il ventaglio** di soluzioni. Ma è il designer a decidere quali idee sono **rilevanti, di valore e fattibili**: il controllo su cosa va avanti resta nostro.
- Avvertimento esplicito di Alberto: non uscire dal corso pensando di essere designer perché l'AI fa il lavoro. Al colloquio vi chiedono di lavorare con i post-it, e bisogna sapere da dove partire.
- Fino a oggi l'AI è stata usata in modo **estrattivo** (tirare fuori insight da dati che avevamo). Da oggi è anche **generativa**: crea cose che prima non c'erano. Resta però **ancorata alla catena**: si genera solo partendo da HMW collegati alle user story, altrimenti escono idee di cui nessuno ha sentito il bisogno nella ricerca.
- Punto di partenza: tre documenti separati (touchpoint, feature, user story), più eventualmente quello delle contraddizioni. Non un unico documento di sintesi.

## 1. How Might We, a mano

- Forma fissa, come le user story: **How might we [fare cosa] for [chi] in [quale circostanza]**. Si porta dietro chi, circostanza e valore della user story da cui nasce.
- **Uno per user story.** Si comincia da quelle più interessanti; non serve finire tutto a lezione.
- **In un file separato**, con il riferimento alla user story (o la user story copiata accanto), per non rompere la catena.
- Si scrivono **a mano**: ci vuole pochissimo e vale di più se ci metti la testa. Alberto ha condiviso un prompt, ma con la precisazione che generare gli HMW con l'AI "non è il massimo".
- **Il bilanciamento**: troppo stretto e dentro c'è già la soluzione; troppo largo ed è una domanda generica sulla vita, che non serve.
  - Troppo stretto: "come possiamo mostrare un countdown del ritardo sul tabellone?" (c'è un solo modo di rispondere).
  - Giusto: "come possiamo spiegare un ritardo inspiegabile a chi aspetta in banchina guardando il tabellone?" (countdown, notifica, annuncio al megafono...).
  - Troppo largo: "come possiamo migliorare il viaggio serale?".
- **La prova del nove**: se il tuo HMW è una delle risposte a una domanda più alta, è troppo stretto.
- Le parole contano, perché poi gli HMW vanno all'AI: "come facciamo a far **monitorare** il treno" genera idee di monitoraggio; "come facciamo a far **sapere**" è un'altra cosa. Non mettere nell'HMW l'azione che porta all'obiettivo.

Correzioni emerse dalle revisioni:
- Un HMW sul permettere ai coinquilini di **taggare** i prodotti come condivisi o personali era troppo stretto: il tagging è una delle soluzioni. Meglio: come aiutare chi fa la spesa in gruppo a distinguere cosa è di chi, senza attriti.
- Se l'HMW esce troppo stretto, a volte il problema è a monte: è la **user story** che contiene già una soluzione ("voglio che il prodotto compaia in cima alla lista"). Va corretta lei.
- Un HMW fatto di sola prima parte ("come possiamo spingere la spesa di gruppo") è troppo largo: mancano per chi e in quale circostanza, che spiegano il perché.
- Riformulare la user story come domanda, anche quasi parola per parola, è esattamente quello che serve.
- Se due HMW differiscono solo per la circostanza, ma la domanda è la stessa, se ne tiene uno.

## 2. Soluzioni a mano

- Si prende l'HMW più interessante (quello più vicino al cuore del servizio) e si scrivono **una decina di soluzioni a mano**. Qui c'è quello che hai progettato tu come designer: se avevi già un'idea, deve essere uno dei concept.
- "Questa mezz'ora è il motivo per cui vi pagano": è dove il designer fa la differenza, e si farà **sempre a mano**.
- Perché dieci: le prime due o tre sono ovvie, quelle interessanti arrivano dopo.
- Valgono tutte le tecniche classiche di ideazione: l'AI non le sostituisce.
- **Si diverge**: anche idee poco realistiche vanno bene, la fattibilità ora non conta. Meglio partire da un'idea "wow" e abbassarla verso il fattibile che il contrario, che è quasi impossibile. Alberto ha chiesto idee "più frizzantine".
  - Esempio: per il prodotto preferito esaurito, invece di "sezione alternative", "fai un video della dispensa e il servizio sa già cosa proporti". Se poi non si può fare, si scende a una lista di preferenze, ma il concetto resta.
- "Gamification" non vuol dire fare un gioco.
- Basta un'idea per riga, senza strutturarla troppo. Non limitarsi a un canale (un forum, una notifica) quando il concetto è più ampio: "un sistema con cui chi è alle fermate precedenti avvisa gli altri".
- Per ora **tutte le liste insieme** in un file, anche se gli HMW sono diversi: unire e separare file costa poco.
- Si chiude con un commit, come ogni passaggio.

## 3. Soluzioni con l'AI

- Non "dammi delle idee": la risposta vale quanto la domanda. Per esempio "dammi 12 concept in almeno 3 direzioni diverse, queste".
- Nel prompt chiedere di **non valutare** e **non prioritizzare**: il giudizio lo vogliamo tenere noi, e farlo fare ora "sporca" la prioritizzazione successiva.
- **In un file separato** da quello scritto a mano, con un nome chiaro (per esempio soluzioni-a-mano e soluzioni-ai): pensa al collega che lo apre.
- Dire all'AI quali soluzioni hai già, così non le ripete.
- Il prompt di esempio è generico (sul pendolarismo): va adattato alla propria struttura di cartelle e file. Condividerlo prima di lanciarlo aiuta a trovare gli errori.
- Con tanti HMW, meglio farli generare **uno alla volta**: 12 idee per 30 HMW sono 360 righe da leggere tutte insieme.
- **Iterare**: se le idee vanno tutte in una direzione, l'HMW o il prompt ha dato un bias. Chiedere di cambiare direzione.
- L'AI fa **esattamente** quello che chiedi: un prompt che chiedeva 12 concept "per due domande" ne ha prodotti 6 e 6.
- Le **allucinazioni** sono rumore e si cancellano. Le idee senza senso anche se fattibili (es. "chiedere all'utente se congelerà il prodotto") si tolgono: ora si giudica il valore, non la fattibilità.
- Se i dati di ricerca vengono da un solo tipo di persona, l'output porta lo stesso bias fino alla fine (es. user story stereotipate perché le intervistate erano tutte donne).
- Esempio dal vivo: le idee dell'AI erano più banali di quelle scritte a mano. Normale: è il momento di guidarla verso un'altra direzione.

## 4. Unire e fare cluster

- Si crea un **file nuovo** con tutte le soluzioni (a mano e AI), una dopo l'altra, togliendo quelle che non ha senso portare avanti. A questo punto **uno vale uno**: non conta più chi le ha generate.
- Si raggruppano **per direzione**, non per momento del percorso. Una feature dell'onboarding e una del checkout che usano gli stessi dati dell'onboarding vanno insieme.
- In un progetto normale escono 3–5 gruppi.
- Poi si **marca** chi ha generato cosa (tu o l'AI). Non serve al design ma a controllare: **un cluster fatto solo di idee tue** vuol dire che non hai chiesto all'AI di andare anche in quella direzione; **uno solo dell'AI** può essere un'area in cui non avevi idee, o un'opportunità.
- Si può fare a mano o con l'AI, ma le idee vanno lette tutte: devi sempre poter spiegare al cliente **perché** hai fatto quei gruppi. "L'ha deciso l'AI" non è una risposta.
- Chiedere all'AI di dare un ID a ogni idea e una colonna con gli ID per cluster, per vedere se ha messo la stessa idea in più gruppi.
- Le idee che non entrano in nessun cluster sono **feature isolate**: o sono così importanti da portarle avanti comunque, oppure si lasciano cadere a favore di una famiglia che porta più valore.
- A lezione tutto è compresso: in un progetto vero questa parte dura giorni o settimane.

## 5. Prioritizzazione

- Ora si converge (secondo diamante del Double Diamond) e la fattibilità torna a contare.
- **Tre assi classici**: **valore** per l'utente finale, **fattibilità**, **rilevanza** per il brief. Una feature di valore e fattibile, ma che risponde a una domanda che il cliente non ha fatto, non va avanti. Quando c'è, si aggiunge il **valore per il business**.
- Scala a scelta (forte/debole/fuori, binaria o numeri). **Con i numeri, sempre una scala pari** (1–4, 1–6): con una scala dispari metà delle persone risponde il valore centrale per non prendere posizione, e quel valore non dà nessuna informazione. Vale anche per utenti e stakeholder. (Aneddoto: chiedi all'AI un numero da 1 a 10 e ti dirà 7.)
- **Un concept che non risale a nessuna user story si cancella**: è un'idea che ti portavi dietro e volevi infilare a forza.
- Si possono **pesare** gli assi (es. 40% valore utente, 20% business, il resto fattibilità) e far calcolare all'AI la classifica: prima si faceva a mano su Excel, per ore.
- Con il cliente, di solito, si fa al muro con i post-it.
- Si tagliano le idee deboli su tutti gli assi; sommando i punteggi per famiglia si vede quali famiglie portano più valore.
- **Nessun numero fisso** di idee da salvare: fissarlo vuol dire tagliarne di buone o tenerne di deboli.
- Prima di tagliare un'idea di grande valore ma poco fattibile, provare a **modificarla** per alzare la fattibilità mantenendo il valore.
- Chiedere all'AI la **motivazione** di ogni punteggio ("perché 6 e non 8 o 4?"); se valuta tutto alto, va ricalibrata.
- Un asse "innovazione" va definito: innovazione rispetto a cosa? Per esempio "quanto la feature è già presente in competitor o comparable".
- La rilevanza aiuta a non prendere tangenti senza accorgersene.

## 6. Il documento di direzione

- Ogni **famiglia è una direzione** (es. "guidata dall'AI", "scelta all'utente", "usa i dati dell'onboarding"). Ci si aspetta una direzione grande, al massimo due, non cinque.
- Un documento per direzione, **autoconsistente**: nome, un paragrafo su cosa fa, per chi e in quali momenti, le ragioni della scelta, le feature che hanno passato il taglio con i **touchpoint** da cui nascono.
- Non va scritto "15 su 49 hanno passato il taglio": a chi lo usa dopo non serve.
- Il prompt va guidato: "prendi tutto dalla cartella e scrivi il documento" dà un risultato generico (come buttare tutti gli ingredienti nella planetaria). Meglio: "la famiglia è questa, le feature sono queste, per ognuna recupera l'HMW e i touchpoint". Il cluster lo scegli tu.
- **Le idee tagliate non si cancellano**: vanno in un file a parte. Servono se tra settimane torna utile un'idea, e per spiegare a uno stakeholder perché la sua idea non entra (è simile a una già valutata, aveva punteggi bassi).
- Questo documento è l'**input della Specification**, la lezione successiva con Edoardo Torda.

## Riflessioni emerse

- Aggiornare `index.md` man mano con i nuovi file: è il primo file che l'AI legge. Non servirà elencare i singoli HTML del prototipo.
- Il metodo non inventa un processo nuovo: Double Diamond e attività sono quelli di sempre, fatti in modo diverso.
- L'AI non serve ad avere idee migliori delle nostre ("se l'obiettivo è quello abbiamo perso in partenza"): serve a **tracciare tutto** e a non perdere pezzi, come l'insight dimenticato che salta fuori dopo un mese.
- Il vantaggio dell'AI non è fare le stesse cose in meno tempo, ma **con lo stesso tempo arrivare a una qualità più alta**: invece di un PDF dopo tre settimane, una piattaforma di ricerca consultabile dal cliente, con insight più ancorati.
- Il metodo crea più sovrapposizione tra design e sviluppo: non una sfida, un modo di collaborare meglio.
- Il cliente innamorato di un'idea è la cosa peggiore in un progetto: una prioritizzazione motivata permette di tagliarla con ragioni analitiche, non perché "il cliente sbaglia".
- Le famiglie sono le **direzioni progettuali** da proporre allo stakeholder: di solito si sceglie un pacchetto di feature legato a un concept unico, più facile da comunicare e da valutare come ritorno.

## Compiti per la lezione successiva

- Sistemare quello che si è fatto di corsa a lezione: rileggere l'output, correggere HMW, soluzioni, cluster e punteggi.
- Arrivare alla Specification con **almeno una direzione chiara**: sapere esattamente dove si vuole andare e cosa implementare.
- Le slide, i prompt della serata e la bibliografia sono sul sito del corso. Nota: il prompt "02" manca perché l'attività 02 (soluzioni a mano) si fa senza AI; il suo corrispettivo con l'AI è il prompt 03.
- Alberto torna più avanti per la lezione sullo user test.
