import { Link } from "@tanstack/react-router";

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-10 font-display text-2xl font-extrabold sm:text-3xl">{children}</h2>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>
);

export function FestaDiCompleannoSePiove() {
  return (
    <>
      <P>
        Tre giorni prima della festa, inizia il rituale di tutti i genitori che hanno organizzato
        qualcosa all'aperto: aprire l'app del meteo venti volte al giorno. E se piove davvero, il
        panico arriva quasi sempre lo stesso: "E adesso dove li metto, venti bambini, per due ore?"
        La buona notizia è che un piano B che funziona si prepara in pochi minuti, non il giorno
        stesso — e qui trovi esattamente come farlo, senza bisogno di una casa enorme.
      </P>

      <H2>Il piano B si decide prima, non la mattina della festa</H2>
      <P>
        L'errore più comune non è non avere un piano B, ma deciderlo troppo tardi — la mattina
        stessa, con gli invitati che arrivano tra un'ora e la casa ancora da sistemare. Il momento
        giusto per pensarci è quando prepari gli inviti: basta scegliere <em>già allora</em> quali
        giochi puoi spostare in casa e cosa ti serve per farlo, così il giorno della festa esegui
        soltanto, senza inventare nulla sotto pressione.
      </P>
      <P>
        Una buona regola pratica: guarda le previsioni tre giorni prima (orientative) e il giorno
        prima (molto più affidabili). Se la probabilità di pioggia supera il 40-50% il giorno
        prima, conviene avvisare già gli invitati che "si potrebbe giocare in casa" — evita la
        sorpresa dell'ultimo minuto e nessun genitore si stupisce vedendo i bambini scalzi sul
        tappeto invece che in giardino.
      </P>

      <H2>Quanto spazio serve davvero per spostare la festa in casa</H2>
      <P>
        Non serve un salone: bastano circa 2 metri quadrati liberi a bambino per far girare un
        gruppo senza che si pestino i piedi — per 10 bambini, una stanza libera di 15-20 metri
        quadrati (soggiorno più corridoio, spesso) è più che sufficiente. I passaggi pratici che
        fanno davvero la differenza:
      </P>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
        <li>
          Sposta <strong className="text-foreground">un solo mobile ingombrante</strong> (il
          tavolino basso, di solito) invece di provare a svuotare tutta la stanza: risparmi tempo e
          hai comunque spazio sufficiente.
        </li>
        <li>
          Libera un corridoio o un ingresso come "zona 2": molti giochi a tappe funzionano meglio
          se i bambini si spostano tra due stanze invece di stare fermi in una sola.
        </li>
        <li>
          Metti via (o alza) solo gli oggetti davvero fragili — vasi, cornici basse, soprammobili
          — e non di più: una casa troppo "spogliata" mette a disagio anche i genitori che
          accompagnano i bambini.
        </li>
        <li>
          Stendi un telo o dei vecchi asciugamani vicino all'ingresso per scarpe bagnate: un
          dettaglio piccolo che evita il fastidio più comune di una festa in casa sotto la
          pioggia.
        </li>
      </ul>

      <H2>I giochi che reggono il passaggio da giardino a salotto</H2>
      <P>
        Non tutti i giochi pensati per l'aperto si adattano bene in casa, ma la maggior parte sì,
        con piccoli aggiustamenti. La regola generale: tutto ciò che richiede corsa libera va
        sostituito con qualcosa che richiede equilibrio, precisione o velocità di mano — stesso
        livello di divertimento, meno spazio.
      </P>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
        <li>
          <strong className="text-foreground">Caccia al tesoro all'aperto → caccia al tesoro in
          casa.</strong> Gli stessi indizi scritti per il giardino, con i nascondigli cambiati (il
          melo diventa il divano, la fontana diventa il lavandino): la storia resta identica,
          cambia solo dove si cerca.
        </li>
        <li>
          <strong className="text-foreground">Corsa a staffetta → percorso a ostacoli fermo.</strong>{" "}
          Cuscini da scavalcare, una sedia da girare intorno, un nastro adesivo a terra da seguire
          in equilibrio: stesso spirito di gara, zero corsa sfrenata tra i mobili.
        </li>
        <li>
          <strong className="text-foreground">Caccia alle monete nella sabbia → caccia nel riso.</strong>{" "}
          Una vaschetta di riso (o farina gialla) con dentro monete finte o piccoli oggetti:
          stesso gesto, stessa eccitazione, zero sabbia da ripulire dal prato.
        </li>
        <li>
          <strong className="text-foreground">Tiro al bersaglio.</strong> Palline morbide o
          palloncini da lanciare in scatole di cartone decorate: funziona identico al chiuso e in
          giardino, è uno dei pochi giochi che non richiede nessun adattamento.
        </li>
      </ul>

      <div className="card-fun mt-6 bg-accent/30 p-5">
        <p className="font-extrabold">🌧️ Una caccia al tesoro in casa, gratis da stampare</p>
        <p className="mt-1 text-muted-foreground">
          Per un pomeriggio di pioggia abbiamo preparato una caccia al tesoro per grandi e bambini:
          4 indovinelli e 3 disegni da colorare svelano la parola che porta al tesoro.
        </p>
        <Link
          to="/caccia-al-tesoro-quando-piove"
          className="mt-2 inline-block font-bold text-primary underline"
        >
          Scaricala gratis →
        </Link>
      </div>

      <H2>Tre errori che rovinano il piano B (anche quando c'è)</H2>
      <P>
        <strong className="text-foreground">Avere un piano B "a parole" ma senza materiale pronto.</strong>{" "}
        Sapere in teoria cosa si farebbe in casa non basta: se gli indizi, i premi o i cartoncini
        del gioco non sono già stampati e pronti in una scatola, il piano B richiede comunque
        mezz'ora di preparazione last minute — proprio quando non ce l'hai.
      </P>
      <P>
        <strong className="text-foreground">Dimezzare la durata del gioco "tanto siamo in casa".</strong>{" "}
        È la tentazione più comune, ma è anche quella che delude di più i bambini: un piano B vale
        quanto il piano originale solo se dura altrettanto, quindi meglio tenere lo stesso numero
        di indizi e tappe, adattando solo i nascondigli.
      </P>
      <P>
        <strong className="text-foreground">Contare sul giardino al 100% fino all'ultimo.</strong>{" "}
        Anche con un bel sole previsto, un piano B pronto (anche solo "sulla carta", con i
        materiali già stampati in una cartellina) costa pochi minuti in più in fase di
        preparazione e toglie completamente l'ansia da meteo nei giorni prima della festa.
      </P>

      <H2>Due domande che ci fanno spesso</H2>
      <P>
        <strong className="text-foreground">Quanto preavviso serve per avvisare gli invitati del cambio in casa?</strong>{" "}
        Basta un messaggio il giorno prima o la mattina stessa ("probabile pioggia, si gioca in
        casa, portate scarpe comode da togliere all'ingresso"): i genitori lo apprezzano molto più
        di una sorpresa dell'ultimo minuto davanti alla porta.
      </P>
      <P>
        <strong className="text-foreground">Conviene annullare la festa se piove, invece di spostarla in casa?</strong>{" "}
        Quasi mai: nella pratica i bambini si divertono allo stesso modo (spesso di più, perché la
        casa è un ambiente nuovo da esplorare rispetto al solito giardino), e annullare comporta
        molto più stress — tra chi deve riorganizzare, chi non può più venire alla nuova data e
        il cibo già preparato — di quanto ne risparmi davvero.
      </P>

      <div className="card-fun mt-10 flex flex-col items-start gap-4 bg-accent/30 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-extrabold">
            Zero imprevisti: il Pack Età 4-in-1
          </p>
          <p className="mt-1 text-muted-foreground">
            2 avventure pensate per l'aperto e 2 per la casa, tutte della stessa fascia d'età:
            qualsiasi tempo faccia, stampi quella giusta e la festa parte comunque.
          </p>
        </div>
        <Link
          to="/"
          hash="pacchetti"
          className="btn shrink-0 bg-primary px-6 py-3 text-primary-foreground"
        >
          Scopri i pacchetti
        </Link>
      </div>
    </>
  );
}
