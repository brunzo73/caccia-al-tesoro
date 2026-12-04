import { createFileRoute } from "@tanstack/react-router";
import { TextPage, textHead } from "@/components/TextPage";
import { brand } from "@/data/packages";

export const Route = createFileRoute("/termini")({
  head: textHead("Termini e condizioni", "Termini e condizioni di vendita"),
  component: () => (
    <TextPage title="Termini e condizioni">
      <p className="text-sm">Ultimo aggiornamento: 5 dicembre 2026</p>

      <h2>1. Il venditore</h2>
      <p>
        Il venditore, titolare del sito {brand.name}.it, è Vigo Lorenzo, ditta individuale con
        P.IVA 11841160960, operante con il nome commerciale "{brand.name}". Per qualsiasi
        comunicazione: <a href="mailto:ordini@misteroinfesta.it">ordini@misteroinfesta.it</a>.
      </p>

      <h2>2. Cosa vendiamo</h2>
      <p>
        Vendiamo contenuti digitali: kit in formato PDF da scaricare e stampare autonomamente, con
        storie, indizi, prove e diplomi per organizzare una caccia al tesoro per feste di
        compleanno. Non vendiamo prodotti fisici: non è prevista alcuna spedizione.
      </p>

      <h2>3. Prezzi e pagamento</h2>
      <p>
        I prezzi indicati sul sito al momento dell'acquisto sono quelli definitivi da pagare, nella
        valuta indicata (euro). I pagamenti sono gestiti interamente da Stripe tramite carta di
        credito o debito: non riceviamo né conserviamo mai i dati della tua carta.
      </p>

      <h2>4. Consegna</h2>
      <p>
        Dopo il pagamento riceverai subito un'email, all'indirizzo che hai indicato nel modulo
        d'ordine, con i link per scaricare i PDF acquistati. Se non la trovi entro pochi minuti,
        controlla anche nello spam e poi scrivici ai contatti sopra.
      </p>

      <h2>5. Diritto di recesso</h2>
      <p>
        Per gli acquisti online, la legge riconosce di norma al consumatore un diritto di recesso
        di 14 giorni. Trattandosi però di contenuto digitale non fornito su un supporto materiale,
        tale diritto non si applica quando l'esecuzione è iniziata con il tuo consenso espresso
        preventivo e con la tua consapevole accettazione della perdita del diritto di recesso (art.
        59, lett. o, del Codice del Consumo). Per questo, prima di pagare ti chiediamo di spuntare
        una casella con cui confermi di voler ricevere subito il contenuto e di accettare, così, di
        perdere il diritto di recesso: senza questa conferma non è possibile completare l'acquisto.
      </p>

      <h2>6. Uso consentito dei file</h2>
      <p>
        I PDF acquistati sono per il tuo uso personale e familiare (organizzare la tua festa, e
        stamparli tutte le volte che vuoi per quell'occasione). Non è consentito rivenderli,
        ridistribuirli, pubblicarli online o condividerli al di fuori dell'ambito personale.
      </p>

      <h2>7. Problemi con un file</h2>
      <p>
        Se un file non si apre, un link non funziona o manca qualcosa rispetto a quanto acquistato,
        scrivici: risolviamo l'inconveniente o, se necessario, procediamo al rimborso.
      </p>

      <h2>8. Legge applicabile</h2>
      <p>
        Questi termini sono regolati dalla legge italiana. Per qualsiasi controversia, se agisci in
        qualità di consumatore, resta fermo il foro del tuo luogo di residenza o domicilio, quando
        previsto come inderogabile dalla legge.
      </p>

      <h2>9. Modifiche</h2>
      <p>
        Possiamo aggiornare questi termini nel tempo: la versione pubblicata su questa pagina al
        momento del tuo acquisto è quella che si applica all'ordine.
      </p>
    </TextPage>
  ),
});
