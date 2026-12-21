import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-10 font-display text-2xl font-extrabold sm:text-3xl">{children}</h2>
);

const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>
);

const B = ({ children }: { children: ReactNode }) => (
  <strong className="text-foreground">{children}</strong>
);

const OL = ({ children }: { children: ReactNode }) => (
  <ol className="mt-4 list-decimal space-y-2 pl-6 text-muted-foreground">{children}</ol>
);

const NataleLink = () => (
  <Link to="/caccia-al-regalo-di-natale" className="font-bold text-primary underline">
    Caccia al regalo di Natale
  </Link>
);

const TABLE = [
  ["Caccia al regalo in casa", "dai 5 anni, con adulti", "10-15 minuti", "un regalo da nascondere, fogli stampati"],
  ["Mimo natalizio", "dai 4 anni", "5 minuti", "bigliettini con parole di Natale"],
  ["Quiz di famiglia", "dai 7 anni", "15 minuti", "domande sulla famiglia e sul Natale"],
  ["Indovina il personaggio", "dai 6 anni", "5 minuti", "post-it e una penna"],
  ["Gara dei pacchetti", "dai 4 anni", "5 minuti", "carta da regalo avanzata, scotch, scatole"],
  ["Karaoke di Natale", "per tutti", "2 minuti", "un telefono e una cassa"],
  ["Gioco dei bigliettini", "dagli 8 anni", "5 minuti", "carta, penne, una ciotola"],
];

