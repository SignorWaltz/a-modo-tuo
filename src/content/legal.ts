import { url } from "../lib/url";

export interface LegalLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface LegalListItem {
  label?: string;
  text: string;
  link?: LegalLink;
}

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: LegalListItem[];
  afterParagraphs?: string[];
}

export interface LegalDocument {
  metaTitle: string;
  title: string;
  lead: string;
  lastUpdated: string;
  sections: LegalSection[];
  contactBox?: {
    heading: string;
    name: string;
    address: string;
    vat: string;
    email: string;
    phone: string;
    phoneHref: string;
  };
}

const ownerContact = {
  heading: "Riferimenti del Titolare",
  name: "A Modo Tuo di Sabrina Ferrand",
  address: "Via XIII Martiri 107, 30027 San Donà di Piave (VE), Italia",
  vat: "04472690272",
  email: "amodotuo.store@gmail.com",
  phone: "+39 393 405 3279",
  phoneHref: "tel:+393934053279",
};

const privacy: LegalDocument = {
  metaTitle: "Privacy Policy",
  title: "Privacy Policy",
  lead: "Informativa sul trattamento dei dati personali ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR) e del D.Lgs. 196/2003 (Codice Privacy, come modificato dal D.Lgs. 101/2018), riferita al sito web vetrina di A Modo Tuo di Sabrina Ferrand.",
  lastUpdated: "Dicembre 2026",
  contactBox: ownerContact,
  sections: [
    {
      heading: "1. Titolare del trattamento",
      paragraphs: [
        "Il Titolare del trattamento dei dati personali raccolti o trattati tramite il presente sito web è A Modo Tuo di Sabrina Ferrand, con sede in Via XIII Martiri 107, 30027 San Donà di Piave (VE), Italia, Partita IVA 04472690272.",
        "Per qualsiasi richiesta relativa alla protezione dei dati personali o per esercitare i diritti previsti dal GDPR è possibile scrivere all’indirizzo amodotuo.store@gmail.com o contattare il numero +39 393 405 3279.",
      ],
    },
    {
      heading: "2. Natura del sito",
      paragraphs: [
        "Il presente sito web ha esclusivamente funzione di vetrina informativa statica. Non sono presenti funzionalità di e-commerce, carrello, pagamenti online, registrazione di account personali, moduli di contatto attivi né iscrizioni a newsletter.",
        "Eventuali richieste di informazioni sui capi, disponibilità, taglie, prenotazioni o spedizioni avvengono esclusivamente su iniziativa volontaria dell’utente tramite contatto diretto via WhatsApp, telefono o email.",
      ],
    },
    {
      heading: "3. Tipologie di dati trattati",
      items: [
        {
          label: "Dati tecnici di navigazione",
          text: "I sistemi informatici e l’infrastruttura di hosting preposti al funzionamento del sito possono registrare, nel corso del normale esercizio, dati tecnici la cui trasmissione è implicita nell’uso dei protocolli di comunicazione Internet (ad esempio indirizzo IP, data e ora della richiesta, tipo di browser, sistema operativo e pagina richiesta).",
        },
        {
          label: "Preferenze tecniche locali",
          text: "Il sito memorizza localmente nel browser dell’utente la scelta effettuata sul banner cookie tramite la chiave tecnica di localStorage «amodotuo-cookie-consent». Tale informazione rimane sul dispositivo dell’utente e non è associata ad attività di profilazione.",
        },
        {
          label: "Dati forniti volontariamente dall’utente",
          text: "Quando l’utente sceglie di contattare il negozio tramite email, telefono o WhatsApp, vengono trattati i dati volontariamente comunicati (ad esempio nome, numero di telefono, indirizzo email, contenuto del messaggio ed eventuali dettagli su taglie, capi o spedizioni richieste).",
        },
      ],
    },
    {
      heading: "4. Finalità del trattamento e basi giuridiche",
      paragraphs: [
        "I dati personali sono trattati esclusivamente per le finalità di seguito indicate e nel rispetto dell’art. 6 del GDPR:",
      ],
      items: [
        {
          label: "Erogazione tecnica e sicurezza del sito",
          text: "garantire la corretta visualizzazione delle pagine e prevenire malfunzionamenti o abusi tecnici. Base giuridica: legittimo interesse del Titolare (art. 6, par. 1, lett. f GDPR).",
        },
        {
          label: "Gestione delle richieste dell’utente",
          text: "rispondere a domande sui prodotti, verificare la disponibilità dei capi, gestire prenotazioni o concordare eventuali spedizioni richieste via email, telefono o WhatsApp. Base giuridica: esecuzione di misure precontrattuali o contrattuali adottate su richiesta dell’interessato (art. 6, par. 1, lett. b GDPR).",
        },
        {
          label: "Adempimento di obblighi normativi e fiscali",
          text: "ottemperare a obblighi previsti da leggi, regolamenti o richieste delle autorità competenti in caso di acquisto concluso con il negozio. Base giuridica: adempimento di un obbligo legale (art. 6, par. 1, lett. c GDPR).",
        },
        {
          label: "Memorizzazione delle preferenze cookie",
          text: "ricordare la scelta espressa dall’utente sul banner informativo alla navigazione successiva. Base giuridica: adempimento di obblighi normativi e legittimo interesse alla corretta gestione tecnica del sito (art. 6, par. 1, lett. c ed f GDPR).",
        },
      ],
    },
    {
      heading: "5. Servizi di terze parti e trasferimenti extra-UE",
      paragraphs: [
        "Il sito non installa cookie di profilazione, marketing o analytics di prima parte. Tuttavia, per la resa grafica e la localizzazione del negozio utilizza alcune risorse fornite da terze parti e include collegamenti esterni a piattaforme social e di messaggistica:",
      ],
      items: [
        {
          label: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com)",
          text: "servizio fornito da Google Ireland Limited / Google LLC per il caricamento dei caratteri tipografici del sito. Durante la connessione il browser può trasmettere dati tecnici quali l’indirizzo IP ai server di Google.",
          link: {
            label: "Privacy Policy Google",
            href: "https://policies.google.com/privacy",
            external: true,
          },
        },
        {
          label: "Google Maps (maps.google.com)",
          text: "mappa interattiva incorporata tramite iframe nella sezione Contatti per mostrare la sede del negozio. L’interazione con il riquadro della mappa può comportare la trasmissione di dati tecnici e l’utilizzo di cookie da parte di Google secondo le proprie policy.",
          link: {
            label: "Termini di servizio Google Maps",
            href: "https://www.google.com/intl/it_IT/help/terms_maps/",
            external: true,
          },
        },
        {
          label: "Instagram e Facebook (Meta Platforms)",
          text: "il sito contiene semplici link esterni verso i profili ufficiali di A Modo Tuo. Il trattamento dei dati su tali piattaforme inizia solo dopo il clic dell’utente ed è regolato dalle informative di Meta.",
          link: {
            label: "Informativa Privacy Meta",
            href: "https://privacycenter.instagram.com/policy",
            external: true,
          },
        },
        {
          label: "WhatsApp (wa.me)",
          text: "i pulsanti e i link WhatsApp rimandano volontariamente all’app o al servizio web di WhatsApp per avviare una conversazione diretta con il negozio. Le comunicazioni su WhatsApp sono soggette ai termini e all’informativa privacy di WhatsApp.",
          link: {
            label: "Informativa Privacy WhatsApp",
            href: "https://www.whatsapp.com/legal/privacy-policy-eea",
            external: true,
          },
        },
      ],
      afterParagraphs: [
        "Alcuni fornitori terzi (in particolare Google e Meta) potrebbero trattare dati anche al di fuori dello Spazio Economico Europeo. In tali casi il trasferimento avviene sulla base degli strumenti previsti dal GDPR (quali decisioni di adeguatezza, inclusi i meccanismi del Data Privacy Framework UE-USA ove applicabili, o Clausole Contrattuali Standard).",
      ],
    },
    {
      heading: "6. Modalità di trattamento e tempi di conservazione",
      paragraphs: [
        "Il trattamento avviene mediante strumenti informatici e telematici, adottando misure di sicurezza adeguate a prevenire accessi non autorizzati, perdita o uso illecito dei dati. Non viene effettuata alcuna profilazione né sono adottati processi decisionali automatizzati.",
      ],
      items: [
        {
          label: "Log tecnici di hosting",
          text: "conservati dal fornitore del servizio di hosting per il tempo strettamente necessario alla sicurezza, alla manutenzione tecnica e agli eventuali obblighi di legge.",
        },
        {
          label: "Preferenza nel localStorage",
          text: "la chiave «amodotuo-cookie-consent» resta memorizzata nel browser dell’utente fino alla cancellazione manuale dei dati del sito.",
        },
        {
          label: "Contatti via email, telefono o WhatsApp",
          text: "conservati per il tempo necessario a riscontrare la richiesta e gestire l’eventuale prenotazione o vendita; i dati rilevanti ai fini contabili e fiscali sono conservati per i termini previsti dalla normativa vigente (di regola 10 anni).",
        },
      ],
    },
    {
      heading: "7. Comunicazione e diffusione dei dati",
      paragraphs: [
        "I dati personali non sono oggetto di diffusione né venduti o ceduti a terzi per finalità commerciali. Potranno essere trattati esclusivamente da soggetti tecnici strettamente necessari all’erogazione del servizio (ad esempio fornitore di hosting o consulenti fiscali in caso di acquisto) o comunicati ad autorità pubbliche qualora imposto dalla legge.",
      ],
    },
    {
      heading: "8. Diritti dell’interessato e reclamo",
      paragraphs: [
        "In qualsiasi momento l’interessato può esercitare i diritti riconosciuti dagli articoli 15–22 del GDPR, e in particolare:",
      ],
      items: [
        {
          text: "diritto di accesso ai dati personali trattati e alle informazioni relative al trattamento (art. 15);",
        },
        {
          text: "diritto di rettifica dei dati inesatti o integrazione di quelli incompleti (art. 16);",
        },
        {
          text: "diritto alla cancellazione dei dati nei casi previsti dalla legge (art. 17);",
        },
        {
          text: "diritto di limitazione del trattamento (art. 18);",
        },
        {
          text: "diritto alla portabilità dei dati, ove applicabile (art. 20);",
        },
        {
          text: "diritto di opposizione al trattamento basato sul legittimo interesse (art. 21);",
        },
        {
          text: "diritto di proporre reclamo all’Autorità di controllo competente, in Italia il Garante per la protezione dei dati personali.",
          link: {
            label: "www.garanteprivacy.it",
            href: "https://www.garanteprivacy.it",
            external: true,
          },
        },
      ],
      afterParagraphs: [
        "Per esercitare tali diritti è sufficiente inviare una richiesta scritta all’indirizzo amodotuo.store@gmail.com o contattare i recapiti indicati nella sezione iniziale.",
      ],
    },
    {
      heading: "9. Ulteriori informazioni e aggiornamenti",
      paragraphs: [
        "Per i dettagli sulle tecnologie di archiviazione locale e sulle risorse di terze parti incorporate, consulta la pagina dedicata:",
      ],
      items: [
        {
          text: "Informazioni su localStorage, Google Maps e Google Fonts.",
          link: {
            label: "Cookies Policy (UE)",
            href: url("/cookie-policy-ue/"),
          },
        },
      ],
      afterParagraphs: [
        "La presente Privacy Policy può essere aggiornata periodicamente per riflettere evoluzioni normative o modifiche tecniche al sito (come l’eventuale introduzione futura di nuovi servizi). La versione aggiornata è sempre pubblicata su questa pagina.",
      ],
    },
  ],
};

