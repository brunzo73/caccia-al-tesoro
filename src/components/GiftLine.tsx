/**
 * Riga "in regalo" sotto l'elenco dei contenuti del kit.
 * Testo fisso di proposito: i nomi dei file regalo (src/data/gift-files.json)
 * restano solo lato server e non finiscono nel codice del browser.
 * Se si aggiunge un nuovo regalo (es. "unisci i puntini"), aggiornare qui.
 */
export function GiftLine() {
  return (
    <p className="mt-4 flex gap-2 rounded-xl border-2 border-dashed border-primary/60 bg-primary/5 p-3 font-bold">
      <span aria-hidden>🎁</span>
      <span>
        In regalo: un disegno da colorare a tema, in un PDF a parte da scaricare con il kit.
      </span>
    </p>
  );
}
