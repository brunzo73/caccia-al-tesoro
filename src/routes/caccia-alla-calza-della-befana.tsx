import { createFileRoute } from "@tanstack/react-router";
import { SeasonalLanding, type SeasonalConfig } from "@/components/SeasonalLanding";
import { brand, getOffer } from "@/data/packages";
import { faqLd, offerProductLd } from "@/lib/seo";

const TITLE = "Caccia alla calza della Befana per bambini e famiglie";
const DESCRIPTION =
  "Un gioco dell'Epifania in famiglia: due squadre, Scope contro Calze, grandi e piccoli insieme a caccia della calza nascosta in casa. PDF da stampare, pronto in 15 minuti.";

export const Route = createFileRoute("/caccia-alla-calza-della-befana")({
  head: () => ({
    meta: [
      { title: `${TITLE} | ${brand.name}` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${TITLE} | ${brand.name}` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      ...(getOffer("befana") ? [offerProductLd(getOffer("befana")!, "/caccia-alla-calza-della-befana", "/images/kit/befana-ventaglio.png")] : []),
      faqLd(CONFIG.faqs),
    ],
  }),
  component: CacciaAllaCalzaDellaBefana,
});

const CONFIG: SeasonalConfig = {
  offerId: "befana",
  titleStart: "Caccia alla calza",
  titleAccent: "della Befana",
  heroBg: "bg-[#cdeeea]!",
  fan: {
    src: "/images/kit/befana-ventaglio.png",
    alt: "Copertina, mappa e diploma del kit Caccia alla calza della Befana",
  },
  festiveLine: "Il 6 gennaio si gioca tutti insieme: nonni compresi! 🧦",
  pills: ["🗺️ Mappa da ricomporre", "🧹 2 percorsi: Scope e Calze", "🏆 Diploma per tutti"],
  decorations: "befana",
  welcome: {
    title: "Benvenuti all'Epifania di MisteroInFesta! 🧹",
    text: "Le feste stanno per finire, ma la Befana ha ancora una sorpresa: volando sulla scopa ha perso la mappa della sua calza dei dolci e i pezzi sono sparsi per casa! Dividetevi in due squadre, Scope e Calze, con grandi e piccoli insieme: chi ricompone per primo la mappa trova la calza.",
    bg: "bg-[#fdf3d0]!",
  },
  howItWorks: (
    <>
      <p className="mt-3">
        La Befana ha perso la mappa della sua calza dei dolci! Dividete la famiglia in due squadre
        miste, <b>grandi e piccoli insieme</b>: Scope e Calze. Ogni squadra segue il proprio
        percorso di 6 tappe, da giocare in casa per l'Epifania.
      </p>
      <ul className="mt-5 space-y-3">
        <li className="flex gap-3">
          <span aria-hidden className="text-xl">
            🧒
          </span>
          <span>
            <b>I bambini</b> fanno una prova di abilità a ogni tappa (salti, slalom, piccole sfide
            fisiche).
          </span>
        </li>
        <li className="flex gap-3">
          <span aria-hidden className="text-xl">
            🧩
          </span>
          <span>
            <b>Gli adulti</b> risolvono un indovinello: la risposta è il posto di casa dove si
            nasconde il pezzo. Quando i bambini hanno finito la prova, la dicono
            all'organizzatore e, se è giusta, tutti di corsa a cercarlo!
          </span>
        </li>
        <li className="flex gap-3">
          <span aria-hidden className="text-xl">
            🏆
          </span>
          <span>
            Vince la squadra che ricompone per prima la mappa e trova la calza. Per tutti gli altri,
            il diploma dei <b>Carboni dolci</b>.
          </span>
        </li>
      </ul>
    </>
  ),
  gallery: [
    { src: "/images/kit/befana-tappa.jpg", caption: "Una tappa (indovinelli nascosti)" },
    {
      src: "/images/kit/befana-retro-verticale.jpg",
      caption: "Il retro dei pezzi della mappa",
      full: "/images/kit/befana-retro.jpg",
    },
    { src: "/images/kit/befana-istruzioni.jpg", caption: "Le istruzioni per chi organizza" },
  ],
  extraInclude: "Istruzioni per l'organizzatore e nascondigli suggeriti per entrambe le squadre",
  crossPromo: { question: "Hai già festeggiato il Natale con noi?" },
  reassurance:
    "🔒 Pagamento sicuro con Stripe · 📩 PDF via email subito dopo il pagamento · 🖨️ Puoi stamparlo anche la mattina dell'Epifania",
  faqs: [
    {
      q: "Quante persone possono giocare?",
      a: "Si adatta a famiglie piccole e a tavolate numerose: basta dividersi in due squadre miste, Scope e Calze, con grandi e piccoli in ognuna.",
    },
    {
      q: "Che età devono avere i bambini?",
      a: "Le prove di abilità sono semplici (salti, slalom, piccole sfide) e gli indovinelli li risolvono gli adulti: possono giocare insieme bambini piccoli, ragazzi, genitori e nonni.",
    },
    {
      q: "Quanto tempo serve per prepararla?",
      a: "Circa 15 minuti: stampi, ritagli i pezzi della mappa e li nascondi seguendo l'elenco dei nascondigli suggeriti.",
    },
    {
      q: "Cosa serve oltre al PDF?",
      a: "Una stampante, un paio di forbici, una calza piena di dolci da far trovare alla squadra vincitrice e un piccolo premio di consolazione per l'altra, come un pezzetto di carbone dolce. Gli altri oggetti sono cose che hai già in casa.",
    },
    {
      q: "Serve una stampante a colori?",
      a: "No, va bene anche in bianco e nero. A colori è più bella.",
    },
    {
      q: "Quando ricevo il PDF?",
      a: "Subito: dopo il pagamento arriva via email il link per scaricarlo.",
    },
    {
      q: "E se ho un problema con il file?",
      a: "Scrivici a info@misteroinfesta.it: ti rispondiamo in giornata.",
    },
  ],
};

function CacciaAllaCalzaDellaBefana() {
  return <SeasonalLanding c={CONFIG} />;
}