const cookie: LegalDocument = {
  metaTitle: "Cookies Policy (UE)",
  title: "Cookies Policy",
  lead: "Informativa sull’utilizzo di cookie, archiviazione locale (localStorage) e servizi di terze parti sul sito vetrina statico di A Modo Tuo di Sabrina Ferrand, redatta in conformità al Regolamento (UE) 2016/679 (GDPR), alla Direttiva ePrivacy (2002/58/CE) e alle Linee Guida del Garante per la protezione dei dati personali.",
  lastUpdated: "Dicembre 2026",
  contactBox: ownerContact,
  sections: [
    {
      heading: "1. Cosa sono i cookie e le tecnologie simili",
      paragraphs: [
        "I cookie sono piccoli file di testo che un sito web invia al browser dell’utente e che vengono memorizzati sul dispositivo per essere ritrasmessi allo stesso sito alla visita successiva. Tecnologie analoghe, come il localStorage del browser, consentono di salvare localmente piccole informazioni tecniche utili al funzionamento dell’interfaccia senza creare tracciamenti server-side.",
      ],
    },
    {
      heading: "2. Tecnologie utilizzate direttamente da questo sito",
      paragraphs: [
        "Questo sito è una vetrina informativa statica e non utilizza cookie di profilazione, marketing o analytics di prima parte.",
        "L’unica risorsa di memorizzazione locale impostata direttamente dal sito è una chiave tecnica di localStorage:",
      ],
      items: [
        {
          label: "Chiave amodotuo-cookie-consent",
          text: "Archiviata esclusivamente nel localStorage del browser dell’utente per ricordare la scelta effettuata nel banner informativo sui cookie (es. chiusura o preferenze espresse). Non contiene dati personali identificativi, non viene utilizzata per tracciare la navigazione su altri siti e rimane sul dispositivo fino alla cancellazione dei dati di navigazione.",
        },
      ],
    },
    {
      heading: "3. Servizi di terze parti incorporati",
      paragraphs: [
        "Pur non utilizzando strumenti di profilazione o statistica propri, alcune pagine del sito incorporano o richiamano risorse esterne fornite da Google:",
      ],
      items: [
        {
          label: "Google Maps (iframe nella sezione Contatti)",
          text: "Per mostrare la mappa interattiva della sede di Via XIII Martiri 107, il sito integra un iframe di Google Maps (maps.google.com) con caricamento differito (loading=\"lazy\") e criterio di invio del referrer ridotto (referrerpolicy=\"no-referrer-when-downgrade\"). La visualizzazione o l’interazione con la mappa può comportare l’invio di dati tecnici (come l’indirizzo IP) e l’installazione di cookie gestiti direttamente da Google.",
          link: {
            label: "Privacy Policy Google",
            href: "https://policies.google.com/privacy",
            external: true,
          },
        },
        {
          label: "Google Fonts (fonts.googleapis.com / fonts.gstatic.com)",
          text: "I caratteri tipografici del sito (Bodoni Moda, Poppins e Roboto) vengono caricati tramite Google Fonts. Il caricamento richiede una connessione tecnica ai server di Google, che riceve l’indirizzo IP del dispositivo per poter fornire i file dei font.",
          link: {
            label: "Uso dei cookie da parte di Google",
            href: "https://policies.google.com/technologies/cookies",
            external: true,
          },
        },
      ],
    },
    {
      heading: "4. Link esterni verso social network e WhatsApp",
      paragraphs: [
        "Il sito include collegamenti diretti verso i profili social ufficiali (Instagram e Facebook) e verso WhatsApp (wa.me). Si tratta di semplici link esterni: nessun pulsante di condivisione automatica o pixel di tracciamento è integrato nelle pagine. Eventuali cookie o trattamenti su Instagram, Facebook o WhatsApp sono attivati esclusivamente dalle rispettive piattaforme dopo che l’utente ha cliccato il link.",
      ],
      items: [
        {
          label: "Instagram / Facebook (Meta)",
          text: "Informazioni sulle tecnologie di tracciamento di Meta.",
          link: {
            label: "Cookie Policy Meta",
            href: "https://privacycenter.instagram.com/policies/cookies/",
            external: true,
          },
        },
        {
          label: "WhatsApp",
          text: "Informativa legale e privacy per il servizio di messaggistica.",
          link: {
            label: "Privacy Policy WhatsApp",
            href: "https://www.whatsapp.com/legal/privacy-policy-eea",
            external: true,
          },
        },
      ],
    },
    {
      heading: "5. Come gestire o disabilitare cookie e localStorage dal browser",
      paragraphs: [
        "L’utente può gestire, bloccare o eliminare in qualsiasi momento i cookie e i dati archiviati localmente (inclusa la chiave «amodotuo-cookie-consent» del localStorage) attraverso le impostazioni del proprio browser. Di seguito i riferimenti ufficiali per i principali browser:",
      ],
      items: [
        {
          label: "Google Chrome",
          text: "Impostazioni → Privacy e sicurezza → Dati dei siti e cookie.",
          link: {
            label: "Guida Chrome",
            href: "https://support.google.com/chrome/answer/95647",
            external: true,
          },
        },
        {
          label: "Apple Safari",
          text: "Impostazioni / Preferenze → Privacy → Gestisci dati siti web.",
          link: {
            label: "Guida Safari",
            href: "https://support.apple.com/it-it/guide/safari/sfri11471/mac",
            external: true,
          },
        },
        {
          label: "Mozilla Firefox",
          text: "Impostazioni → Privacy e sicurezza → Cookie e dati dei siti web.",
          link: {
            label: "Guida Firefox",
            href: "https://support.mozilla.org/it/kb/protezione-antitracciamento-avanzata-firefox-desktop",
            external: true,
          },
        },
        {
          label: "Microsoft Edge",
          text: "Impostazioni → Cookie e autorizzazioni sito → Gestisci ed elimina cookie e dati del sito.",
          link: {
            label: "Guida Edge",
            href: "https://support.microsoft.com/it-it/microsoft-edge/eliminare-i-cookie-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09",
            external: true,
          },
        },
      ],
      afterParagraphs: [
        "La cancellazione dei dati del sito rimuove anche la preferenza salvata nel localStorage: alla visita successiva il banner informativo tornerà a essere mostrato. La disattivazione completa dei cookie di terze parti potrebbe influire sulla corretta visualizzazione della mappa Google Maps nella sezione Contatti.",
      ],
    },
    {
      heading: "6. Titolare del trattamento e rinvio alla Privacy Policy",
      paragraphs: [
        "Il Titolare del trattamento è A Modo Tuo di Sabrina Ferrand, Via XIII Martiri 107, 30027 San Donà di Piave (VE), Italia, P.IVA 04472690272. Per informazioni complete sulle basi giuridiche, i tempi di conservazione e l’esercizio dei diritti GDPR è possibile consultare la nostra informativa generale:",
      ],
      items: [
        {
          text: "Diritti degli interessati, finalità e riferimenti del Titolare.",
          link: {
            label: "Privacy Policy",
            href: url("/privacy-policy/"),
          },
        },
      ],
    },
    {
      heading: "7. Aggiornamenti",
      paragraphs: [
        "Qualora in futuro venissero introdotti strumenti di analisi statistica, marketing o funzionalità aggiuntive (ad esempio un sistema e-commerce), la presente Cookies Policy verrà tempestivamente aggiornata prima dell’attivazione dei relativi strumenti.",
      ],
    },
  ],
};

