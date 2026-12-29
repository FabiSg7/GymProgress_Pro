# 💪 GymProgress Pro

**GymProgress Pro** è una **Progressive Web App (PWA)** per il tracciamento degli allenamenti in palestra, pensata per l'uso da smartphone. Ti permette di pianificare la scheda, registrare le serie effettive, seguire i target di progressione settimana per settimana e monitorare l'andamento del volume nel tempo — **tutto offline, senza account e senza server**.

I dati restano **solo sul tuo dispositivo** (nel `localStorage` del browser); non vengono inviati da nessuna parte.

---

## ✨ Funzionalità

- **🏋️ Workout** — Selezioni fase/settimana, giorno ed esercizio; l'app calcola il **target programmato** e registri le serie realmente eseguite (peso × ripetizioni).
  - ⏱️ **Timer di recupero** integrato: **si avvia da solo** dopo il salvataggio di una serie e riparte dal tempo pieno; resta comunque libero di **pausa / riprendi / reset** in qualsiasi momento. Avviso a fine tempo (vibrazione + segnale acustico). Con recupero 0 non compare.
  - 🔢 **Serie mancanti** accanto a *Registra Serie*: **(3)**, **(2)**, **(ultima)**, **(concluso)**.
  - ⏭️ **Auto-avanzamento**: al salvataggio di un esercizio passa in automatico al successivo → a giorno completato al giorno dopo → a settimana completata alla settimana dopo → a programma finito ricomincia da Settimana 1 · Giorno 1. I giorni senza esercizi vengono saltati. La selezione manuale di settimana/giorno/esercizio resta sempre disponibile.
  - 🔀 **Più esercizi in corso**: ogni esercizio tiene le sue serie finché non premi **✅ Esercizio Completato**, anche se passi a un altro o chiudi l'app. Nel menu quelli iniziati sono segnati (*Panca · 2 serie in corso*).
  - ⚠️ **Avviso *Esercizio non completato***: a fine giorno, o riaprendo l'app dopo più di 4 ore, chiede che cosa fare delle serie lasciate a metà: **Salva**, **Completa** o **Elimina**.
  - 🔗 Supporto **Super Serie** (esercizio A + B in coppia): il secondario viene registrato insieme al primario (niente doppio conteggio del volume).
  - 🔄 Supporto **Circuito** (N esercizi in fila senza pausa, poi un recupero, ripetuto per più giri): registrazione un giro alla volta, peso opzionale, ogni esercizio ha la sua linea di volume.
  - ⏱️ Supporto **esercizi a tempo** (plank, wall sit, farmer's carry…): misurati in secondi con un **cronometro** integrato, sia standalone sia dentro circuiti/super serie.
  - Badge "**Ultimo fatto / Prossimo**" con il nome dei due giorni, per non perdere il filo della rotazione.
- **📅 Programma** — Crei e modifichi la scheda: giorni, esercizi (serie, ripetizioni, peso, recupero, nota logistica), riordino su/giù degli esercizi e **archivio** di più schede salvate. Caricando una scheda dall'archivio, o creandone una vuota, scegli se **conservare lo storico**. Puoi modificare la scheda anche durante un allenamento: le serie in corso restano al loro esercizio.
- **📊 Analisi** — Grafico a linee per ciascun esercizio: il **tonnellaggio** (somma di peso × ripetizioni di ogni serie) quando c'è il carico, le **ripetizioni** o i **secondi** totali quando non c'è, entrambe le linee se l'esercizio ha sedute con e senza carico. Toccando un punto vedi da quali serie viene il valore.
- **📜 Impostazioni & Storico** — **Backup Esporta/Importa** in JSON (per cambiare telefono senza perdere i dati), pulizia dello storico e reset totale. Lo **storico** delle serie registrate è **raggruppato per giorno** e si consulta con una **ricerca per nome dell'esercizio e per giorno**.

### Modelli di progressione

| Modello | Descrizione |
|---------|-------------|
| **Protocollo Brunaccioni** | Mesociclo di **7 settimane**: 3 di accumulo del volume (serie crescenti a carico fisso), 3 di intensificazione (+5% di carico, una rep in meno, serie che riaccumulano) e **1 di scarico**. Porta anche il **RIR** (ripetizioni in riserva) settimana per settimana, secondo la **classe** che dichiari sull'esercizio (fondamentale / complementare / isolamento). A fine ciclo propone il **consolidamento dei carichi**: la nuova base è il peso più alto tenuto in tutte le serie previste. |
| **Personalizzata** | Durata ciclo a piacere, con progressione: incremento lineare del carico (+kg/settimana), incremento lineare delle ripetizioni, tabella settimana‑per‑settimana, o gestione libera. |

---

## 🚀 Come si usa

Essendo una PWA statica, **non richiede installazione né build**: bastano i file della cartella `gymprogress-app/`.

### Uso locale rapido

Apri direttamente `gymprogress-app/index.html` nel browser.

> ⚠️ Il **Service Worker** (funzionamento offline) e alcune funzioni PWA richiedono un contesto servito via `http(s)://`: aprendo il file con `file://` l'app funziona, ma il caching offline potrebbe non attivarsi. Per l'esperienza completa, servila con un piccolo web server locale.

### Con un web server locale

```bash
cd gymprogress-app

# Opzione A — Python 3
python -m http.server 8000

# Opzione B — Node.js
npx serve .
```

Poi apri **http://localhost:8000** nel browser.

### Installazione su smartphone (PWA)

1. Apri l'URL dell'app (servita via HTTPS) nel browser del telefono.
2. Usa **"Aggiungi alla schermata Home"** (Android/Chrome) o **Condividi → Aggiungi alla schermata Home** (iOS/Safari).
3. L'app si avvia a schermo intero come un'app nativa e funziona anche offline.

---

## 🛠️ Stack tecnico

- **Vanilla JavaScript** — nessun framework; per usare l'app non serve alcuna build.
- **[Tailwind CSS](https://tailwindcss.com/)** — **precompilato** in `tailwind.css` (dalla v1.11.0). Chi modifica le classi in `index.html` lo rigenera con il comando indicato in `tools/tailwind.config.js`.
- **[Chart.js](https://www.chartjs.org/)** — via CDN, per i grafici del volume; caricato solo alla prima apertura di *Analisi* (dalla v1.11.0) e tenuto in cache per l'uso offline.
- **Service Worker** — strategia *cache-first* con **runtime caching** (le risorse scaricate vengono memorizzate per l'uso offline successivo) e **prompt di aggiornamento** quando è disponibile una nuova versione. Prima di installarla scarica i file dalla rete e controlla che siano della versione annunciata.
- **`localStorage`** — persistenza dei dati lato client.

---

## 📁 Struttura del progetto

```
GymProgress_Pro/
├── README.md                 # Questo file
├── Decoder.html              # Ricostruisce i file del progetto dalle foto di una serie di codici QR
├── tools/                    # Strumenti di sviluppo (non servono per usare l'app)
│   ├── tailwind.config.js    # Configurazione e comando per rigenerare tailwind.css
│   ├── tailwind.input.css
│   └── make_icons.html       # Genera icon-192.png e icon-maskable-512.png da icon.png
└── gymprogress-app/
    ├── index.html            # L'intera applicazione (HTML + JS inline)
    ├── tailwind.css          # Stile precompilato (generato da tools/)
    ├── manifest.json         # Manifest PWA (nome, icone, tema, orientamento)
    ├── sw.js                 # Service Worker (cache offline)
    ├── icon.png              # Icona dell'app (512×512)
    ├── icon-192.png          # Icona 192×192 (generata)
    └── icon-maskable-512.png # Icona adattiva per Android (generata)
```

---

## 📦 Pubblicare una nuova versione

L'app è servita da GitHub Pages: ciò che arriva sul branch `main` va online in pochi minuti. A ogni nuova versione vanno aggiornati **insieme**, con lo **stesso numero**:

1. `APP_VERSION` in `gymprogress-app/index.html`
2. `CACHE_NAME` in `gymprogress-app/sw.js`
3. il changelog qui sotto

> ⚠️ Se i primi due numeri sono diversi, o se `CACHE_NAME` non cambia, i telefoni **restano sulla versione che hanno già**. Caricando i file uno alla volta non succede nulla di male: l'aggiornamento parte quando ci sono tutti e due.

---

## 💾 Backup dei dati

I dati vivono nel `localStorage` del browser: **cancellare i dati di navigazione o disinstallare l'app li elimina**. Per non perderli:

- **Esporta Backup** (tab *Impostazioni*) scarica un file `gymprogress_backup_AAAA-MM-GG.json` con schede attive, schede archiviate e storico. Le serie non ancora completate **non** ne fanno parte: prima premi *Esercizio Completato*.
- **Importa Backup** ricarica quel file su un altro dispositivo o dopo un reset. ⚠️ L'importazione **sovrascrive** tutti i dati attuali, comprese le serie in corso.

---

## 📝 Changelog

### v1.13.0
- **Accanto a *Registra Serie* vedi quante serie mancano.** Prima compariva solo **(ultima)** sull'ultima serie prevista. Ora il conteggio c'è dalla prima: con 3 serie in programma leggi **(3)**, poi **(2)**, poi **(ultima)** e, quando le hai fatte tutte, **(concluso)** in verde. Il numero conta anche la serie che stai per registrare.
  - Vale anche per i **giri** della super serie e del circuito, e per gli esercizi a tempo.
  - Dopo **(concluso)** puoi comunque registrare serie in più, come prima. Se elimini una serie, il conteggio torna indietro.
- **Esercizi a tempo: *Avvia / Stop* e *Azzera* ora hanno la stessa dimensione.** Dopo il primo tocco *Avvia* si rimpiccioliva e restava più piccolo di *Azzera*, proprio quando serve fermare il tempo al volo. Ora i due pulsanti sono uguali in ogni stato, quindi *Azzera* non si sposta più sotto il dito.
- **Modificare la scheda durante un esercizio non confonde più le serie.** Se in *Programma* riordinavi o eliminavi esercizi con delle serie già registrate, **✅ Esercizio Completato** le salvava sotto il nome di un altro esercizio. Ora le serie restano all'esercizio che stai facendo, anche se lo sposti o lo rinomini, e al ritorno in *Workout* il menu mostra subito il nuovo ordine. Se elimini proprio l'esercizio in corso, le serie già fatte vengono salvate nello storico (la richiesta di conferma te lo dice).
- ***Aggiorna Esercizio* modifica sempre l'esercizio giusto.** Se con *✏️ Modifica* aperto spostavi o eliminavi altri esercizi, il salvataggio finiva sopra un altro esercizio, che andava perso. Ora il modulo segue l'esercizio che hai aperto e conserva ciò che hai già scritto. Se elimini proprio quello, o il suo giorno, il modulo si chiude.
- **Il modulo di *Programma* non perde più le scelte quando cambi tab.** Se lo lasciavi a metà per guardare un altro tab, al ritorno progressione, super serie e giorno erano tornati alla prima voce, senza avviso: un esercizio statico poteva diventare *Brunaccioni*. Ora lo ritrovi com'era, comprese le settimane della tabella scritte a mano.
- **Caricare una scheda dall'archivio non cancella più per forza lo storico.** Prima lo azzerava sempre, e con lui tutti i grafici. Ora scegli tu, come per *Crea Nuovo Programma Vuoto*: *conserva lo storico*, *elimina anche lo storico* o *annulla*. Il riquadro ti ricorda anche che la scheda attuale va persa se non l'hai archiviata.
- **Dopo un cambio di scheda, *Workout* mostra subito quella nuova.** Con serie già registrate o il timer in corso restava a video l'esercizio della scheda vecchia. Ora l'esercizio si chiude e il timer si ferma. Le serie non ancora completate seguono lo storico: salvate se lo conservi, eliminate altrimenti. Vale anche per il nuovo programma vuoto; il reset totale elimina tutto.
- **Aggiungendo più esercizi di seguito, il modulo resta sul giorno scelto.** Prima tornava al primo giorno dopo ogni salvataggio, e l'esercizio successivo rischiava di finire nel giorno sbagliato.
- **Puoi passare da un esercizio all'altro senza perdere le serie.** Prima bastava cambiare esercizio, giorno o settimana per far sparire, senza avviso, quelle non ancora completate. Ora ogni esercizio tiene le sue finché non premi **✅ Esercizio Completato**, anche se chiudi l'app: puoi alternarne due, e nel menu quelli iniziati sono segnati (*Panca · 2 serie in corso*). Cambiando settimana resti sull'esercizio aperto, invece di tornare al primo, e le serie seguono la settimana scelta.
- **Avviso *Esercizio non completato*.** Se finisci il giorno, o riapri l'app dopo più di 4 ore, e ci sono serie registrate senza aver premuto *Completato*, l'app te lo dice e scegli tu, esercizio per esercizio: **Salva** (con la data in cui le hai fatte), **Completa** (ti riporta all'esercizio, poi riprendi da dov'eri) o **Elimina**.
- **La tabella settimanale non viene più riscritta quando cambi un valore base.** Bastava portare le serie base da 3 a 4 per riportare al peso base tutte le settimane, senza avviso. Ora i valori diversi da quello base restano, e solo gli altri lo seguono. Anche cambiando la durata del ciclo le settimane già scritte restano. Per riportare tutta la tabella ai valori base c'è sempre *Sincronizza con i valori base*.
- **Gli aggiornamenti dell'app non restano più a metà.** Con due versioni pubblicate a pochi minuti di distanza il telefono annunciava la nuova ma continuava a mostrare la vecchia, fino alla pubblicazione successiva. Ora l'app scarica sempre i file dalla rete e controlla che siano della versione giusta prima di usarli. Inoltre l'avviso *Nuova versione disponibile* non ricompare più dopo che hai premuto *Ricarica*.
- **Lo schermo non resta più acceso a timer fermo.** Succedeva premendo *Esercizio Completato*, o cambiando esercizio, con il recupero in corso.
- **Niente più serie da 0 secondi negli esercizi a tempo.** Se salvi con il cronometro a 0 l'app te lo dice e ti propone di registrare i secondi previsti, utile se hai fatto l'esercizio senza avviarlo. Con *Annulla* non salva nulla.
- **Dopo aver corretto una serie (✏️) riparti dai valori giusti.** Ripetizioni e peso tornano a com'erano prima della correzione e il cronometro riparte da 0. Prima restavano quelli della serie corretta, e finivano nella serie dopo.
- **Cronometro e valori già scritti restano quando cambi tab.** Durante la prima serie bastava guardare un altro tab per azzerare il cronometro e perdere ripetizioni e peso non ancora salvati.
- **Fine mesociclo: la nuova base è il peso tenuto in tutte le serie.** Prima bastava una sola serie più pesante perché l'app proponesse quel peso, già spuntato. Inoltre ora contano solo gli allenamenti del ciclo appena finito: se avevi saltato le settimane di intensità, venivano usate quelle del ciclo precedente.
- **Rinominare un esercizio non confonde più lo storico.** Se lo stesso nome è usato anche altrove nella scheda, le registrazioni sono in comune: ora l'app ti chiede se lasciarle al nome vecchio o passarle al nuovo. Rinominando una voce di un circuito, il suo storico la segue. Il nome del circuito, invece, non tocca più lo storico.
- **Il tipo di progressione non si perde cambiando modello.** Modificando un esercizio *Brunaccioni* mentre era attivo il piano *Personalizzato*, o viceversa, la progressione si cancellava. Ora resta nel menu come *non attiva in questo piano*, e torna attiva quando torni a quel modello.
- **In alto in *Workout* vedi qual è il prossimo giorno** (*Prossimo: Giorno 2*). Prima c'era solo la scritta *Prossimo suggerito*, senza dire quale. *Ultimo fatto* non si azzera più quando aggiungi un giorno alla scheda.
- **Recupero a 0 secondi.** Ora significa davvero nessun recupero, e il timer non compare. Prima diventava 90 secondi (60 nei circuiti). Anche il peso 0 in una settimana della tabella resta 0.
- **Giorni senza esercizi.** *Workout* lo dice, invece di lasciare i campi dell'esercizio precedente, e a fine giorno l'app li salta.
- **Backup più sicuri.** Tutti i dati di un backup vengono riportati a testo o numeri prima di essere usati: un file modificato da altri non può più eseguire codice nell'app. Se annulli un'importazione puoi riscegliere subito lo stesso file.
- Nessuna migrazione da fare: schede, storico e backup restano validi così come sono, e le serie in corso al momento dell'aggiornamento si ritrovano.

### v1.12.1
- **Workout più compatto: due riquadri invece di quattro.** *Fase / Settimana*, *Seleziona Giorno* e *Seleziona Esercizio* ora stanno in un riquadro solo, e il **timer di recupero** sta nello stesso riquadro di **Registra Serie**, in alto, separato da una linea sottile. Prima erano quattro riquadri separati, ognuno con i suoi margini. La pagina si accorcia di circa 60 px, quindi all'apertura serve scorrere meno per arrivare a **💾 Salva Serie**. Vale anche per la super serie, il circuito e gli esercizi a tempo.
- Cambia solo l'aspetto: comandi, timer e registrazione funzionano come prima. Nessuna migrazione dei dati.

### v1.12.0
- **Ricerca nello storico.** In *Impostazioni*, sopra l'elenco delle serie registrate, c'è ora il riquadro **📜 Storico Allenamenti**. Prima lo storico era un elenco unico dalla sessione più recente, e per ritrovare un esercizio o un giorno bisognava scorrerlo tutto.
  - **Per esercizio**: scrivi nella casella una parte del nome. Maiuscole e accenti non contano (`alzate` trova *Alzàte Laterali*), e con più parole devono esserci tutte, in qualunque ordine (`manubri panca` trova *Panca Inclinata Manubri*).
  - **Per giorno**: il menu elenca **solo i giorni in cui hai registrato qualcosa**, dal più recente, con il numero di esercizi di quel giorno. Così non capita di scegliere un giorno vuoto.
  - I due filtri si **combinano** (per esempio *panca* il 28/10). Sotto compare quante voci sono state trovate, e **✕ Azzera** riporta l'elenco completo.
  - I filtri restano impostati se cambi tab e poi torni. Se svuoti lo storico si azzerano da soli.
- **Storico raggruppato per giorno, più compatto.** Prima ogni esercizio aveva il suo riquadro, con data e settimana ripetute ogni volta, e con molte sedute l'elenco diventava lungo da scorrere. Ora ogni giorno ha una **testata con la data e la settimana**, una volta sola. Sotto ci sono gli esercizi di quel giorno **nell'ordine in cui li hai fatti**, divisi da una linea sottile, con le serie scritte per esteso come prima. A parità di storico l'elenco è quasi un terzo più corto.
  - Se nello stesso giorno hai registrato esercizi di due settimane diverse (per esempio hai finito una settimana e iniziato la successiva), la testata le riporta entrambe e ogni esercizio mostra la sua.
- **Grafico di *Analisi* corretto per le sedute senza carico.** Il grafico misurava solo il tonnellaggio (peso × ripetizioni), e una seduta senza peso valeva zero. Gli esercizi a corpo libero (Dips, Crunch inverso) erano una linea piatta a zero, il Crunch fatto senza peso nella prima settimana risultava a zero, e la prima zavorra su un esercizio a tempo come il Plank azzerava tutte le sedute precedenti. Ora:
  - senza carico il grafico mostra le **ripetizioni totali**, o i **secondi** per gli esercizi a tempo;
  - con il carico in tutte le sedute resta il **tonnellaggio**, come prima;
  - se un esercizio ha sedute con e senza carico compaiono **due linee**: le ripetizioni (o i secondi) su tutte le sedute e, tratteggiato in verde con l'asse a destra, il tonnellaggio da quando hai aggiunto il peso.
- **Tocca un punto del grafico per vedere da dove viene il valore.** Il punto si evidenzia, e sotto il grafico compaiono le serie di quella seduta e il calcolo, per esempio *132 + 132 + 132 + 132 + 132 = 660 kg*. Il pulsante **📜 Apri la seduta nello Storico** porta a quel giorno nello Storico. Il riquadro scuro che compariva sopra il punto non c'è più: copriva il punto, e il dettaglio sotto il grafico dice di più.
- Nessuna migrazione dei dati: lo storico e i backup esistenti restano validi così come sono.

### v1.11.0
- **Nel *Target Programmato* ora vedi anche il carico che hai usato l'ultima volta.** Se in palestra carichi un peso diverso da quello indicato, lo registri nella serie, ma alla sessione successiva l'app ti mostrava di nuovo solo il target e per ritrovare il peso vero dovevi aprire lo storico. Ora sotto il target compare una riga **`Ultimo carico: 62.5 kg`**, letta dall'ultima volta che hai completato quell'esercizio.
  - Se nell'ultima sessione tutte le serie avevano lo stesso peso, il valore compare **una volta sola**; se almeno una era diversa, compaiono **tutti i pesi in ordine di serie** (`60 · 62.5 · 62.5 kg`).
  - La riga è **grigia** quando l'ultimo carico coincide con il target e **ambra** quando è diverso, così lo scostamento si nota subito. Nelle settimane del blocco di intensificazione, dove il target è una stima (`≈`), sarà quasi sempre ambra: è normale, ti ricorda cosa hai caricato davvero.
  - Vale per l'esercizio singolo, per **entrambi** gli esercizi della super serie e per ogni esercizio del circuito.
  - Non compare se l'esercizio non ha ancora storico, né sugli esercizi a corpo libero (target e ultimo carico a 0 kg). Su un esercizio a tempo zavorrato, invece, compare.
- **Il campo "Carico (kg)" parte dal peso che hai usato davvero.** Se l'ultima volta hai caricato 62,5 kg invece dei 60 indicati, la volta dopo trovi già scritto 62,5 e non devi correggerlo a ogni serie (se le serie avevano pesi diversi, quello dell'ultima serie). Vale finché la prescrizione resta la stessa: quando il target cambia (il +5% del blocco di intensificazione, lo scarico, il nuovo ciclo dopo il consolidamento, il +kg settimanale nel piano personalizzato, o perché hai cambiato tu il carico in *Programma*) il campo propone il **nuovo target**, così non registri per sbaglio il peso vecchio nella settimana in cui dovevi salire.
  - Vale anche nel circuito: se cambi il peso di un esercizio nella scheda, il campo propone il peso nuovo.
  - Per accorgersene l'app salva, con ogni sessione, il carico che era prescritto quel giorno. Le sessioni registrate con le versioni precedenti non hanno questo dato: per quegli esercizi una modifica fatta a mano alla scheda si vede solo dopo che li hai registrati una volta con questa versione.
- **Avvio più rapido.** Lo stile dell'app (Tailwind) era generato dal browser **a ogni apertura**, anche offline, e la schermata di avvio restava visibile finché non aveva finito. Ora è un file già pronto e incluso nell'app: niente più compilazione all'avvio, e un download di 28 KB invece di circa 400. Anche la libreria dei grafici (210 KB) non si carica più a ogni apertura ma solo la prima volta che entri in *Analisi*, e funziona anche offline.
- **Icona più nitida sulla schermata Home (Android).** C'era una sola icona, che Android rimpiccioliva e ritagliava di nuovo, dentro un bordo. Ora ci sono un'icona **adattiva** (*maskable*), con lo sfondo che riempie tutta la forma scelta dal launcher, e una da 192 px. L'icona del launcher e quella della schermata di avvio ora si somigliano, e il "salto" dell'icona all'apertura si riduce. Per vederla subito va **disinstallata e reinstallata** la PWA: Chrome aggiorna da solo l'icona di un'app installata solo dopo ore o giorni.
- **Barra di stato dello stesso colore dell'header.** Il manifest e la pagina dichiaravano due colori diversi, quindi su Android la barra in alto cambiava colore fra l'avvio e l'app, e ad app aperta restava più scura dell'intestazione, con una linea di stacco. Ora sono uguali (`#1f2937`): barra e intestazione formano un'unica fascia.
- **Messaggio di fine ciclo corretto.** Al termine dell'ultima settimana l'app diceva sempre *«Mesociclo completato (7 settimane, scarico incluso)! Ora il riepilogo dei carichi»*, anche nel piano personalizzato, dove le settimane sono quelle che hai scelto tu, lo scarico non c'è e il riepilogo non compare. Ora il messaggio riporta il ciclo vero e annuncia il riepilogo dei carichi solo quando compare davvero. Il riepilogo resta riservato al protocollo Brunaccioni.
- **Il banner "Nuova versione disponibile" entra con una breve animazione**: sale di poco mentre compare, in un quarto di secondo. Se sul telefono hai attivato *Rimuovi animazioni*, compare e basta.
- Nessuna migrazione dei dati: lo storico e i backup esistenti restano validi così come sono; da questa versione ogni sessione salva in più il carico prescritto.

### v1.10.0
- **L'app non ti dice più che quasi tutto va fatto "a cedimento".** Nel *Target Programmato* comparivano le parole **a cedimento** su ogni esercizio che non fosse un target del protocollo: croci, french press, alzate laterali, curl, plank, esercizi a corpo libero — in **sei settimane su sette**. Non era una scelta, era un'inferenza sbagliata: nel form "Statica / Isolamento (Fisso)" significa *il carico non progredisce*, e l'app lo leggeva come *esercizio di isolamento da portare a cedimento su tutte le serie*. Ora, se la classe dell'esercizio non è dichiarata, **non viene mostrata alcuna indicazione di intensità**: meglio tacere che prescrivere una cosa che non si può dedurre.
- **Ora decidi tu come prescrivere l'intensità, esercizio per esercizio.** Nel form di *Programma* c'è un riquadro **🎯 Intensità percepita (RIR)** con tre modi:
  - **Automatico** — la tabella del protocollo per settimana, secondo la **classe** dell'esercizio;
  - **RIR fisso** — lo stesso valore in tutte le settimane, **da 0 a 5**, dove `0` = *a cedimento*. Funziona anche nel piano **Personalizzato**, che prima non poteva mostrare nessun RIR;
  - **Nessuna indicazione** — il target resta pulito, solo serie × ripetizioni × carico.
- **La classe "fondamentale" ora esiste davvero.** Il protocollo prevede che i **fondamentali pesanti** non vadano mai a cedimento (buffer 3-3-2-2-2-1), ma non c'era modo di dire all'app che panca, squat o stacco lo sono: quella riga della tabella era **inutilizzabile**. Ora la scegli dal menu *Classe esercizio*, e la scelta resta anche cambiando tipo di progressione. Nella lista della scheda ogni esercizio mostra cosa hai impostato (`· fondamentale`, `· RIR 1`, `· senza RIR`).
- **Niente più RIR sugli esercizi a tempo.** Un "RIR 2" su un plank non significa nulla, e "a cedimento" contraddiceva il target del cronometro (che suona proprio ai secondi previsti). Ora la tabella automatica non si applica agli esercizi misurati in secondi; se vuoi tenere fino al cedimento puoi comunque dirlo scegliendo *RIR fisso → 0*.
- **Target del blocco di intensificazione più compatto.** La spiegazione del `≈ +5%` e dell'alternativa a pari sforzo occupava tre righe di testo sotto ogni target. Ora è **una riga sola** (`≈ stima al +5% · alt. 9 rep @ 24 kg ⓘ`) e il dettaglio si apre toccando la **ⓘ** — utile la prima volta, di troppo tra due serie.
- **Il riquadro dice cosa fa, in italiano.** Le etichette erano gergo da manuale: *"Classe esercizio"* e *"Come prescriverlo"*. Ora sono **"Che tipo di esercizio è"** e **"Che RIR mostrare nel Workout"**, il titolo è **"🎯 Quanto vicino al cedimento (RIR)"**, e subito sotto c'è la definizione del concetto su cui si regge tutto: *RIR = ripetizioni che ti **restano** quando chiudi la serie · RIR 2 = ti fermi con 2 in riserva · RIR 0 = a cedimento*. La prima voce del menu non è più "Auto (dedotta)" ma **"— non dichiarato —"**, che è ciò che succede davvero. E sotto i due menu una riga ti dice sempre **cosa vedrai nel Workout** (es. `RIR per settimana: 2 · 1 · ced. · 2 · 1 · ced. · 3`, oppure `Nessun RIR verrà mostrato…`): non devi ricordare nessuna tabella, basta leggere quella riga prima di salvare.
- **Gli esercizi di isolamento ora hanno una progressione anche loro.** La loro intensità era *"a cedimento"* fisso in tutte le settimane: dato che su carico e volume restano invariati per scelta del metodo, significava sei settimane **identiche**, senza nessun modo di progredire. Ora seguono la *progressione di intensità percepita* prevista dalla fonte (§5.5 p.40): **buffer 2 → 1 → cedimento** dentro ciascuno dei due blocchi, e RIR 3 nella settimana di scarico. Arrivano quindi a cedimento **due volte** per ciclo (fine blocco volume e fine blocco intensità) invece di starci sempre.
- Nessuna migrazione dei dati: le schede e i backup esistenti restano validi così come sono.

### v1.9.2
- **"Crea Nuovo Programma Vuoto" non ti porta più via lo storico senza dirtelo.** Il pulsante chiedeva *«Vuoi svuotare la scheda attuale per progettarne una nuova da zero?»* — parlava della **scheda**, ma cancellava **anche tutte le serie registrate** e con esse i grafici: mesi di allenamenti persi a un clic, senza che il messaggio lo lasciasse sospettare. Ora la richiesta è esplicita e offre **tre strade**: *conserva lo storico*, *elimina anche lo storico* (il vecchio comportamento, per chi lo vuole) e *annulla*. Il riquadro dice anche quante registrazioni sono in gioco. Se non c'è nulla nello storico, la domanda non viene posta.
- **I grafici degli esercizi che non sono più in scheda restano consultabili.** Il menu di *Analisi* elencava solo gli esercizi del programma attivo, quindi i dati di un esercizio rimosso (o di tutta una scheda svuotata) diventavano invisibili pur essendo ancora salvati. Ora il menu include anche gli esercizi presenti nel solo storico — indispensabile per poter davvero *conservare* lo storico di cui sopra.
- **Fix etichetta del modello di progressione**: il menu diceva ancora «Protocollo Brunaccioni (**9 Sett.**)» dopo che la v1.9.0 aveva portato il mesociclo a **7 settimane**. Ora la durata è scritta a partire dalla costante del protocollo, così non può più divergere.

### v1.9.1
- **Nel blocco di intensificazione ora vedi due strade, non una.** Il protocollo propone +5% di carico su *tutti* gli esercizi target nella stessa settimana, ma è normale non riuscire a salire su tutti contemporaneamente — e prima l'app non diceva cosa fare in quel caso. Ora accanto al target compare l'**alternativa a pari sforzo**: restare al peso di sempre aggiungendo una ripetizione (es. `4×5 @≈22 kg` **oppure** `4×7 @21 kg`). È la doppia progressione classica: se non puoi aggiungere peso, aggiungi ripetizioni. Chi sceglie l'alternativa semplicemente non consolida il carico a fine ciclo e ritenta il salto al giro successivo — così ogni esercizio progredisce alla sua velocità. L'alternativa **non** viene mostrata nella settimana di scarico, dove aggiungere ripetizioni sarebbe controproducente.

### v1.9.0
- **Il carico guadagnato non si perde più a fine ciclo.** Era il difetto più costoso: completate le settimane, l'app tornava alla prima e **ricalcolava tutto dal peso di partenza**, buttando via il +5% conquistato nel blocco di intensificazione. Risultato: settimane di lavoro per ritrovarsi esattamente al punto di partenza, e nessuna progressione possibile nel medio periodo. Ora alla fine del mesociclo compare un **riepilogo**: per ogni esercizio target vedi se hai centrato il picco, con quale carico e quante serie, e **decidi tu quali carichi consolidare** (chi non consolidi ripete il ciclo sugli stessi pesi). La nuova base è il peso che hai **davvero registrato**, non un calcolo teorico.
- **Basta pesi che non esistono.** Il target del blocco di intensificazione era mostrato come numero secco — e con un +5% secco uscivano carichi **impossibili da caricare**: 94,5 kg alla pressa, 19 kg con i manubri, 21 kg al bilanciere. Finivano nello storico come se fossero stati eseguiti. Ora il carico è dichiarato per quello che è, una **stima** (`≈ 94,5 kg`), con l'indicazione di caricare il peso disponibile più vicino e registrare quello usato realmente.
- **Ciclo riportato a 7 settimane con una settimana di scarico.** Prima erano 9 senza alcuno scarico. Le settimane sono anche state riscritte: le serie ora **accumulano davvero** (4 → 5 → 6) invece di oscillare avanti e indietro, e il blocco di intensificazione non è più un plateau di 4 settimane allo stesso carico. È sparita la vecchia settimana 9 (−2 reps e +10%), che era più dura della prima e non apparteneva a nessun blocco.
- **Intensità percepita (RIR) su ogni settimana**, differenziata per tipo di esercizio: i **fondamentali pesanti** restano sempre a buffer (mai a cedimento, per non sporcare la tecnica), i **complementari** partono con 1-2 ripetizioni di margine e arrivano a cedimento nell'ultima settimana del blocco, gli esercizi di **isolamento** lavorano a cedimento su tutte le serie — che è la loro unica via di progressione, dato che su carico e volume restano fissi per scelta.

### v1.8.0
- **Timer di recupero e cronometro: l'avviso ora scatta puntuale anche a schermo fermo** — prima, se lo schermo si spegneva da solo per inattività, vibrazione/suono/notifica **non partivano finché non si sbloccava il telefono** (allo sblocco partivano tutti insieme). Non era un problema del telefono: a schermo spento il browser **congela i timer JavaScript** della pagina. Ora, mentre il recupero **o** il cronometro di un esercizio a tempo sono in corso, l'app tiene lo schermo acceso con lo **Screen Wake Lock**, così il conteggio resta vivo e l'avviso suona in tempo — utile soprattutto durante plank/wall sit/dead hang, quando hai le mani occupate e non tocchi lo schermo. Il lock si rilascia quando nessuno dei due sta più contando (e se blocchi lo schermo **a mano** resta valido il vecchio comportamento — avviso allo sblocco). Dove l'API non è disponibile, l'app funziona come prima senza errori.
- **Fix perdita dei giri del Circuito (e delle serie in corso) al blocco schermo** — i giri/serie registrati durante una sessione **prima** di premere "✅ Completato" vivevano solo in memoria: se il telefono restava bloccato a lungo e il sistema **scartava la scheda** dalla memoria, alla riapertura la sessione ripartiva **vuota** e i dati inseriti erano persi (più evidente nel Circuito, dove si accumulano molti giri prima di completare). Ora la sessione in corso viene **salvata sul dispositivo a ogni serie/giro** e **ripristinata** alla riapertura se corrisponde all'esercizio attivo; viene rimossa al completamento e quando azzeri/cambi/importi la scheda. Nessun dato lascia il telefono.

### v1.7.0
- **La posizione nel workout ora è persistente (settimana + giorno + esercizio)**: prima, cambiando tab e tornando su *Workout*, la **settimana ripartiva da 1** e — se avevi salvato anche solo un esercizio — l'app **saltava al giorno successivo** anche a giorno non finito. Ora un *cursore* salvato ricorda esattamente dove sei (fase/settimana, giorno ed esercizio) e lo ripristina al rientro. L'auto-avanzamento (esercizio → giorno → settimana → riavvio) e la selezione manuale restano invariati; il badge "Ultimo fatto" continua a indicare l'ultimo giorno completato.
- **Esercizi a tempo — avviso al raggiungimento del target**: quando il cronometro raggiunge i secondi target dell'esercizio, parte **la stessa vibrazione + suono** del timer di recupero (una sola volta) e il display diventa **ambra**, **senza fermare il cronometro** — così puoi anche superare il target restando avvisato del traguardo.
- **Fix layout cronometro su schermi stretti**: nel Workout, per gli esercizi a tempo, il pulsante **"Azzera" non si sovrappone più al campo "Carico"**. Il cronometro ora occupa tutta la larghezza e il "Carico" va sotto (prima erano affiancati e si accavallavano su telefoni stretti).

### v1.6.2
- **Cronometro esercizi a tempo più chiaro**: rimossa la casella dei secondi modificabile a mano, che affiancata al cronometro mostrava lo stesso numero due volte e confondeva. Ora c'è **solo il cronometro** (display in m:ss + Avvia/Stop + Azzera); il valore registrato è quello del cronometro. Il target resta come riferimento accanto all'etichetta.

### v1.6.1
- **Fix cronometro esercizi a tempo**: il campo dei secondi partiva pre-compilato con il valore *target* (es. 10) invece che da 0, quindi il cronometro contava da 10 in su. Ora il campo parte da **0** (il target resta mostrato come semplice riferimento accanto all'etichetta) e, dopo aver salvato una serie/giro, i campi a tempo si **azzerano automaticamente** per la ripetizione successiva.

### v1.6.0
- **Esercizi a tempo (tempo sotto tensione)**: nuova **misura** per gli esercizi isometrici/a tempo — plank, wall sit, hollow hold, dead hang, farmer's carry, ecc. Ogni esercizio (singolo, dentro un circuito o in super serie) può ora essere misurato in **secondi** invece che in ripetizioni.
  - In **Pianificazione** un selettore *Misura* (Ripetizioni / Tempo) sull'esercizio singolo, e un selettore per **ogni riga** del circuito (così un circuito può mischiare reps e tempo, es. *Plank 40s + Crunch 15 rep*). Il **peso resta opzionale** (0 per il corpo libero, ma sono supportate le varianti zavorrate).
  - In **Workout** gli esercizi a tempo mostrano un **cronometro** (Avvia/Stop/Azzera) che conta i secondi mentre esegui e **compila da solo il campo** (correggibile a mano). È separato dal timer di recupero, che parte come sempre a fine serie/giro.
  - In **Analisi** la metrica si adatta da sola: per gli esercizi a tempo traccia i **secondi totali** tenuti (o **carico × secondi** se usi una zavorra), invece del tonnellaggio.

### v1.5.0
- **Nuova modalità Circuito**: oltre all'esercizio singolo e alla super serie, ora puoi creare un **Circuito** — più esercizi eseguiti in fila **senza pausa tra loro**, con **un solo recupero a fine giro**, ripetuto per il numero di giri scelto. Esempio: *Circuito x3 → Curl addome 15 rep, Curl addome basso 10 rep, 60s di recupero*, il tutto per 3 volte.
  - In **Pianificazione** un selettore *Tipo* (Esercizio Singolo / Circuito) mostra il form dedicato: numero giri, recupero di fine giro e una **lista dinamica di esercizi** (aggiungi/rimuovi/**riordina con ▲▼**). Il **peso è opzionale** (lascialo a 0 per gli esercizi a corpo libero).
  - In **Workout** il circuito si registra **un giro alla volta** (tutti gli esercizi insieme); al salvataggio del giro parte in automatico il recupero, con l'indicatore *"(ultima)"* sull'ultimo giro previsto.
  - In **Analisi** ogni esercizio del circuito ottiene la **propria linea di volume** individuale (non un blocco aggregato).

### v1.4.0
- **Avviso di fine recupero anche a schermo spento / app in background** (Android): oltre a vibrazione + beep, l'app mostra ora una **notifica di sistema** al termine del timer. È l'unico canale che il telefono fa vibrare e suonare quando la pagina non è in primo piano — la Vibration API del browser, in quel caso, viene *ignorata dal sistema* (limite di piattaforma, non un bug). Il permesso Notifiche viene chiesto una sola volta, all'avvio di un timer. Toccando la notifica si riapre l'app.
- **Timer di recupero immune al congelamento in background**: il conteggio ora si basa sull'**orario di fine assoluto** invece che sul semplice decremento al secondo. I browser mobili rallentano o congelano i timer JavaScript delle pagine non visibili; con questo cambiamento, riaprendo l'app il tempo mostrato è sempre corretto e l'avviso scatta immediatamente se il recupero è già scaduto.

### v1.3.0
- **Sessione persistente al cambio tab**: cambiando tab durante un esercizio (per errore o per consultare altro) e tornando su *Workout*, le serie già registrate e il timer di recupero **non vengono più azzerati** — la sessione riprende esattamente da dov'era (il timer continua a scorrere anche mentre si è su un altro tab). La reinizializzazione avviene solo quando non c'è una sessione in corso.
- **Avviso di fine recupero più forte**: suono più squillante e udibile (onda *square*, volume più alto, 3 beep, risveglio dell'AudioContext su mobile) e vibrazione dal pattern più lungo e insistente. *Nota*: l'API di vibrazione del browser non consente di regolare l'intensità fisica (fissata dall'hardware del telefono), solo la durata/ripetizione del pattern.
- **Indicatore ultima serie**: accanto a "Registra Serie N" compare **"(ultima)"** quando la prossima serie da registrare è l'ultima prevista dal target; una volta salvata, quella serie viene **evidenziata in rosso chiaro** nella lista. La scelta se proseguire con altre serie o completare l'esercizio resta sempre libera.
- **Layout input Workout**: nel tab *Workout* le caselle sono ora **Ripetizioni a sinistra / Carico (kg) a destra** (invertite rispetto a prima); coerente anche nelle super serie e nella lista delle serie registrate (mostrata come "rep x kg").

### v1.2.2
- **Fix icona**: rimosso il bordo bianco attorno all'icona dell'app. Era causato dal `purpose: "any maskable"` introdotto nella 1.2.1: trattata come *maskable*, l'icona (che riempie tutto il canvas, senza "safe zone") veniva rimpicciolita e circondata da un margine. Riportato a `purpose: "any"`. Il supporto *maskable* corretto richiede un'icona dedicata (tracciato come attività futura).

### v1.2.1
- **Service Worker resiliente**: gli asset locali sono obbligatori, i CDN (Tailwind, Chart.js) sono best-effort → un CDN irraggiungibile non fa più fallire l'intera cache offline. Aggiunto **runtime caching** (le risorse scaricate a runtime vengono salvate) e un **banner "Nuova versione disponibile → Ricarica"** quando l'app si aggiorna.
- **Protocollo Brunaccioni**: le ripetizioni calcolate non scendono più sotto 1 (le settimane con `-1`/`-2` rep erano potenzialmente ≤ 0 con reps base basse).
- **Coerenza dati**: la settimana viene salvata nello storico come numero; `parseInt` con radix esplicita ovunque.
- **Manifest PWA**: aggiunti `description`, `id`, `lang`, `scope`, `categories` per migliorare l'installabilità.
- L'input di importazione backup mantiene volutamente `accept="*/*"`: su mobile il filtro `.json` rendeva il file non selezionabile dalle scorciatoie (la validazione `.json` avviene comunque nel codice).

### v1.2.0
- **Fix doppio conteggio Super Serie**: prima, registrando una super serie da entrambi gli esercizi, il volume veniva contato due volte. Ora il collegamento è **unidirezionale** (primario → secondario) e il secondario è registrato insieme al primario.
- **ID stabili per esercizio**: ogni esercizio ha un identificativo interno univoco. I collegamenti super serie non si rompono più rinominando un esercizio, e nomi uguali in giorni diversi non fanno più confusione. Migrazione automatica e trasparente dei dati esistenti (piano attivo e archivi), anche all'importazione di vecchi backup.
- **Rinomina sicura**: rinominando un esercizio, il nuovo nome viene propagato allo storico (la linea del grafico volume non si spezza).
- **Sicurezza (XSS)**: tutti i campi inseriti dall'utente (nomi, note, archivi, storico) vengono ora "escapati" prima di essere mostrati → un backup importato con contenuti malevoli non può più eseguire codice.
- **Timer di recupero**: si avvia automaticamente dopo il salvataggio di una serie e non prosegue più erroneamente al cambio di esercizio (resta pausabile/resettabile a mano).
- **Auto-avanzamento**: esercizio → giorno → settimana → riavvio del ciclo, con selezione manuale sempre disponibile.

### v1.1.3
- **Fix**: al ricaricamento della pagina, `last_day_index` (badge "Ultimo fatto / Prossimo suggerito") e `customWeeks` (durata del ciclo personalizzato) venivano letti da chiavi `localStorage` errate (suffisso `_fixed` mai scritto), diventando `NaN`. Ora vengono letti dalle chiavi corrette.
- **Fix PWA**: il nome della cache del Service Worker è ora allineato alla versione dell'app, così un aggiornamento invalida correttamente la cache offline invece di continuare a servire la versione precedente.

---

## 📄 Licenza

Progetto personale. _GymProgress Pro • Made with ❤️_
