import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { textHead } from "@/components/TextPage";
import { brand } from "@/data/packages";
import { sendContactMessage } from "@/lib/contact.functions";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Route = createFileRoute("/contatti")({
  head: textHead("Contatti", "Come contattarci"),
  component: Contatti,
});

function Contatti() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [messaggio, setMessaggio] = useState("");
  // Honeypot: campo nascosto via CSS (non con display:none, che i bot più
  // smaliziati ignorano), nessun umano lo compila.
  const [azienda, setAzienda] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const nomeValid = nome.trim().length > 0;
  const emailValid = EMAIL_RE.test(email.trim());
  const messaggioValid = messaggio.trim().length > 0;
  const formValid = nomeValid && emailValid && messaggioValid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!formValid) return;
    setStatus("sending");
    setErrorMessage(null);
    try {
      await sendContactMessage({ data: { nome, email, messaggio, azienda } });
      setStatus("sent");
      setNome("");
      setEmail("");
      setMessaggio("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Qualcosa è andato storto, riprova tra poco.",
      );
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-4xl font-extrabold">Contatti</h1>
      <p className="mt-5 text-muted-foreground">
        Hai una domanda prima di acquistare, un problema con un file scaricato o qualsiasi altra
        richiesta? Scrivici qui sotto, ti rispondiamo il prima possibile.
      </p>

      {status === "sent" ? (
        <div className="card-fun mt-6 p-6">
          <h2 className="text-xl font-extrabold">Messaggio inviato!</h2>
          <p className="mt-2 text-muted-foreground">
            Grazie, abbiamo ricevuto la tua richiesta: ti risponderemo via email il prima
            possibile (di solito entro 24-48 ore).
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 font-bold text-foreground underline"
          >
            Invia un altro messaggio
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="card-fun mt-6 space-y-5 p-6">
          {/* Honeypot: fuori schermo, non nascosto con display:none/hidden, così
              i bot che controllano la visibilità vengono comunque ingannati. */}
          <div
            aria-hidden="true"
            className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden"
          >
            <label htmlFor="azienda">Azienda</label>
            <input
              id="azienda"
              name="azienda"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={azienda}
              onChange={(e) => setAzienda(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="nome" className="block font-bold">
              Il tuo nome
            </label>
            <input
              id="nome"
              type="text"
              autoComplete="name"
              placeholder="Mario Rossi"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="field mt-2"
            />
            {touched && !nomeValid && (
              <p className="mt-2 text-sm font-bold text-destructive">Inserisci il tuo nome.</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block font-bold">
              La tua email
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="tunome@esempio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field mt-2"
            />
            {touched && !emailValid && (
              <p className="mt-2 text-sm font-bold text-destructive">
                Inserisci un indirizzo email valido.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="messaggio" className="block font-bold">
              Messaggio
            </label>
            <textarea
              id="messaggio"
              rows={5}
              placeholder="Scrivi qui la tua domanda o richiesta..."
              value={messaggio}
              onChange={(e) => setMessaggio(e.target.value)}
              className="field mt-2"
            />
            {touched && !messaggioValid && (
              <p className="mt-2 text-sm font-bold text-destructive">Scrivi un messaggio.</p>
            )}
          </div>

          {status === "error" && (
            <p className="text-sm font-bold text-destructive">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn h-auto rounded-full border-0 bg-primary px-7 py-3 text-lg font-extrabold text-primary-foreground disabled:opacity-60"
          >
            {status === "sending" ? "Invio in corso…" : "Invia messaggio"}
          </button>
        </form>
      )}

      <h2 className="mt-10 text-xl font-extrabold">Preferisci scrivere direttamente?</h2>
      <p className="mt-2 text-muted-foreground">
        Puoi scriverci anche a{" "}
        <a href="mailto:ordini@misteroinfesta.it" className="font-bold text-foreground underline">
          ordini@misteroinfesta.it
        </a>
        .
      </p>

      <h2 className="mt-8 text-xl font-extrabold">Dati dell'attività</h2>
      <p className="mt-2 text-muted-foreground">Partita IVA: 11841160960</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {brand.name} è un marchio con cui opera questa attività.
      </p>
    </div>
  );
}
