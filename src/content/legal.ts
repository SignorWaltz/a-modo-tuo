export const legalPages = {
  privacy: {
    title: "Privacy Policy",
    body: [
      "Questa è una pagina di esempio per il prototipo statico. Non costituisce un’informativa privacy completa.",
      "Quando il sito entrerà in produzione, il testo andrà sostituito con un’informativa redatta per il titolare del trattamento, i servizi usati e le finalità reali.",
    ],
  },
  cookie: {
    title: "Cookies Policy",
    body: [
      "Questa è una pagina di esempio. Il prototipo non usa cookie di profilazione né strumenti di analytics.",
      "Se in seguito verranno aggiunti servizi di misurazione o marketing, la policy cookie andrà aggiornata di conseguenza.",
    ],
  },
  terms: {
    title: "Termini e Condizioni",
    body: [
      "Pagina segnaposto per i termini di utilizzo del sito e, se previsti, delle condizioni di vendita.",
      "Il testo definitivo andrà definito insieme al titolare del negozio e, se necessario, a un consulente legale.",
    ],
  },
  // Contenuto temporaneo (Fase 0): in Fase 1 i testi della pagina
  // "Regolamento Fidelity Card" saranno gestiti e modificabili direttamente dal CMS (Sanity.io).
  fidelity: {
    metaTitle: "Regolamento Fidelity Card",
    title: "Regolamento della Fidelity Card",
    subtitle: "Guadagna punti facendo shopping!!",
    sections: [
      {
        items: [
          { text: "Ogni 30 € → 1 punto", highlight: true },
          {
            text: "Raggiunti 10 punti avrai uno sconto di 50 € da usufruire sul tuo prossimo acquisto.",
          },
          {
            text: "Lo sconto non è usufruibile durante il periodo saldi o comunque con altre promozioni in corso",
          },
          {
            text: "Durante il periodo saldi o promozioni, continui a guadagnare punti",
          },
          { text: "Ogni 60 € → 1 punto", highlight: true },
        ],
      },
      {
        items: [
          {
            text: "La tessera ha validità un anno dal momento dell’emissione.",
          },
          {
            text: "Sono esclusi dal guadagnare punti: profumi e accessori fatti a mano",
          },
        ],
      },
    ],
  },
};
