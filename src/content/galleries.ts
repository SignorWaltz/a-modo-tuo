import { url } from "../lib/url";

export type GalleryItem = {
  src: string;
  full: string;
  alt: string;
};

const photos = url("/images/client/photos").replace(/\/$/, "");

const toNewGallery = (folder: string, count: number, alt: string): GalleryItem[] =>
  Array.from({ length: count }, (_, i) => {
    const src = url(`/images/client/new/${folder}/photo-${i + 1}.jpg`);
    return {
      src,
      full: src,
      alt: `${alt} ${i + 1}`,
    };
  });

export const abbigliamentoGallery = toNewGallery(
  "abbigliamento",
  8,
  "Abbigliamento A Modo Tuo",
);

export const borseGallery = toNewGallery(
  "borse",
  6,
  "Borsa artigianale A Modo Tuo",
);

export const accessoriGallery: GalleryItem[] = Array.from({ length: 12 }, (_, i) => {
  const src = url(`/images/client/new/accessori/slide-${i + 1}.jpg`);
  return {
    src,
    full: src,
    alt: `Accessori A Modo Tuo ${i + 1}`,
  };
});

export const abbigliamentoPage = {
  title: "Abbigliamento",
  description:
    "Controllo ogni capo uno a uno, scegliendo soprattutto aziende italiane e prodotti Made in Italy, affiancati da realtà internazionali selezionate con cura.",
  intro: {
    textHtml: [
      "<p>Controllo ogni capo uno a uno, e scelgo soprattutto aziende italiane e prodotti <strong>Made in Italy</strong>, dove qualità e giusto prezzo vanno di pari passo.</p>",
      "<p>Non ho però chiuso le porte a realtà internazionali: <strong>in questi anni ho accolto brand esteri consolidati e giovani aziende nate da poco</strong>, sempre con la stessa cura e attenzione.</p>",
    ].join(""),
  },
};

export const borsePage = {
  title: "Borse",
  heroTitle: "le'b bags",
  description:
    "Borse artigianali in pelle fatte a mano in provincia di Treviso dal marchio le’b: cartella 18, shopper, zaino classic e sacca zaino.",
  intro: {
    textHtml: [
      "<p>Tra i marchi che ho scelto, uno mi sta particolarmente a cuore: <strong><em>le’b</em></strong>, <strong>piccola realtà artigiana in provincia di Treviso che crea borse in pelle interamente a mano</strong> (martellata, liscia, lavorata o scamosciata).<br />I pellami sono di prima qualità, perciò ogni borsa è diversa dall’altra.<br />Le linee sono semplici e pulite, non stancano mai.</p>",
      "<p>Si va dalle tonalità classiche come il nero, il moro, il cammello o il blu, fino a ciò che stagionalmente piace; quest’anno il bordeaux.</p>",
      "<p>Il loro cavallo di battaglia è la cartella 18.<br />Ci sono poi borse con pattina rettangolare, chiusura a cerniera o tracolla regolabile, modelli con frange (tornate protagoniste quest’anno!) o shopper.</p>",
      "<p>C’è poi lo zaino classic, che segue la linea pulita della cartella 18.<br />Infine la sacca zaino è praticissima per chi, come me, vuole portarsi dietro casa (non ricordo più come facevo a vivere senza!).</p>",
    ].join(""),
  },
};

export const accessoriPage = {
  title: "Accessori",
  description:
    "Accessori da A Modo Tuo a San Donà di Piave: scarpe, sciarpe, pashmine, calzini, berretti, guanti e prodotti per la cura dei capi.",
  heroImage: url("/images/client/new/accessori/bg.jpg"),
  intro: {
    textHtml:
      "<p>Da <em>A Modo Tuo</em> trovi abbigliamento e borse, ma anche scarpe, sciarpe, pashmine e calzini, oltre a berretti, guanti o prodotti per la cura dei capi.</p>",
  },
};

export const contactsPage = {
  title: "Contatti",
  description: "Vieni a trovarci in negozio: Via XIII Martiri 107, San Donà di Piave (VE).",
};

export const fidelityPage = {
  label: "A modo tuo",
  title: "Fidelity Card",
  intro:
    "Richiedi la tua Fidelity Card e resta aggiornata su novità e vantaggi riservati.",
  formTitle: "Richiedi la tua Fidelity Card",
  image: `${photos}/01112023-DSC03671.jpg`,
};
