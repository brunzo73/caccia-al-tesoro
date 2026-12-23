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
        <strong>Cookie tecnici (sempre attivi).</strong> Servono a far funzionare il sito e non
        richiedono il consenso. Tra questi c'è il cookie <code>mif_consent</code>, che ricorda la
        tua scelta sui cookie (con la data e la versione di questa informativa) per circa 6 mesi.
        La pagina di pagamento, ospitata da Stripe su un proprio dominio, può installare i propri
        cookie tecnici secondo la privacy policy di Stripe.
      </p>
      <p>
        <strong>Meta Pixel (solo con il tuo consenso).</strong> Se lo accetti, usiamo il Meta Pixel
        di Meta Platforms Ireland Ltd per misurare le visite e gli acquisti che arrivano dalle
        nostre pubblicità su Facebook e Instagram e per migliorarle. La base giuridica è il tuo
        consenso. Il pixel installa il cookie <code>_fbp</code>, che dura circa 90 giorni. Meta
        tratta questi dati secondo la propria{" "}
        <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
          informativa privacy
        </a>
        . Senza consenso il pixel non viene caricato e non inviamo nulla a Meta.
      </p>
      <p>
        <strong>Come cambiare idea.</strong> Puoi accettare o revocare il consenso quando vuoi dal
        link "Preferenze cookie" in fondo a ogni pagina. Se lo revochi, il pixel smette di
        funzionare e cancelliamo i cookie di Meta dal nostro sito.
      </p>
      <p>
        <strong>Font.</strong> Il sito carica alcuni caratteri tipografici (font) direttamente dai
        server di Google: nel farlo, il tuo browser comunica a Google il tuo indirizzo IP.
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