const terms: LegalDocument = {
  metaTitle: "Termini e Condizioni",
  title: "Termini e Condizioni",
  lead: "Condizioni generali di utilizzo del sito web vetrina di A Modo Tuo di Sabrina Ferrand. La navigazione sul sito comporta l’accettazione delle presenti condizioni.",
  lastUpdated: "Dicembre 2026",
  contactBox: ownerContact,
  sections: [
    {
      heading: "1. Oggetto e natura del sito",
      paragraphs: [
        "Il sito web è gestito da A Modo Tuo di Sabrina Ferrand, con sede in Via XIII Martiri 107, 30027 San Donà di Piave (VE), Italia, Partita IVA 04472690272.",
        "Il sito ha natura esclusivamente informativa e di vetrina digitale per presentare la boutique, le collezioni di abbigliamento donna, borse e accessori, gli orari di apertura e i recapiti del punto vendita fisico.",
      ],
    },
    {
      heading: "2. Assenza di vendita online",
      paragraphs: [
        "Il presente sito non è un e-commerce: non è disponibile un carrello, non sono gestiti checkout né pagamenti online direttamente sulle pagine del sito, e non è possibile concludere contratti di compravendita in modalità automatizzata tramite il web.",
      ],
    },
    {
      heading: "3. Informazioni su capi, disponibilità e prenotazioni",
      paragraphs: [
        "Le fotografie, le descrizioni e le informazioni sui capi pubblicate sul sito hanno scopo puramente illustrativo. La resa cromatica dei tessuti e degli accessori può variare leggermente in base alle impostazioni dello schermo utilizzato.",
        "Eventuali richieste di informazioni, prezzi, disponibilità di taglie o prenotazioni di capi possono essere effettuate contattando direttamente il negozio via WhatsApp (+39 393 405 3279), telefono o email (amodotuo.store@gmail.com). Tali richieste non sono vincolanti né costituiscono conferma d’ordine finché il negozio non verifica e conferma espressamente la disponibilità effettiva del capo e il prezzo finale in chat, telefonicamente o in punto vendita.",
      ],
    },
    {
      heading: "4. Spedizioni informative su richiesta",
      paragraphs: [
        "Le indicazioni presenti sul sito relative alle spedizioni in tutta Italia (inclusa l’eventuale soglia promozionale di spedizione gratuita sopra gli 89 €) hanno carattere informativo generale.",
        "Qualora l’utente desideri richiedere una spedizione a domicilio, modalità di invio, costi, tempistiche di consegna, metodi di pagamento e condizioni applicabili all’acquisto verranno comunicati e concordati direttamente con il negozio prima della conferma definitiva.",
      ],
    },
    {
      heading: "5. Fidelity Card",
      paragraphs: [
        "Le condizioni di partecipazione, accumulo punti e utilizzo degli sconti del programma fedeltà in negozio sono disciplinate nel regolamento dedicato:",
      ],
      items: [
        {
          text: "Consulta le regole di validità e raccolta punti.",
          link: {
            label: "Regolamento Fidelity Card",
            href: url("/regolamento-fidelity-card/"),
          },
        },
      ],
    },
    {
      heading: "6. Proprietà intellettuale",
      paragraphs: [
        "Tutti i contenuti presenti sul sito — inclusi testi, fotografie, elementi grafici, layout, logo e segni distintivi di «A Modo Tuo» — sono di proprietà di A Modo Tuo di Sabrina Ferrand o dei rispettivi aventi diritto e sono tutelati dalla normativa vigente in materia di diritto d’autore e proprietà industriale.",
        "È vietata qualsiasi riproduzione, distribuzione, modifica o utilizzo a fini commerciali dei contenuti del sito senza preventiva autorizzazione scritta del titolare.",
      ],
    },
    {
      heading: "7. Limitazione di responsabilità e link esterni",
      paragraphs: [
        "A Modo Tuo di Sabrina Ferrand si impegna a mantenere i contenuti del sito aggiornati e accurati, ma non garantisce l’assenza assoluta di errori tipografici, omissioni, variazioni improvvise di assortimento o temporanee interruzioni tecniche del servizio.",
        "Il sito contiene collegamenti verso servizi e siti esterni gestiti da terze parti (tra cui Instagram, Facebook, WhatsApp e Google Maps). Il gestore non ha alcun controllo su contenuti, disponibilità o politiche di tali piattaforme e non assume alcuna responsabilità per eventuali danni o disservizi derivanti dal loro utilizzo.",
      ],
    },
    {
      heading: "8. Modifiche ai presenti Termini",
      paragraphs: [
        "Il gestore si riserva la facoltà di modificare o aggiornare i presenti Termini e Condizioni in qualsiasi momento, anche in relazione a future evoluzioni del sito o della normativa applicabile. Le modifiche diventano efficaci dal momento della pubblicazione su questa pagina.",
      ],
    },
    {
      heading: "9. Legge applicabile e foro competente",
      paragraphs: [
        "I presenti Termini e Condizioni sono regolati dalla legge italiana.",
        "Per qualsiasi controversia relativa all’utilizzo del presente sito web sarà competente il giudice del luogo previsto dalla normativa italiana vigente, ferma restando, ove applicabile ai sensi del D.Lgs. 206/2005 (Codice del Consumo), la competenza inderogabile del foro del luogo di residenza o domicilio del consumatore.",
      ],
    },
  ],
};

export const legalPages = {
  privacy,
  cookie,
  terms,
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
