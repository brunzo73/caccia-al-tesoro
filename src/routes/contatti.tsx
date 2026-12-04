import { createFileRoute } from "@tanstack/react-router";
import { TextPage, textHead } from "@/components/TextPage";
import { brand } from "@/data/packages";

export const Route = createFileRoute("/contatti")({
  head: textHead("Contatti", "Come contattarci"),
  component: () => (
    <TextPage title="Contatti">
      <p>
        Hai una domanda prima di acquistare, un problema con un file scaricato o qualsiasi altra
        richiesta? Scrivici, ti rispondiamo il prima possibile.
      </p>
      <h2>Email</h2>
      <p>
        <a href="mailto:ordini@misteroinfesta.it">ordini@misteroinfesta.it</a>
      </p>
      <h2>Dati dell'attività</h2>
      <p>Partita IVA: 11841160960</p>
      <p className="text-sm">{brand.name} è un marchio con cui opera questa attività.</p>
    </TextPage>
  ),
});
