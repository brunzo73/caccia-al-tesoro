import { Link } from "@tanstack/react-router";

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-10 font-display text-2xl font-extrabold sm:text-3xl">{children}</h2>
);

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-4 leading-relaxed text-muted-foreground">{children}</p>
);

export function CosaFareBambiniInCasaQuandoPiove() {
  return (
    <>
      <P>
        Previsioni di pioggia per tutto il pomeriggio, niente parco, niente giardino: in pochi
        minuti si passa da "usciamo un po'" a "va bene, guardati un cartone". Non è un problema di
        pazienza dei genitori — è che tra "tablet per tre ore" e "mi devo inventare qualcosa dal
        nulla" sembra non esserci una vera via di mezzo. In realtà c'è, e funziona quasi sempre:
        attività da stampare, scelte per l'età giusta e organizzate in piccoli blocchi di tempo
        invece che in un'unica lunga occupazione.
      </P>

      <H2>Quanto schermo è "troppo"? Per orientarsi, non per sensi di colpa</H2>
      <P>
        Non esiste un numero valido per ogni famiglia, ma un punto di riferimento aiuta a
        orientarsi senza sensi di colpa. Le raccomandazioni della Società Italiana di Pediatria
        indicano, come limite massimo consigliato, circa un'ora al giorno tra i 2 e i 5 anni e non
        oltre le due ore al giorno tra i 5 e gli 8 anni: oltre quella soglia emergono più spesso
        difficoltà di comportamento e di attenzione. Non va presa come una regola rigida da
        rispettare ogni singolo pomeriggio di pioggia, ma come un promemoria pratico: se il
        pomeriggio è lungo, conviene alternare schermo e altre attività, non riempirlo tutto allo
        stesso modo.
      </P>

      <H2>Quanto dura davvero l'attenzione di un bambino</H2>
      <P>
        Il motivo per cui "una sola attività" raramente copre un pomeriggio intero non è che il
        bambino si comporta male: è che la sua capacità di restare concentrato su un solo compito
        è più breve di quanto pensiamo. Una regola pratica spesso citata da chi si occupa di
        sviluppo infantile è circa 2-3 minuti di attenzione per ogni anno di età, su un'attività
        guidata da un adulto: un bambino di 4 anni regge bene 8-12 minuti, uno di 8 anni 15-25
        minuti circa. In pratica, pianificare 3-4 attività diverse da 10-15 minuti ciascuna, con
        una piccola pausa tra una e l'altra, funziona molto meglio di un'unica attività che
        dovrebbe "tenerli buoni" per un'ora intera.
      </P>

      <H2>Perché i giochi da stampare funzionano meglio di quanto sembri</H2>
      <P>
        Labirinti, disegni da colorare ed enigmi semplici non sono solo un modo per riempire il
        tempo: ciascuno allena capacità specifiche, ed è per questo che vale la pena variarli
        invece di puntare su uno solo.
      </P>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
        <li>
          <strong className="text-foreground">Labirinti.</strong> Allenano la motricità fine e il
          controllo della penna, la coordinazione occhio-mano, la capacità di pianificare un
          percorso prima di tracciarlo e — nei vicoli ciechi — la tolleranza alla frustrazione: si
          torna indietro e si riprova, senza che nessuno "abbia sbagliato".
        </li>
        <li>
          <strong className="text-foreground">Disegni da colorare.</strong> Perfetti per i più
          piccoli: allenano concentrazione e controllo della mano, e hanno il vantaggio di non
          avere un modo "giusto" o "sbagliato" di farli, quindi nessuna frustrazione da gestire.
        </li>
        <li>
          <strong className="text-foreground">Piccoli enigmi e codici (dagli 8 anni).</strong>{" "}
          Mettono in gioco ragionamento logico e memoria di lavoro, con una gratificazione
          immediata nel momento in cui il codice si "apre" — è il motivo per cui a quell'età
          funzionano meglio dei semplici disegni.
        </li>
      </ul>

      <H2>Come organizzare il pomeriggio, per età</H2>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
        <li>
          <strong className="text-foreground">3-4 anni:</strong> labirinti molto larghi e disegni
          da colorare semplici, in blocchi di 10 minuti, sempre con un adulto vicino che
          accompagna senza fare al posto loro.
        </li>
        <li>
          <strong className="text-foreground">5-7 anni:</strong> si può alzare leggermente la
          difficoltà dei labirinti e introdurre i primi giochi di osservazione ("trova le 5
          differenze", unisci i puntini); 10-15 minuti a blocco, con una piccola pausa di
          movimento tra uno e l'altro.
        </li>
        <li>
          <strong className="text-foreground">8-10 anni:</strong> qui i bambini possono giocare
          da soli per tratti più lunghi: codici segreti, sudoku semplificati e piccoli enigmi di
          logica reggono 15-25 minuti senza bisogno di supervisione continua.
        </li>
        <li>
          <strong className="text-foreground">11+ anni:</strong> enigmi più articolati e missioni
          a più passaggi, magari a squadre tra fratelli o cugini: la sfida vera a quell'età conta
          più della singola attività isolata.
        </li>
      </ul>

      <H2>Tre errori che fanno finire prima il divertimento</H2>
      <P>
        <strong className="text-foreground">Puntare su una sola attività per tutto il
        pomeriggio.</strong> Per i motivi visti sopra, anche l'attività più bella si esaurisce in
        10-20 minuti: meglio avere subito pronte 2-3 alternative da alternare.
      </P>
      <P>
        <strong className="text-foreground">Stampare all'ultimo momento.</strong> Se la stampante
        si inceppa o manca l'inchiostro proprio mentre i bambini aspettano, il pomeriggio parte
        già in salita: conviene stampare tutto il necessario la sera prima o al mattino, con
        calma.
      </P>
      <P>
        <strong className="text-foreground">Scegliere il livello sbagliato per l'età.</strong> Un
        labirinto troppo facile annoia in trenta secondi, uno troppo difficile scoraggia subito:
        vale la pena avere a disposizione materiale diviso per fascia d'età, invece di un unico
        foglio "per tutti".
      </P>

      <H2>Due domande che ci fanno spesso</H2>
      <P>
        <strong className="text-foreground">Da che età si possono dare giochi da stampare?</strong>{" "}
        Già dai 3 anni, con disegni semplici da colorare e labirinti molto larghi fatti insieme a
        un adulto. Dagli 8 anni in su si possono introdurre codici ed enigmi di logica veri, che i
        bambini risolvono da soli.
      </P>
      <P>
        <strong className="text-foreground">Meglio un'attività sola ben fatta o tante attività
        brevi?</strong> Tante brevi: per via della durata reale dell'attenzione a ogni età, 3-4
        attività da 10-15 minuti tengono impegnato un bambino molto più a lungo di un'unica
        attività pensata per durare un'ora intera.
      </P>

      <div className="card-fun mt-10 flex flex-col items-start gap-4 bg-accent/30 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-extrabold">
            🌧️ 16 libri dei giochi, già pronti da stampare
          </p>
          <p className="mt-1 text-muted-foreground">
            32 pagine a libro — labirinti, enigmi, codici segreti e disegni da colorare, divisi
            per età dai 3 agli 11+ anni. 5 € a libro, oppure i 4 della stessa età a 15 €.
          </p>
        </div>
        <Link
          to="/libri-gioco"
          className="btn shrink-0 bg-primary px-6 py-3 text-primary-foreground"
        >
          Scopri i libri dei giochi
        </Link>
      </div>
    </>
  );
}
