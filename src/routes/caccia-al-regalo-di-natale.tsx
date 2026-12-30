import { createFileRoute } from "@tanstack/react-router";
import { SeasonalLanding, type SeasonalConfig } from "@/components/SeasonalLanding";
import { brand, getOffer } from "@/data/packages";
import { faqLd, offerProductLd } from "@/lib/seo";

const TITLE = "Caccia al regalo di Natale per bambini e famiglie";
const DESCRIPTION =
  "Un gioco di Natale in famiglia: due squadre, Renne contro Elfi, grandi e piccoli insieme a caccia del regalo nascosto in casa. PDF da stampare, pronto in 15 minuti.";

export const Route = createFileRoute("/caccia-al-regalo-di-natale")({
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
      ...(getOffer("natale") ? [offerProductLd(getOffer("natale")!, "/caccia-al-regalo-di-natale", "/images/kit/natale-ventaglio.png")] : []),
      faqLd(CONFIG.faqs),
    ],
  }),
  component: CacciaAlRegaloDiNatale,
});

const CONFIG: SeasonalConfig = {
  offerId: "natale",
  titleStart: "Caccia al regalo",
  titleAccent: "di Natale",
  heroBg: "bg-[#f9de79]!",
  fan: {
    src: "/images/kit/natale-ventaglio.png",
    alt: "Copertina, mappa e diploma del kit Caccia al regalo di Natale",
  },
  festiveLine: "Grandi e piccoli insieme, nonni compresi! 🎁",
  heroLabel: "🖨️ La stampi anche la mattina di Natale",
  buyLine:
    "Caccia al tesoro da stampare: Renne contro Elfi, prove per i bambini, indovinelli per gli adulti, mappa da ricomporre e diploma per tutti.",
  realPhotos: [
    {
      src: "/images/kit/natale-dal-vero-stampa.webp",
      alt: "Il PDF della Caccia al regalo di Natale che esce dalla stampante: la mappa del tesoro della Squadra Renne",
      caption: "Stampi il PDF",
    },
    {
      src: "/images/kit/natale-dal-vero-ritaglia.webp",
      alt: "Mano con le forbici che ritaglia i pezzi della mappa del tesoro di Natale",
      caption: "Ritagli i pezzi della mappa",
    },
    {
      src: "/images/kit/natale-dal-vero-nascondi.webp",
      alt: "Un pezzo della mappa nascosto tra le palline rosse dell'albero di Natale",
      caption: "Li nascondi in casa",
    },
    {
      src: "/images/kit/natale-dal-vero-mappa.webp",
      alt: "I 6 pezzi della mappa del tesoro ricomposti sul tavolo, fino alla X del tesoro",
      caption: "I bambini ricompongono la mappa",
    },
    {
      src: "/images/kit/natale-dal-vero-diploma.webp",
      alt: "Il diploma della squadra vincitrice del regalo di Natale, compilato per la Squadra Renne, sotto l'albero",
      caption: "Il diploma della squadra vincitrice",
    },
  ],
  pills: ["🗺️ Mappa da ricomporre", "🦌 2 percorsi: Renne ed Elfi", "🏆 Diploma per tutti"],
  decorations: "natale",
  welcome: {
    title: "Benvenuti al Natale di MisteroInFesta! 🎄",
    text: "Il pranzo è finito, la tavola è ancora apparecchiata e i bambini non stanno più fermi… Proprio in quel momento l'Omino di Zenzero ha nascosto il regalo di Natale in casa! Dividetevi in due squadre, Renne ed Elfi, con grandi e piccoli insieme: chi ricompone per primo la mappa trova il regalo.",
    bg: "bg-[#fdeaec]!",
  },
  howItWorks: (
    <>
      <p className="mt-3">
        L'Omino di Zenzero ha nascosto il regalo di Natale! Dividete la famiglia in due squadre
        miste, <b>grandi e piccoli insieme</b>: Renne ed Elfi. Ogni squadra segue il proprio
        percorso di 6 tappe, da giocare in casa dopo il pranzo di Natale.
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
            Vince la squadra che ricompone per prima la mappa e trova il regalo. Per tutti gli
            altri, il diploma dei <b>Campioni di Natale</b>.
          </span>
        </li>
      </ul>
    </>
  ),
  gallery: [
    { src: "/images/kit/natale-tappa.jpg", caption: "Una tappa (indovinelli nascosti)" },
    {
      src: "/images/kit/natale-retro-verticale.jpg",
      caption: "Il retro dei pezzi della mappa",
      full: "/images/kit/natale-retro.jpg",
    },
    { src: "/images/kit/natale-istruzioni.jpg", caption: "Le istruzioni per chi organizza" },
  ],
  extraInclude: "Istruzioni per l'organizzatore e nascondigli suggeriti per entrambe le squadre",
  crossPromo: { question: "Festeggi anche l'Epifania?" },
  reassurance:
    "🔒 Pagamento sicuro con Stripe · 📩 PDF via email subito dopo il pagamento",
  faqs: [
    {
      q: "Quante persone possono giocare?",
      a: "Si adatta a famiglie piccole e a tavolate numerose: basta dividersi in due squadre miste, Renne ed Elfi, con grandi e piccoli in ognuna.",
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
      a: "Una stampante, un paio di forbici, un regalo da far trovare alla squadra vincitrice e un piccolo premio di consolazione per l'altra. Gli altri oggetti sono cose che hai già in casa.",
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

function CacciaAlRegaloDiNatale() {
  return <SeasonalLanding c={CONFIG} />;
}
