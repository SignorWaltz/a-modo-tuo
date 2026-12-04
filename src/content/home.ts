import { url } from "../lib/url";
import { site } from "./site";

const photos = url("/images/client/photos").replace(/\/$/, "");

export const home = {
  hero: {
    titleLine1: "A modo tuo",
    descriptionHtml:
      "<p><em>In 5 anni ho seguito tante donne che volevano rinnovare il proprio armadio, ma non sapevano bene da dove iniziare.</em><br /><strong><em>Oggi, appena entrano in negozio, capisco subito di cos’hanno bisogno.</em></strong></p>",
    ctaLabel: "Scopri tutte le collezioni",
    ctaHref: site.social.instagram,
    background: url("/images/client/new/hero/bg.jpg"),
    slides: [
      url("/images/client/new/hero/slide-1.jpg"),
      url("/images/client/new/hero/slide-2.jpg"),
      url("/images/client/new/hero/slide-3.jpg"),
    ],
  },
  donna: {
    title: "A CHI È RIVOLTO",
    textHtml: [
      "<p>Se desideri un capo di qualità che <strong>rifletta la tua personalità</strong>, ma non sai bene cosa cerchi;</p>",
      "<p>se <strong>quest’inverno vuoi vestirti comoda e calda</strong>, senza rinunciare al tuo stile;</p>",
      "<p>se hai iniziato un percorso in palestra o dalla nutrizionista, oppure hai raggiunto un’età in cui <strong>il tuo corpo sta cambiando e ti senti disorientata</strong>, perché non riesci più a valorizzarlo come prima</p>",
      "<p><strong><em>A Modo Tuo</em> è per te</strong> ❤️</p>",
    ].join(""),
    ctaLabel: "Prenota qui i tuoi capi",
    ctaHref:
      "https://wa.me/393934053279?text=" +
      encodeURIComponent("Ciao Sabrina, ho visto un capo che mi piace e vorrei prenotarlo!"),
    images: [
      url("/images/client/new/chi-e-rivolto/slide-1.jpg"),
      url("/images/client/new/chi-e-rivolto/slide-2.jpg"),
      url("/images/client/new/chi-e-rivolto/slide-3.jpg"),
      url("/images/client/new/chi-e-rivolto/slide-4.jpg"),
    ],
  },
  outfit: {
    title: "CHI SONO",
    textHtml: [
      "<p>Sono Sabrina e nel 2021, a San Donà di Piave, ho aperto <em>A Modo Tuo</em>.<br />Il negozio è nato da un’idea coltivata a lungo e con una buona dose di coraggio.<br />È il mio spazio di pace; qui svuoto la mente, e vorrei che fosse lo stesso per le mie clienti.</p>",
      "<p>Ho sempre lavorato nel mondo fashion, cominciando con l’intimo e le mercerie.<br /><em>L’intimo è tra i più difficili da vendere</em>, mi ripetevano. Io ho avuto la fortuna di avere una grande maestra, Barbara, che mi ha seguita e fatta appassionare ancora di più del mestiere.</p>",
      "<p>Vendere è importante, certo, ma la tua soddisfazione viene prima ed io, con te, sarò sempre sincera.<br />Da qui non uscirai mai con un capo che non ti valorizza.<br /><strong>Dal mio negozio uscirai sempre e soltanto in un modo: <em>A Modo Tuo</em>.</strong></p>",
    ].join(""),
    images: [
      url("/images/client/new/chi-sono/slide-1.jpg"),
      url("/images/client/new/chi-sono/slide-2.jpg"),
      url("/images/client/new/chi-sono/slide-3.jpg"),
      url("/images/client/new/chi-sono/slide-4.jpg"),
    ],
  },
  reviews: {
    title: "COSA DICONO DI NOI",
  },
  fabric: `${photos}/fondo-strutturato-del-tessuto-grigio-normale.jpg`,
};
