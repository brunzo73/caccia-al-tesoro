import { Link } from "@tanstack/react-router";

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-10 font-display text-2xl font-extrabold sm:text-3xl">{children}</h2>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>
);

export function FestaATemaPiratiBambini() {
  return (
    <>
      <P>
        Tra tutti i temi per una festa di compleanno, quello dei pirati resta uno dei più
        richiesti: funziona a ogni età, non costa quasi nulla da allestire e si presta benissimo a
        una caccia al tesoro vera, con tanto di mappa e forziere finale. Il problema, quando lo si
        organizza da zero, è che le idee sparse online sono spesso pensate per i maschi, per il
        Carnevale o per gruppi molto piccoli — qui trovi come adattarlo a un compleanno vero, con
        bambini e bambine insieme, dai 5 ai 7 anni in su.
      </P>

      <H2>Il travestimento in tre minuti, senza costumi veri</H2>
      <P>
        Non serve comprare costumi da pirata per tutti gli invitati: bastano oggetti che si
        preparano in pochi minuti e che funzionano su qualsiasi vestito.
      </P>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
        <li>
          Una bandana scura (o una striscia di stoffa qualsiasi) legata in testa a ogni bambino
          appena arriva — è il gesto che "apre" la festa e li fa sentire subito parte della ciurma.
        </li>
        <li>
          Una benda sull'occhio di cartoncino nero con l'elastico: si fa in cinque minuti con le
          forbici, non serve altro materiale.
        </li>
        <li>
          Un "nome da pirata" assegnato all'ingresso (Barbanera Junior, Occhio di Falco, Piede
          Veloce...): i bambini lo usano per tutto il gioco ed è un modo semplice per far sì che
          nessuno si senta escluso, anche chi arriva timido.
        </li>
      </ul>

      <H2>Come fare una mappa del tesoro che sembra vera</H2>
      <P>
        Il dettaglio che fa la differenza, più di qualsiasi decorazione, è una mappa che sembri
        davvero vecchia. Il metodo più semplice ed efficace: bagna un foglio di carta con una
        bustina di tè (o caffè) tamponata con una spugna, lascialo asciugare per un paio d'ore, poi
        — solo un adulto, mai un bambino — brucia leggermente i bordi con un accendino su un
        piatto, tenendoli lontani da qualsiasi cosa infiammabile. Il risultato è una carta
        ingiallita e sbrindellata che i bambini riconoscono all'istante come "mappa del tesoro".
      </P>
      <P>
        Disegnaci sopra un percorso semplice (un albero, una fontana, il cancello del giardino),
        segna il punto di partenza con una X e nascondi lì il primo indizio. Come per ogni caccia al
        tesoro, la regola resta la stessa vista nella nostra guida generale: un indizio ogni 2-3
        anni di età media del gruppo, quindi per bambini di 5-7 anni 5-6 indizi bastano e avanzano.
      </P>

      <H2>5 giochi a tema pirati che funzionano davvero</H2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
        <li>
          <strong className="text-foreground">Duello di spade di spugna.</strong> Si trovano in
          qualsiasi negozio di giocattoli a pochi euro: a coppie, chi fa cadere la spada
          dell'altro vince il round — con la regola "niente colpi in testa o in faccia" ripetuta
          chiaramente prima di iniziare.
        </li>
        <li>
          <strong className="text-foreground">Caccia alle monete nel forziere di sabbia.</strong>{" "}
          Un secchio o una vaschetta piena di sabbia (o riso, in casa) con dentro monete finte o di
          cioccolato: ogni bambino ne cerca una, a mani nude o con un colino da cucina.
        </li>
        <li>
          <strong className="text-foreground">La plancia da attraversare.</strong> Una tavola di
          legno larga (o una striscia di nastro adesivo a terra, in versione sicura) appoggiata tra
          due cuscini: si attraversa in equilibrio prima di prendere l'indizio successivo.
        </li>
        <li>
          <strong className="text-foreground">Il nodo del marinaio.</strong> Con una cordicella
          morbida, i bambini più grandi (7 anni in su) provano a fare un semplice nodo a otto:
          chi riesce guadagna un indizio extra o un vantaggio nel gioco successivo.
        </li>
        <li>
          <strong className="text-foreground">Tiro al bersaglio del cannone.</strong> Una scatola
          di cartone decorata come un cannone, palline morbide da lanciare dentro: tre tentativi a
          testa, utile come "stazione" tra un indizio e l'altro per far muovere i bambini che
          aspettano il proprio turno.
        </li>
      </ul>

      <H2>Giardino, parco o salotto: dove funziona meglio</H2>
      <P>
        Il tema pirati nasce per l'aperto: sabbia, erba e un angolo di giardino bastano a creare
        l'isola del tesoro, e gli indizi si nascondono con molta più libertà (sotto un vaso, dentro
        una cassetta della posta finta, in cima a un albero basso). Se piove o non hai un
        giardino, si adatta benissimo anche in casa: il forziere di sabbia diventa una vaschetta di
        riso, la plancia un percorso di cuscini, e la mappa invece di portare "al melo in fondo al
        giardino" porta "al divano del salotto". La struttura del gioco resta identica, cambiano
        solo i nascondigli.
      </P>

      <H2>Due domande che ci fanno spesso</H2>
      <P>
        <strong className="text-foreground">A che età funziona meglio il tema pirati?</strong> Il
        punto dolce è 5-7 anni: a quell'età i bambini capiscono bene la storia (un capitano
        cattivo, una mappa da seguire, un tesoro da salvare) ma non sono ancora troppo grandi per
        il travestimento con bandana e benda. Funziona comunque anche a 3-4 anni, semplificando
        molto gli indizi, e con qualche sfida in più anche con gli 8-10 anni.
      </P>
      <P>
        <strong className="text-foreground">Quanto materiale serve davvero?</strong> Meno di
        quanto sembri: bandana, una mappa fatta in casa, due spade di spugna e un contenitore di
        sabbia o riso coprono il 90% dei giochi sopra. Il resto — la storia che lega tutto insieme,
        gli indizi scritti e il capitano cattivo da sconfiggere — è il lavoro che richiede più
        tempo, ed è esattamente quello che il nostro kit "Pirati del tesoro" ha già pronto.
      </P>

      <div className="card-fun mt-10 flex flex-col items-start gap-4 bg-accent/30 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-extrabold">
            🏴‍☠️ Pirati del tesoro: il kit pronto in 5 minuti
          </p>
          <p className="mt-1 text-muted-foreground">
            Mappa, 6 indizi, storia del Capitano e diplomi finali per bambini di 5-7 anni, pensato
            per l'aperto — stampi, nascondi e la festa è pronta.
          </p>
        </div>
        <Link
          to="/ordine"
          search={{ offerta: "singolo", tema: "pirati-del-tesoro" }}
          className="btn shrink-0 bg-primary px-6 py-3 text-primary-foreground"
        >
          Scopri il kit
        </Link>
      </div>
    </>
  );
}
