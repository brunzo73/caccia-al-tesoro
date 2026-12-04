import { createFileRoute } from "@tanstack/react-router";
import { TextPage, textHead } from "@/components/TextPage";
import { brand } from "@/data/packages";

export const Route = createFileRoute("/privacy")({
  head: textHead("Privacy", "Informativa sulla privacy"),
  component: () => (
    <TextPage title="Privacy">
      <p className="text-sm">Ultimo aggiornamento: 5 dicembre 2026</p>
      <p>
        Questa informativa spiega quali dati raccogliamo quando acquisti un kit su {brand.name}.it
        e come li usiamo, ai sensi del Regolamento (UE) 2016/679 (GDPR).
      </p>

      <h2>Titolare del trattamento</h2>
      <p>
        Vigo Lorenzo, ditta individuale, P.IVA 11841160960 — contattabile a{" "}
        <a href="mailto:ordini@misteroinfesta.it">ordini@misteroinfesta.it</a>.
      </p>

      <h2>Quali dati raccogliamo e perché</h2>
      <ul>
        <li>
          <strong>Email</strong>, indicata da te nel modulo d'ordine: serve per inviarti i link di
          download dei PDF acquistati e per risponderti se ci scrivi. Base giuridica: esecuzione
          del contratto di acquisto.
        </li>
        <li>
          <strong>Dati di pagamento</strong> (es. numero di carta): raccolti ed elaborati
          direttamente da Stripe, mai dal nostro sito. Base giuridica: esecuzione del contratto.
        </li>
      </ul>
      <p>
        Non conserviamo un nostro archivio degli ordini: email e dettagli di acquisto restano nei
        sistemi dei fornitori elencati sotto, secondo le loro rispettive informative.
      </p>

      <h2>A chi affidiamo i tuoi dati</h2>
      <ul>
        <li>
          <strong>Stripe</strong> (Stripe Payments Europe, Ltd.), per l'elaborazione del pagamento.
        </li>
        <li>
          <strong>Resend</strong>, per l'invio dell'email con i link di download.
        </li>
        <li>
          <strong>Netlify</strong>, che ospita il sito e fa funzionare il modulo d'ordine.
        </li>
      </ul>
      <p>
        Questi fornitori hanno sede anche fuori dall'Unione Europea (Stati Uniti): il trasferimento
        dei dati verso di loro avviene sulla base delle clausole contrattuali standard previste
        dalla normativa europea.
      </p>

      <h2>Cookie e font esterni</h2>
      <p>
        Il nostro sito non installa cookie di profilazione o di analisi del traffico. La pagina di
        pagamento, ospitata da Stripe su un proprio dominio, può installare i propri cookie tecnici
        secondo la privacy policy di Stripe. Il sito carica inoltre alcuni caratteri tipografici
        (font) direttamente dai server di Google: nel farlo, il tuo browser comunica a Google il
        tuo indirizzo IP.
      </p>

      <h2>Per quanto tempo conserviamo i dati</h2>
      <p>
        Conserviamo i dati necessari (es. per obblighi fiscali e contabili) per il tempo previsto
        dalla legge; oltre questo termine, restano solo nei sistemi dei fornitori sopra indicati,
        secondo le loro policy di conservazione.
      </p>

      <h2>I tuoi diritti</h2>
      <p>
        Puoi chiederci in qualsiasi momento di accedere ai tuoi dati, correggerli, cancellarli,
        limitarne l'uso o riceverli in formato trasferibile, scrivendo a{" "}
        <a href="mailto:ordini@misteroinfesta.it">ordini@misteroinfesta.it</a>. Hai inoltre diritto
        di proporre reclamo al Garante per la protezione dei dati personali.
      </p>

      <h2>Modifiche</h2>
      <p>
        Possiamo aggiornare questa informativa nel tempo: la versione pubblicata su questa pagina è
        sempre quella attuale.
      </p>
    </TextPage>
  ),
});
