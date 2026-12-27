/**
 * Contenuti delle pagine prodotto dei singoli kit (/kit/<slug>).
 * Un kit ha la sua pagina solo se compare qui: il catalogo mostra il link
 * "Guarda cosa contiene" solo per questi slug.
 */
export type KitDetail = {
  /** Due-tre frasi sulla storia, prese dal PDF. */
  story: string;
  pages: number;
  /** Cosa c'è nel PDF, in ordine. */
  contents: string[];
  /** Risposte su misura nelle domande frequenti (se mancano, testo standard). */
  needs?: string;
  teams?: string;
  prep?: string;
  /** Tre anteprime in public/images/kit (indizi e nascondigli sfocati). */
  gallery: { src: string; caption: string; wide?: boolean; full?: string }[];
};

export const kitDetails: Record<string, KitDetail> = {
  "il-regno-delle-principesse": {
    story:
      "Scintilla è il draghetto più dispettoso del Regno delle Rose: ha rubato le 6 gemme della Corona Reale e le ha nascoste in giro per casa! Senza le gemme la corona perde il suo splendore. Solo i Custodi Reali possono recuperarle, superando una prova reale per ogni indizio.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "La storia di Scintilla in 6 capitoli da leggere ad alta voce",
      "6 prove reali per i bambini, una per capitolo",
      "La mappa del tesoro in 6 pezzi da ritagliare e ricomporre",
      "Il diploma di Custode Reale da consegnare a ogni bambino",
    ],
    gallery: [
      {
        src: "/images/kit/il-regno-delle-principesse-tappa.jpg",
        caption: "Due capitoli (indizi nascosti)",
      },
      {
        src: "/images/kit/il-regno-delle-principesse-mappa.jpg",
        full: "/images/kit/il-regno-delle-principesse-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      {
        src: "/images/kit/il-regno-delle-principesse-diploma.jpg",
        caption: "Il diploma di Custode Reale",
      },
    ],
  },
  "cuccioli-da-trovare": {
    story:
      "Oggi in questa casa è successa una cosa stravagante: cinque cuccioli si sono nascosti! Il Cagnolino Birillo, il Gattino Micio e i loro amici aspettano i piccoli esploratori, che li ritrovano seguendo i nastri colorati.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza: dove legare i 5 nastri colorati",
      "La storia in 5 capitoli da leggere ad alta voce (i bambini non devono saper leggere)",
      "Il puzzle-mappa della casa in 6 pezzi: a ogni pezzo ritrovato compare un cucciolo",
      "Il cartello della stella per la scatola del tesoro",
      "Il diploma di Piccolo Cercatore per ogni bambino",
    ],
    needs:
      "Una stampante, le forbici, 5 nastri colorati lunghi circa 50 cm (rosso, arancione, verde, azzurro e viola) e una scatolina per il tesoro con dolcetti o adesivi di animali.",
    teams:
      "Si gioca tutti insieme, dalla stessa parte: nessuna gara e nessuno che perde. Va bene sia con pochi bambini sia con tanti.",
    prep: "Circa 15 minuti: stampi, ritagli i pezzi del puzzle, leghi i 5 nastri colorati e lasci un pezzo ai piedi di ciascuno.",
    gallery: [
      {
        src: "/images/kit/cuccioli-da-trovare-tappa.jpg",
        caption: "La storia da leggere ad alta voce",
      },
      {
        src: "/images/kit/cuccioli-da-trovare-mappa.jpg",
        full: "/images/kit/cuccioli-da-trovare-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      {
        src: "/images/kit/cuccioli-da-trovare-diploma.jpg",
        caption: "Il diploma di Piccolo Cercatore",
      },
    ],
  },
  "trenino-scomparso": {
    story:
      "Il trenino di Toby si è rotto in cinque pezzi e i vagoni sono spariti per casa! Seguendo i nastri colorati, i piccoli macchinisti ritrovano la Locomotiva Rossa e tutti i vagoni.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza: dove legare i 5 nastri colorati",
      "La storia in 5 capitoli da leggere ad alta voce (i bambini non devono saper leggere)",
      "Il puzzle-mappa del trenino in 6 pezzi: a ogni pezzo ritrovato torna un vagone",
      "Il cartello della stella per la scatola del tesoro",
      "Il diploma di Piccolo Macchinista per ogni bambino",
    ],
    needs:
      "Una stampante, le forbici, 5 nastri colorati lunghi circa 50 cm (rosso, blu, verde, giallo e viola) e una scatolina per il tesoro con dolcetti, adesivi di treni o un piccolo giocattolo.",
    teams:
      "Si gioca tutti insieme, dalla stessa parte: nessuna gara e nessuno che perde. Va bene sia con pochi bambini sia con tanti.",
    prep: "Circa 15 minuti: stampi, ritagli i pezzi del puzzle, leghi i 5 nastri colorati e lasci un pezzo ai piedi di ciascuno.",
    gallery: [
      {
        src: "/images/kit/trenino-scomparso-tappa.jpg",
        caption: "La storia da leggere ad alta voce",
      },
      {
        src: "/images/kit/trenino-scomparso-mappa.jpg",
        full: "/images/kit/trenino-scomparso-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      {
        src: "/images/kit/trenino-scomparso-diploma.jpg",
        caption: "Il diploma di Piccolo Macchinista",
      },
    ],
  },
  "animali-del-bosco": {
    story:
      "Cinque amici del bosco si sono nascosti: l'Orsetto, la Volpina e gli altri aspettano i piccoli esploratori. Si cercano all'aperto, seguendo i nastri colorati legati in giardino o al parco.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza: dove legare i 5 nastri colorati",
      "La storia in 5 capitoli da leggere ad alta voce (i bambini non devono saper leggere)",
      "Il puzzle-mappa del bosco in 6 pezzi: a ogni pezzo ritrovato compare un animale",
      "Il cartello della stella per la scatola del tesoro",
      "Il diploma di Piccolo Esploratore per ogni bambino",
    ],
    needs:
      "Una stampante, le forbici, 5 nastri colorati lunghi circa 50 cm (rosso, arancione, verde, azzurro e viola) e un cestino o una scatolina per il tesoro con dolcetti o piccole sorprese.",
    teams:
      "Si gioca tutti insieme, dalla stessa parte: nessuna gara e nessuno che perde. Va bene sia con pochi bambini sia con tanti.",
    prep: "Circa 15 minuti: stampi, ritagli i pezzi del puzzle, leghi i 5 nastri colorati e lasci un pezzo ai piedi di ciascuno.",
    gallery: [
      {
        src: "/images/kit/animali-del-bosco-tappa.jpg",
        caption: "La storia da leggere ad alta voce",
      },
      {
        src: "/images/kit/animali-del-bosco-mappa.jpg",
        full: "/images/kit/animali-del-bosco-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      {
        src: "/images/kit/animali-del-bosco-diploma.jpg",
        caption: "Il diploma di Piccolo Esploratore",
      },
    ],
  },
  "festa-delle-fate": {
    story:
      "Cinque fate del bosco magico hanno perso i loro oggetti! I piccoli aiutanti magici li ritrovano in giardino seguendo i nastri colorati, e restituiscono a ogni fata ciò che le manca.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza: dove legare i 5 nastri colorati",
      "La storia in 5 capitoli da leggere ad alta voce (i bambini non devono saper leggere)",
      "Il puzzle-mappa del giardino incantato in 6 pezzi: a ogni pezzo ritrovato compare una fata",
      "Il cartello della stella per la scatola del tesoro",
      "Il diploma di Aiutante Magico per ogni bambino",
    ],
    needs:
      "Una stampante, le forbici, 5 nastri colorati lunghi circa 50 cm (lilla, rosa, giallo, azzurro e verde) da legare a un ramo o a una panchina, e una scatolina per il tesoro con dolcetti o un piccolo oggetto magico.",
    teams:
      "Si gioca tutti insieme, dalla stessa parte: nessuna gara e nessuno che perde. Va bene sia con pochi bambini sia con tanti.",
    prep: "Circa 15 minuti: stampi, ritagli i pezzi del puzzle, leghi i 5 nastri colorati e lasci un pezzo ai piedi di ciascuno.",
    gallery: [
      {
        src: "/images/kit/festa-delle-fate-tappa.jpg",
        caption: "La storia da leggere ad alta voce",
      },
      {
        src: "/images/kit/festa-delle-fate-mappa.jpg",
        full: "/images/kit/festa-delle-fate-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      { src: "/images/kit/festa-delle-fate-diploma.jpg", caption: "Il diploma di Aiutante Magico" },
    ],
  },
  "pirati-del-tesoro": {
    story:
      "Il Capitano Baffone ha nascosto il suo forziere pieno di monete d'oro e ha strappato la mappa in 6 pezzi, sparsi per il giardino. I piccoli pirati li ritrovano uno dopo l'altro, li uniscono come un puzzle e scoprono la X del tesoro.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "La storia del Capitano Baffone in 6 capitoli da leggere ad alta voce",
      "6 prove da fare prima di ogni indizio, una per capitolo",
      "La mappa dell'isola in 6 pezzi da ritagliare e ricomporre",
      "La patente da pirata per ogni bambino",
    ],
    needs:
      "Una stampante, le forbici e un piccolo forziere con monete di cioccolato, adesivi da pirata o una sorpresina.",
    teams:
      "Si gioca tutti insieme, dalla stessa parte: nessuna gara e nessuno che perde. Va bene sia con pochi bambini sia con tanti.",
    gallery: [
      {
        src: "/images/kit/pirati-del-tesoro-tappa.jpg",
        caption: "La storia da leggere ad alta voce",
      },
      {
        src: "/images/kit/pirati-del-tesoro-mappa.jpg",
        full: "/images/kit/pirati-del-tesoro-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      { src: "/images/kit/pirati-del-tesoro-diploma.jpg", caption: "La patente da pirata" },
    ],
  },
  "missione-spia": {
    story:
      "Il Professor Misterio, un tempo il miglior agente dell'Agenzia X, ha rubato i 6 dossier segreti e li ha nascosti in giro per casa! Le nuove reclute li recuperano uno alla volta, ma ogni dossier si guadagna solo completando una missione.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "La storia del Professor Misterio in 6 capitoli da leggere ad alta voce",
      "6 missioni per i bambini, una per capitolo",
      "La mappa in 6 pezzi da ritagliare e ricomporre",
      "Il diploma di Agente Speciale per ogni bambino",
    ],
    needs:
      "Una stampante, le forbici e una scatoletta con caramelle o una sorpresina: è il bottino del Professore.",
    teams:
      "Si gioca tutti insieme, dalla stessa parte: nessuna gara e nessuno che perde. Va bene sia con pochi bambini sia con tanti.",
    gallery: [
      { src: "/images/kit/missione-spia-tappa.jpg", caption: "Due capitoli (indizi nascosti)" },
      {
        src: "/images/kit/missione-spia-mappa.jpg",
        full: "/images/kit/missione-spia-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      { src: "/images/kit/missione-spia-diploma.jpg", caption: "Il diploma di Agente Speciale" },
    ],
  },
  "dinosauri-in-azione": {
    story:
      "Ptero è il pterodattilo più monello del Giurassico: ha rubato le 6 uova più belle del nido e le ha perse in giro per il parco! I Guardiani dei Dinosauri le recuperano, ma per guadagnarsi ogni indizio devono superare una prova.",
    pages: 9,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "La storia di Ptero in 6 capitoli da leggere ad alta voce",
      "6 prove per i bambini, una per capitolo",
      "La mappa in 6 pezzi da ritagliare e ricomporre",
      "Il diploma di Guardiano dei Dinosauri per ogni bambino",
    ],
    needs:
      "Una stampante, le forbici e una scatolina con snack, adesivi di dinosauri o una sorpresina: è il nido segreto di Ptero.",
    teams:
      "Si gioca tutti insieme, dalla stessa parte: nessuna gara e nessuno che perde. Va bene sia con pochi bambini sia con tanti.",
    gallery: [
      {
        src: "/images/kit/dinosauri-in-azione-tappa.jpg",
        caption: "Due capitoli (indizi nascosti)",
      },
      {
        src: "/images/kit/dinosauri-in-azione-mappa.jpg",
        full: "/images/kit/dinosauri-in-azione-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      {
        src: "/images/kit/dinosauri-in-azione-diploma.jpg",
        caption: "Il diploma di Guardiano dei Dinosauri",
      },
    ],
  },
  "agenti-segreti": {
    story:
      "La Talpa ha rubato i 6 file segreti dell'Agenzia Giardino e li ha sepolti in giro! L'agente Z affida la missione alle squadre: risolvere codici, calcoli e rebus per ritrovare ogni file e smascherare la Talpa.",
    pages: 11,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "Il caso della Talpa in 6 capitoli",
      "6 enigmi (codici, logica e calcoli), ognuno con la sua prova fisica",
      "Tra questi, 2 giochi da colorare: colorando solo le caselle giuste appare il numero che risolve l'enigma",
      "Risposte e indizi per l'organizzatore",
      "La mappa in 6 pezzi da ritagliare e ricomporre",
      "Il certificato di squadra Agenti Speciali",
    ],
    needs:
      "Una stampante, le forbici, un foglietto e una penna per squadra per le risposte,, pennarelli per i giochi da colorare e un baule o un sacchetto con il premio finale.",
    teams:
      "I bambini si dividono in due squadre che risolvono gli stessi enigmi in contemporanea: vince il turno chi risponde prima, ma il punteggio è solo per gioco. Alla fine tutti cercano insieme il tesoro.",
    gallery: [
      { src: "/images/kit/agenti-segreti-tappa.jpg", caption: "Due enigmi (risposte nascoste)" },
      {
        src: "/images/kit/agenti-segreti-colora.jpg",
        caption: "Il gioco da colorare con il numero nascosto",
      },
      {
        src: "/images/kit/agenti-segreti-mappa.jpg",
        full: "/images/kit/agenti-segreti-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      { src: "/images/kit/agenti-segreti-diploma.jpg", caption: "Il certificato di squadra" },
    ],
  },
  "escape-room": {
    story:
      "Il Computer Malefico si è impossessato della casa e ha bloccato ogni porta con codici segreti! Per uscire bisogna sbloccare 6 livelli risolvendo i suoi enigmi: numeri, indovinelli e rebus.",
    pages: 11,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "La storia del Computer Malefico in 6 livelli",
      "6 enigmi (numeri, indovinelli e logica), ognuno con la sua prova fisica",
      "Tra questi, 2 giochi da colorare: colorando solo le caselle giuste appare il numero che risolve l'enigma",
      "Risposte e indizi per l'organizzatore",
      "La mappa in 6 pezzi da ritagliare e ricomporre",
      "Il certificato di squadra Escape Room Master",
    ],
    needs:
      "Una stampante, le forbici, un foglietto e una penna per squadra (per non farsi copiare le risposte), pennarelli per i giochi da colorare e un baule o un sacchetto con caramelle e premi.",
    teams:
      "I bambini si dividono in due squadre che risolvono gli stessi enigmi in contemporanea: vince il turno chi risponde prima, ma il punteggio è solo per gioco. Alla fine tutti cercano insieme il tesoro.",
    gallery: [
      { src: "/images/kit/escape-room-tappa.jpg", caption: "Due enigmi (risposte nascoste)" },
      {
        src: "/images/kit/escape-room-colora.jpg",
        caption: "Il gioco da colorare con il numero nascosto",
      },
      {
        src: "/images/kit/escape-room-mappa.jpg",
        full: "/images/kit/escape-room-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      { src: "/images/kit/escape-room-diploma.jpg", caption: "Il certificato di squadra" },
    ],
  },
  "scienziati-pazzi": {
    story:
      "Il Professor Caos ha mescolato le 6 formule segrete del laboratorio e le ha nascoste in giro per casa! Per ritrovarle servono veri scienziati: ogni esperimento nasconde un enigma di fisica, chimica o logica.",
    pages: 11,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "La storia del Professor Caos in 6 esperimenti",
      "6 esperimenti di fisica, chimica e logica, ognuno con la sua prova fisica",
      "Tra questi, 2 giochi da colorare: colorando solo le caselle giuste appare la parola che risolve l'enigma",
      "Risposte e indizi per l'organizzatore",
      "La mappa in 6 pezzi da ritagliare e ricomporre",
      "Il diploma di squadra Scienziati Pazzi",
    ],
    needs:
      "Una stampante, le forbici, un foglietto e una penna per squadra, un foglio di carta per l'esperimento 4, pennarelli per i giochi da colorare e un baule o un sacchetto con caramelle e premi.",
    teams:
      "I bambini si dividono in due squadre che risolvono gli stessi enigmi in contemporanea: vince il turno chi risponde prima, ma il punteggio è solo per gioco. Alla fine tutti cercano insieme il tesoro.",
    gallery: [
      {
        src: "/images/kit/scienziati-pazzi-tappa.jpg",
        caption: "Due esperimenti (risposte nascoste)",
      },
      {
        src: "/images/kit/scienziati-pazzi-colora.jpg",
        caption: "Il gioco da colorare con la parola nascosta",
      },
      {
        src: "/images/kit/scienziati-pazzi-mappa.jpg",
        full: "/images/kit/scienziati-pazzi-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      { src: "/images/kit/scienziati-pazzi-diploma.jpg", caption: "Il diploma di squadra" },
    ],
  },
  "detective-in-azione": {
    story:
      "Qualcuno ha rubato le prove in giro per il parco, e tutti i sospetti portano al Fantasma! Il detective Aldo ha bisogno di aiuto: ragionare sugli indizi, smascherare le bugie, risolvere codici e calcoli e raccogliere le 6 prove per chiudere il caso.",
    pages: 11,
    contents: [
      "Istruzioni per chi organizza, con l'elenco dei nascondigli",
      "Il caso del Fantasma in 6 capitoli",
      "6 enigmi (codici, calcoli, bugie da smascherare), ognuno con la sua prova fisica",
      "Tra questi, 2 giochi da colorare: colorando solo le caselle giuste appare il numero che risolve l'enigma",
      "Risposte e indizi per l'organizzatore",
      "La mappa del parco in 6 pezzi da ritagliare e ricomporre",
      "Il certificato di squadra Detective Esperti",
    ],
    needs:
      "Una stampante, le forbici, un taccuino (o un foglio e una penna) per squadra, pennarelli per i giochi da colorare e un baule o un sacchetto con caramelle e premi.",
    teams:
      "I bambini si dividono in due squadre che risolvono gli stessi enigmi in contemporanea: vince il turno chi risponde prima, ma il punteggio è solo per gioco. Alla fine tutti cercano insieme il tesoro.",
    gallery: [
      {
        src: "/images/kit/detective-in-azione-tappa.jpg",
        caption: "Due enigmi (risposte nascoste)",
      },
      {
        src: "/images/kit/detective-in-azione-colora.jpg",
        caption: "Il gioco da colorare con il numero nascosto",
      },
      {
        src: "/images/kit/detective-in-azione-mappa.jpg",
        full: "/images/kit/detective-in-azione-mappa-intera.jpg",
        caption: "La mappa da ricomporre",
      },
      { src: "/images/kit/detective-in-azione-diploma.jpg", caption: "Il certificato di squadra" },
    ],
  },
  "mystery-party": {
    story:
      "Il tesoro della festa è sparito! Al suo posto c'è solo un bigliettino firmato «il Ladro Misterioso», che ha nascosto le caramelle in casa e lasciato una pista di indizi. Chi risolve tutti gli enigmi, nell'ordine giusto, trova il tesoro.",
    pages: 12,
    contents: [
      "Istruzioni e soluzioni solo per l'organizzatore",
      "L'incipit da leggere ad alta voce",
      "10 bigliettini indizio per ciascuna squadra: ogni soluzione porta al nascondiglio successivo",
      "Tra gli indizi, un cerca-parole e un gioco da colorare che nascondono il prossimo nascondiglio, con le soluzioni per l'organizzatore",
      "Il diploma di Detective dell'Anno",
    ],
    needs:
      "Una stampante, le forbici, una pentola con coperchio in cui nascondere il tesoro, caramelle o dolcetti da metterci dentro e dei pennarelli per il gioco da colorare.",
    teams:
      "Due squadre giocano in parallelo con le stesse schede, ognuna con il suo foglio delle risposte. Va bene anche con squadre di due o tre ragazzi.",
    prep: "Circa 20 minuti: stampi, ritagli i bigliettini e li nascondi a ritroso, dal 10 al 2, seguendo le istruzioni. Il primo lo consegni a mano.",
    gallery: [
      {
        src: "/images/kit/mystery-party-missione.jpg",
        caption: "La missione da leggere alle squadre",
      },
      { src: "/images/kit/mystery-party-schede.jpg", caption: "Le schede enigma (testo nascosto)" },
      {
        src: "/images/kit/mystery-party-cercaparole.jpg",
        caption: "Il cerca-parole con il mobile nascosto",
      },
      {
        src: "/images/kit/mystery-party-diploma.jpg",
        caption: "Il diploma di Detective dell'Anno",
      },
    ],
  },
  "incantesimo-perduto": {
    story:
      "La strega Morgana ha rubato il Libro degli Incantesimi dell'Accademia di Magia! Gli apprendisti maghi risolvono gli enigmi magici, trovano il Codice Segreto e seguono gli ultimi indizi per recuperare il Libro, fatto di caramelle e dolci.",
    pages: 13,
    contents: [
      "Guida e soluzioni solo per l'organizzatore",
      "Il messaggio urgente da leggere alle squadre e il foglio del codice",
      "8 schede enigma per ciascuna squadra: le prime 6 formano il Codice Segreto, le ultime 2 portano al Libro",
      "Tra gli enigmi, un cerca-parole e un gioco da colorare che nascondono un numero, con le soluzioni per l'organizzatore",
      "Il diploma di Mago Certificato",
    ],
    needs:
      "Una stampante, le forbici, fogli e penne per i calcoli, pennarelli per il gioco da colorare, un fiocco colorato per segnare l'albero finale e una scatola o un libro decorato pieno di caramelle.",
    teams:
      "Due squadre giocano in parallelo con le stesse schede, ognuna con il suo foglio delle risposte. Va bene anche con squadre di due o tre ragazzi.",
    prep: "Circa 20 minuti: stampi, ritagli le schede enigma e le dividi tra le due squadre, leghi il fiocco colorato all'albero finale e nascondi il Libro degli Incantesimi con le caramelle.",
    gallery: [
      {
        src: "/images/kit/incantesimo-perduto-missione.jpg",
        caption: "La missione da leggere alle squadre",
      },
      {
        src: "/images/kit/incantesimo-perduto-schede.jpg",
        caption: "Le schede enigma (testo nascosto)",
      },
      {
        src: "/images/kit/incantesimo-perduto-cercaparole.jpg",
        caption: "Il cerca-parole con il numero nascosto",
      },
      {
        src: "/images/kit/incantesimo-perduto-diploma.jpg",
        caption: "Il diploma di Mago Certificato",
      },
    ],
  },
  "laboratorio-segreto": {
    story:
      "Il Dottor X ha fatto irruzione nel Laboratorio Gamma e ha rubato la Formula Z-9, la ricetta del dolce più buono del mondo, chiudendola in una cassaforte digitale. Gli agenti scelti risolvono 8 enigmi per scoprire il codice a 4 cifre.",
    pages: 13,
    contents: [
      "Guida e soluzioni solo per l'organizzatore",
      "Il messaggio urgente da leggere alle squadre e il foglio del codice",
      "8 schede enigma per ciascuna squadra, da risolvere a coppie per ottenere le 4 cifre",
      "Tra gli enigmi, un cerca-parole e un gioco da colorare che nascondono un numero, con le soluzioni per l'organizzatore",
      "Il diploma di Agente Speciale",
    ],
    needs:
      "Una stampante, le forbici, matite o penne e fogli per i calcoli, pennarelli per il gioco da colorare, un tavolo grande e una scatola di caramelle come premio finale.",
    teams:
      "Due squadre giocano in parallelo con le stesse schede, ognuna con il suo foglio delle risposte. Va bene anche con squadre di due o tre ragazzi.",
    prep: "Circa 15 minuti: stampi, ritagli le schede enigma e le dividi tra le due squadre. Si gioca seduti al tavolo, senza nascondere niente.",
    gallery: [
      {
        src: "/images/kit/laboratorio-segreto-missione.jpg",
        caption: "La missione da leggere alle squadre",
      },
      {
        src: "/images/kit/laboratorio-segreto-schede.jpg",
        caption: "Le schede enigma (testo nascosto)",
      },
      {
        src: "/images/kit/laboratorio-segreto-cercaparole.jpg",
        caption: "Il cerca-parole con il numero nascosto",
      },
      {
        src: "/images/kit/laboratorio-segreto-diploma.jpg",
        caption: "Il diploma di Agente Speciale",
      },
    ],
  },
  "sopravvivenza-nel-bosco": {
    story:
      "Il campo base con le scorte è stato nascosto per sicurezza, e un ranger ha creato un percorso di enigmi per proteggerlo. Due squadre, gli Orsi e le Volpi, risolvono gli enigmi, scoprono il codice e trovano il campo base.",
    pages: 12,
    contents: [
      "Guida e soluzioni solo per l'organizzatore",
      "Il messaggio urgente da leggere alle squadre e il foglio del codice",
      "8 schede enigma per gli Orsi e 8 per le Volpi, da appendere a 6 punti stazione",
      "Tra gli enigmi, un cerca-parole e un gioco da colorare che nascondono un numero, con le soluzioni per l'organizzatore",
      "Il diploma di Esploratori Certificati",
    ],
    needs:
      "Uno spazio all'aperto con 5-6 punti distinti, una stampante, le forbici, nastro adesivo, pennarelli per il gioco da colorare, un fiocco colorato per l'albero finale e una scatola di caramelle da nascondere.",
    teams:
      "Due squadre giocano in parallelo con le stesse schede, ognuna con il suo foglio delle risposte. Va bene anche con squadre di due o tre ragazzi.",
    prep: "Circa 30 minuti: stampi, ritagli le schede, nascondi il tesoro e appendi gli enigmi ai 6 punti stazione.",
    gallery: [
      {
        src: "/images/kit/sopravvivenza-nel-bosco-missione.jpg",
        caption: "La missione da leggere alle squadre",
      },
      {
        src: "/images/kit/sopravvivenza-nel-bosco-schede.jpg",
        caption: "Le schede enigma (testo nascosto)",
      },
      {
        src: "/images/kit/sopravvivenza-nel-bosco-cercaparole.jpg",
        caption: "Il cerca-parole con il numero nascosto",
      },
      {
        src: "/images/kit/sopravvivenza-nel-bosco-diploma.jpg",
        caption: "Il diploma di Esploratori Certificati",
      },
    ],
  },
};

export const getKitDetail = (slug: string) => kitDetails[slug];