export function GiochiPranzoDiNatale() {
  return (
    <>
      <div className="card-fun bg-accent/30 p-5">
        <p className="leading-relaxed">
          <B>In breve:</B> dopo il pranzo di Natale, le alternative alla tombola che funzionano
          meglio con grandi e piccoli insieme sono quelle a squadre miste, in cui i bambini fanno le
          prove pratiche e gli adulti ragionano: la caccia al regalo in casa, il mimo natalizio, il
          quiz di famiglia, "indovina il personaggio", la gara dei pacchetti, il karaoke di Natale e
          il gioco dei bigliettini. Quasi tutti si preparano in pochi minuti con quello che c'è già
          in casa.
        </p>
      </div>

      <P>
        La tombola resta un classico, ma ha due limiti: i bambini piccoli si annoiano presto e, dopo
        un paio di cartelle, tutti restano seduti allo stesso posto. Qui sotto trovi sette idee per
        far alzare tutti da tavola, nonni compresi.
      </P>

      <H2>Tabella rapida</H2>
      <div className="mt-4 overflow-x-auto rounded-xl border-2 border-foreground">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm sm:text-base">
          <thead className="bg-muted">
            <tr>
              {["Gioco", "Età consigliata", "Preparazione", "Cosa serve"].map((h) => (
                <th key={h} scope="col" className="px-3 py-2 font-extrabold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TABLE.map(([gioco, eta, prep, serve]) => (
              <tr key={gioco} className="border-t border-foreground/15 align-top">
                <th scope="row" className="px-3 py-2 font-bold">
                  {gioco}
                </th>
                <td className="px-3 py-2 text-muted-foreground">{eta}</td>
                <td className="px-3 py-2 text-muted-foreground">{prep}</td>
                <td className="px-3 py-2 text-muted-foreground">{serve}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>1. Caccia al regalo in casa</H2>
      <P>
        È il gioco che coinvolge di più, perché mescola movimento, indovinelli e una ricompensa vera
        alla fine.
      </P>
      <P>
        <B>Come funziona:</B>
      </P>
      <OL>
        <li>Prima del pranzo, un adulto nasconde un regalo (va bene anche un sacchetto di cioccolatini).</li>
        <li>
          Si dividono i presenti in <B>due squadre miste</B>, ognuna con bambini e adulti.
        </li>
        <li>
          Ogni squadra segue un percorso di tappe: a ogni tappa i bambini superano una piccola prova
          (un saltello, un equilibrio, un oggetto da trovare) e gli adulti risolvono un indovinello.
          La soluzione dell'indovinello indica il posto della casa dove si trova la tappa successiva.
        </li>
        <li>
          A ogni tappa si trova un pezzo di mappa. Chi ricompone per primo la mappa scopre dov'è
          nascosto il regalo.
        </li>
      </OL>
      <P>
        <B>Perché funziona:</B> nessuno resta a guardare. I bambini fanno la parte pratica, gli
        adulti quella di ragionamento, e per andare avanti devono collaborare.
      </P>
      <P>
        Se non hai tempo di inventare indovinelli e mappe, esiste una versione già pronta: la{" "}
        <NataleLink /> di MisteroInFesta è un PDF da stampare, con due squadre (Renne contro Elfi),
        prove per i bambini, indovinelli per gli adulti, una mappa in 6 pezzi da ricomporre e i
        diplomi finali. Arriva subito via email, quindi si può stampare anche la mattina del 25.
      </P>

      <H2>2. Mimo natalizio</H2>
      <P>
        Il classico mimo, ma con parole a tema: "Babbo Natale incastrato nel camino", "renna con il
        raffreddore", "nonna che apre il panettone".
      </P>
      <P>
        <B>Consiglio:</B> prepara i bigliettini in due ciotole, una con parole semplici per i bambini
        e una con frasi più difficili per gli adulti. Si gioca a squadre e ogni mimo vale un punto
        se viene indovinato entro un minuto.
      </P>

      <H2>3. Quiz di famiglia</H2>
      <P>
        Domande sulla famiglia e sul Natale: "In che anno i nonni si sono sposati?", "Qual è il
        piatto che lo zio non mangia mai?", "Quante renne ha Babbo Natale?".
      </P>
      <P>
        <B>Consiglio:</B> alterna domande facili per i più piccoli e domande "di memoria" per gli
        adulti. Spesso le risate più belle arrivano dalle risposte sbagliate dei grandi.
      </P>

      <H2>4. Indovina il personaggio</H2>
      <P>
        Ognuno ha in fronte un post-it con un personaggio (Babbo Natale, il Grinch, l'Omino di
        Zenzero, la Befana…) e deve indovinare chi è facendo solo domande a cui si risponde sì o no.
      </P>
      <P>
        <B>Perché funziona:</B> si gioca anche restando seduti, quindi è perfetto per i nonni e per
        l'ora del caffè.
      </P>

      <H2>5. Gara dei pacchetti</H2>
      <P>
        Recupera la carta da regalo avanzata: vince chi incarta più velocemente una scatola (o un
        fratello, o lo zio!). Una variante per i più piccoli: incartare a occhi chiusi, guidati dalla
        voce di un adulto.
      </P>

      <H2>6. Karaoke di Natale</H2>
      <P>
        Bastano un telefono e una cassa: ognuno sceglie una canzone di Natale e il pubblico vota
        l'esibizione più divertente. Funziona soprattutto quando i bambini si stancano e serve un
        momento più tranquillo.
      </P>

      <H2>7. Gioco dei bigliettini</H2>
      <P>
        Ognuno scrive su un bigliettino un ricordo di Natale degli anni passati, senza firmarlo. Si
        mescolano i bigliettini in una ciotola e, a turno, si legge e si indovina chi l'ha scritto. È
        il gioco più "da famiglia" della lista: fa ridere e a volte commuovere.
      </P>

      <H2>Come organizzare il pomeriggio di Natale</H2>
      <OL>
        <li>
          <B>Prima del pranzo:</B> prepara il materiale (bigliettini, post-it, regalo nascosto).
          Bastano 15 minuti.
        </li>
        <li>
          <B>Subito dopo il pranzo:</B> parti con il gioco più movimentato, la caccia al regalo o la
          gara dei pacchetti, finché i bambini hanno energia.
        </li>
        <li>
          <B>Con il caffè e il panettone:</B> passa ai giochi da seduti, come il quiz, indovina il
          personaggio o i bigliettini.
        </li>
        <li>
          <B>Per chiudere:</B> karaoke o una premiazione con diplomi per tutti, così nessuno resta
          senza un ricordo della giornata.
        </li>
      </OL>

      <H2>Domande frequenti</H2>
      {GIOCHI_NATALE_FAQ.map((f) => (
        <P key={f.q}>
          <B>{f.q}</B> {f.a}
        </P>
      ))}

      <div className="card-fun mt-10 flex flex-col items-start gap-4 bg-accent/30 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-extrabold">
            Quest'anno, dopo il pranzo, prova qualcosa di nuovo.
          </p>
          <p className="mt-1 text-muted-foreground">
            La Caccia al regalo di Natale è pronta da stampare: scarichi il PDF, nascondi i pezzi
            della mappa e la sfida Renne contro Elfi può cominciare.
          </p>
        </div>
        <Link
          to="/caccia-al-regalo-di-natale"
          className="btn shrink-0 bg-primary px-6 py-3 text-primary-foreground"
        >
          Scopri la Caccia al regalo
        </Link>
      </div>
    </>
  );
}

/** Domande frequenti dell'articolo: usate anche per i dati strutturati FAQPage. */
export const GIOCHI_NATALE_FAQ = [
  {
    q: "Quali giochi fare a Natale con bambini e nonni insieme?",
    a: "Quelli a squadre miste, in cui ognuno ha un compito adatto alla sua età: per esempio la caccia al regalo (i bambini fanno le prove, gli adulti risolvono gli indovinelli) oppure \"indovina il personaggio\", che si gioca anche da seduti.",
  },
  {
    q: "Come organizzare una caccia al tesoro in casa a Natale?",
    a: "Nascondi un regalo, prepara un percorso di tappe con un indovinello per ognuna, dividi la famiglia in due squadre miste e fai ricomporre una mappa a pezzi per trovare il regalo. Se preferisci non preparare nulla, puoi usare un kit da stampare già pronto.",
  },
  {
    q: "Cosa fare dopo il pranzo di Natale invece della tombola?",
    a: "Un gioco che faccia alzare tutti da tavola, come la caccia al regalo o la gara dei pacchetti, seguito da un gioco più tranquillo, come il quiz di famiglia o il gioco dei bigliettini.",
  },
  {
    q: "Servono materiali particolari?",
    a: "No. Per quasi tutti i giochi di questa lista bastano carta, penne, post-it, un po' di carta da regalo avanzata e, per la caccia al regalo, una stampante e un paio di forbici.",
  },
];
