// Solutions-focused content for the home page (hero, about, solution catalogue,
// why us, bottom solutions band and footer). Same structure for 'en' and 'da'.
// Detailed item lists for AI, Business IT and IT Support come from translations.ts.

export type CategoryId = 'monitoring' | 'ecosystem' | 'ai' | 'business' | 'support';

type Area = { title: string; items: string[] };
type Category = {
  id: CategoryId;
  tag: string;
  title: string;
  summary: string;
  audience: string[];
  areas?: Area[]; // for products; others use translations.ts
  extraArea?: Area; // added to the areas from translations.ts
  link?: { to: string; label: string };
  cta: string;
  prefill: string;
};

const en = {
  hero: {
    badge: 'Digital infrastructure · Smart monitoring · AI',
    heading1: 'Smart solutions',
    heading2: 'for buildings, land and businesses',
    sub: 'We design, deliver and operate connected solutions: from sensor networks and village infrastructure to AI and business IT.',
    highlights: ['Designed, installed and operated by one team', 'Open standards like LoRaWAN', 'Start with a pilot, scale with evidence', 'Based in Copenhagen, working across Denmark'],
    ctaPrimary: 'Explore our solutions',
    ctaSecondary: 'Talk to us',
  },
  about: {
    badge: 'About us',
    heading: 'Technology that works where you need it',
    subtitle: 'MiraiTech Denmark is a Danish technology partner for property owners, farms, developers, municipalities and businesses.',
    body: 'We combine network engineering, IoT and AI to solve practical problems: catching water damage early, keeping stables and fields under control, connecting new communities and making organisations more efficient.',
    body2: 'Every solution is scoped with you, proven in a pilot and then rolled out and supported by our own engineers.',
    pillars: [
      { title: 'Design', text: 'Site surveys, architecture and a clear scope and price.' },
      { title: 'Deliver', text: 'Installation, configuration and testing on site.' },
      { title: 'Operate', text: 'Monitoring, maintenance and support afterwards.' },
    ],
    certifiedBadge: 'Experienced engineers',
    certifiedText: 'Our team brings many years of enterprise network, data-centre and IT experience, with recognised certifications kept up to date.',
  },
  catalogue: {
    eyebrow: 'Solutions',
    heading: 'Our products and solutions',
    sub: 'Five solution areas, from flagship products to supporting services. Pick an area to see what it includes.',
    audienceLabel: 'For',
    includesLabel: 'Includes',
    flagship: 'Flagship',
    categories: [
      {
        id: 'monitoring',
        tag: 'Flagship product · LoRaWAN',
        title: 'Smart Monitoring',
        summary: 'Wireless sensors that warn early about water leaks, fire risk, stable climate and farm water, with alerts that reach the right people.',
        audience: ['Property owners', 'Housing associations', 'Farms & stables', 'Businesses'],
        areas: [
          { title: 'WaterGuard', items: ['Water leaks', 'Frost risk', 'Water levels & flow', 'Optional automatic shut-off'] },
          { title: 'StableGuard', items: ['Temperature & humidity', 'Air quality', 'Water troughs & feed', 'Doors & power'] },
          { title: 'FireGuard', items: ['Heat & smoke indicators', 'Buildings & hotels', 'Forest-edge detection', 'Alarm escalation'] },
          { title: 'AgriGuard', items: ['Soil moisture', 'Irrigation & tanks', 'Frost & greenhouse climate', 'Equipment status'] },
        ],
        link: { to: '/smart-monitoring', label: 'See Smart Monitoring' },
        cta: 'Discuss a pilot',
        prefill: 'Hi MiraiTech,\n\nI am interested in Smart Monitoring (WaterGuard / StableGuard / FireGuard / AgriGuard).\n\nType of site:\nWhat we want to monitor:\nNumber of buildings or areas:\n\nBest regards,',
      },
      {
        id: 'ecosystem',
        tag: 'New · Villages & developments',
        title: 'Future-Proof Digital Ecosystem',
        summary: 'A container service hub, fibre or wireless home connections, LoRaWAN and one resident platform for new villages, housing developments and rural communities.',
        audience: ['Developers', 'Housing associations', 'Eco-villages', 'Municipalities'],
        areas: [
          { title: 'Container service hub', items: ['Built off-site, placed on site', '5G/LTE, Starlink & fibre uplinks', 'Backup power', 'Expandable & relocatable'] },
          { title: 'Connectivity', items: ['Optional fibre to every home', 'P2MP / P2P wireless', 'LoRaWAN sensor network', 'Outdoor Wi-Fi'] },
          { title: 'Services & operations', items: ['Resident app & web', 'Operator map (GIS)', 'Bookings & notices', 'IT support & rentals'] },
        ],
        link: { to: '/digital-ecosystem/', label: 'See the Digital Ecosystem' },
        cta: 'Discuss your project',
        prefill: 'Hi MiraiTech,\n\nWe are interested in the Future-Proof Digital Ecosystem.\n\nType of site (new village / housing development / rural community):\nNumber of homes:\nExpected timeline:\n\nBest regards,',
      },
      {
        id: 'ai',
        tag: 'AI solutions',
        title: 'AI Solutions',
        summary: 'Practical AI for organisations: agents that take action, private on-premise models, AI for developers and lower AI costs.',
        audience: ['Businesses', 'Development teams', 'Public organisations'],
        cta: 'Discuss an AI project',
        prefill: 'Hi MiraiTech,\n\nWe would like to discuss an AI solution.\n\nOrganisation:\nWhat we want to improve:\nTools and data we use today:\n\nBest regards,',
      },
      {
        id: 'business',
        tag: 'Business IT',
        title: 'Business IT & Infrastructure',
        summary: 'Networks, automation, data-centre remote hands and technical training for organisations that depend on reliable IT.',
        audience: ['Businesses', 'Data centres', 'IT teams'],
        cta: 'Discuss your needs',
        prefill: 'Hi MiraiTech,\n\nWe would like help with business IT / infrastructure.\n\nOrganisation:\nWhat we need (network, automation, data centre, training):\nTimeline:\n\nBest regards,',
      },
      {
        id: 'support',
        tag: 'Support services',
        title: 'IT Support & Device Services',
        summary: 'Technical support and repairs as a supporting service: devices, phones, connectivity, security and data recovery.',
        audience: ['Customers of our solutions', 'Residents in our communities', 'Individuals'],
        extraArea: { title: 'Phone, tablet & laptop repair', items: ['Screen & battery replacement', 'Diagnostics & repair', 'Data rescue from damaged devices', 'Setup of new devices'] },
        cta: 'Ask about support',
        prefill: 'Hi MiraiTech,\n\nI need IT support / a repair.\n\nDevice or problem:\nWhen it started:\n\nBest regards,',
      },
    ] as Category[],
  },
  whyUs: {
    badge: 'Why MiraiTech',
    heading: 'Why work with us?',
    subtitle: 'One partner from the first idea to day-to-day operation.',
    reasons: [
      { title: 'End-to-end delivery', desc: 'Design, installation and operation by one team, so nothing falls between suppliers.' },
      { title: 'Open standards', desc: 'LoRaWAN, open-access fibre and open interfaces: no lock-in, easy to extend.' },
      { title: 'Pilot first', desc: 'Start small, measure the value, then scale what works.' },
      { title: 'Security & privacy by design', desc: 'Separated networks, secure updates and GDPR responsibilities agreed up front.' },
      { title: 'Experienced engineers', desc: 'Years of enterprise network, data-centre and IT experience.' },
      { title: 'Long-term support', desc: 'Monitoring, maintenance and clear service agreements after go-live.' },
    ],
  },
  teamSubtitle: 'The engineers who design, install and support our solutions.',
  band: {
    eyebrow: 'Find the right solution',
    heading: 'Where can we help?',
    note: 'Not sure which fits? Tell us about your site or organisation and we will suggest a starting point.',
  },
  footer: {
    tagline: 'Smart solutions for buildings, land and businesses.',
    solutionsTitle: 'Solutions',
    areas: 'Copenhagen · Across Denmark',
  },
  contactAreas: ['Copenhagen region', 'Across Denmark'],
  titles: { home: 'MiraiTech Denmark – Smart solutions for buildings, land and businesses' },
};

const da: typeof en = {
  hero: {
    badge: 'Digital infrastruktur · Smart overvågning · AI',
    heading1: 'Smarte løsninger',
    heading2: 'til bygninger, jord og virksomheder',
    sub: 'Vi designer, leverer og driver forbundne løsninger: fra sensornetværk og infrastruktur til landsbyer til AI og IT til virksomheder.',
    highlights: ['Designet, installeret og drevet af ét hold', 'Åbne standarder som LoRaWAN', 'Start med en pilot, udvid på dokumentation', 'Base i København, opgaver i hele Danmark'],
    ctaPrimary: 'Se vores løsninger',
    ctaSecondary: 'Tal med os',
  },
  about: {
    badge: 'Om os',
    heading: 'Teknologi, der virker, hvor I har brug for den',
    subtitle: 'MiraiTech Denmark er en dansk teknologipartner for ejendomsejere, landbrug, bygherrer, kommuner og virksomheder.',
    body: 'Vi kombinerer netværk, IoT og AI til at løse praktiske problemer: opdage vandskader tidligt, holde styr på stalde og marker, forbinde nye fællesskaber og gøre organisationer mere effektive.',
    body2: 'Hver løsning afgrænses sammen med jer, afprøves i en pilot og rulles derefter ud og supporteres af vores egne teknikere.',
    pillars: [
      { title: 'Design', text: 'Besigtigelse, arkitektur og et klart omfang og en klar pris.' },
      { title: 'Levering', text: 'Installation, konfiguration og test på stedet.' },
      { title: 'Drift', text: 'Overvågning, vedligehold og support bagefter.' },
    ],
    certifiedBadge: 'Erfarne teknikere',
    certifiedText: 'Vores hold har mange års erfaring med netværk, datacentre og IT i større virksomheder – med anerkendte certificeringer, der holdes opdateret.',
  },
  catalogue: {
    eyebrow: 'Løsninger',
    heading: 'Vores produkter og løsninger',
    sub: 'Fem løsningsområder – fra flagskibsprodukter til understøttende services. Vælg et område for at se, hvad det omfatter.',
    audienceLabel: 'Til',
    includesLabel: 'Omfatter',
    flagship: 'Flagskib',
    categories: [
      {
        id: 'monitoring',
        tag: 'Flagskibsprodukt · LoRaWAN',
        title: 'Smart overvågning',
        summary: 'Trådløse sensorer, der advarer tidligt om vandskader, brandrisiko, staldklima og vand i landbruget – med alarmer, der når de rette personer.',
        audience: ['Ejendomsejere', 'Boligforeninger', 'Landbrug og stalde', 'Virksomheder'],
        areas: [
          { title: 'WaterGuard', items: ['Vandlækager', 'Frostrisiko', 'Vandstand og -flow', 'Valgfri automatisk lukning'] },
          { title: 'StableGuard', items: ['Temperatur og fugt', 'Luftkvalitet', 'Vandkar og foder', 'Døre og strøm'] },
          { title: 'FireGuard', items: ['Varme- og røgindikatorer', 'Bygninger og hoteller', 'Detektion ved skovkanten', 'Eskalering af alarmer'] },
          { title: 'AgriGuard', items: ['Jordfugtighed', 'Vanding og tanke', 'Frost og drivhusklima', 'Status på udstyr'] },
        ],
        link: { to: '/smart-monitoring', label: 'Se smart overvågning' },
        cta: 'Drøft en pilot',
        prefill: 'Hej MiraiTech,\n\nJeg er interesseret i smart overvågning (WaterGuard / StableGuard / FireGuard / AgriGuard).\n\nType sted:\nHvad vi vil overvåge:\nAntal bygninger eller områder:\n\nVenlig hilsen,',
      },
      {
        id: 'ecosystem',
        tag: 'Nyhed · Landsbyer og byggerier',
        title: 'Fremtidssikret digitalt økosystem',
        summary: 'En servicehub i en container, fiber eller trådløs forbindelse til boligerne, LoRaWAN og én beboerplatform til nye landsbyer, boligbyggerier og landdistrikter.',
        audience: ['Bygherrer', 'Boligforeninger', 'Økolandsbyer', 'Kommuner'],
        areas: [
          { title: 'Servicehub i container', items: ['Bygget på forhånd, placeret på stedet', '5G/LTE-, Starlink- og fiberforbindelser', 'Nødstrøm', 'Kan udvides og flyttes'] },
          { title: 'Forbindelse', items: ['Valgfri fiber til hver bolig', 'Trådløs P2MP / P2P', 'LoRaWAN-sensornetværk', 'Udendørs Wi-Fi'] },
          { title: 'Services og drift', items: ['Beboer-app og web', 'Driftskort (GIS)', 'Booking og opslag', 'IT-hjælp og udlejning'] },
        ],
        link: { to: '/digital-ecosystem/', label: 'Se det digitale økosystem' },
        cta: 'Drøft jeres projekt',
        prefill: 'Hej MiraiTech,\n\nVi er interesserede i det fremtidssikrede digitale økosystem.\n\nType sted (ny landsby / boligbyggeri / landdistrikt):\nAntal boliger:\nForventet tidsplan:\n\nVenlig hilsen,',
      },
      {
        id: 'ai',
        tag: 'AI-løsninger',
        title: 'AI-løsninger',
        summary: 'Praktisk AI til organisationer: agenter, der handler, private lokale modeller, AI til udviklere og lavere AI-omkostninger.',
        audience: ['Virksomheder', 'Udviklingsteams', 'Offentlige organisationer'],
        cta: 'Drøft et AI-projekt',
        prefill: 'Hej MiraiTech,\n\nVi vil gerne drøfte en AI-løsning.\n\nOrganisation:\nHvad vi vil forbedre:\nVærktøjer og data vi bruger i dag:\n\nVenlig hilsen,',
      },
      {
        id: 'business',
        tag: 'IT til virksomheder',
        title: 'IT og infrastruktur til virksomheder',
        summary: 'Netværk, automatisering, remote hands i datacentre og teknisk undervisning til organisationer, der er afhængige af stabil IT.',
        audience: ['Virksomheder', 'Datacentre', 'IT-afdelinger'],
        cta: 'Drøft jeres behov',
        prefill: 'Hej MiraiTech,\n\nVi vil gerne have hjælp til IT / infrastruktur.\n\nOrganisation:\nHvad vi har brug for (netværk, automatisering, datacenter, undervisning):\nTidsplan:\n\nVenlig hilsen,',
      },
      {
        id: 'support',
        tag: 'Supportydelser',
        title: 'IT-support og enhedsservice',
        summary: 'Teknisk support og reparationer som en understøttende ydelse: enheder, telefoner, forbindelse, sikkerhed og gendannelse af data.',
        audience: ['Kunder på vores løsninger', 'Beboere i vores fællesskaber', 'Privatpersoner'],
        extraArea: { title: 'Reparation af telefon, tablet og bærbar', items: ['Udskiftning af skærm og batteri', 'Fejlfinding og reparation', 'Redning af data fra beskadigede enheder', 'Opsætning af nye enheder'] },
        cta: 'Spørg om support',
        prefill: 'Hej MiraiTech,\n\nJeg har brug for IT-support / en reparation.\n\nEnhed eller problem:\nHvornår det startede:\n\nVenlig hilsen,',
      },
    ] as Category[],
  },
  whyUs: {
    badge: 'Hvorfor MiraiTech',
    heading: 'Hvorfor arbejde med os?',
    subtitle: 'Én partner fra den første idé til den daglige drift.',
    reasons: [
      { title: 'Levering fra start til slut', desc: 'Design, installation og drift af ét hold, så intet falder mellem flere leverandører.' },
      { title: 'Åbne standarder', desc: 'LoRaWAN, åben fiber og åbne grænseflader: ingen binding, nemt at udvide.' },
      { title: 'Pilot først', desc: 'Start småt, mål værdien, og udvid det, der virker.' },
      { title: 'Sikkerhed og privatliv fra start', desc: 'Adskilte netværk, sikre opdateringer og GDPR-ansvar aftalt på forhånd.' },
      { title: 'Erfarne teknikere', desc: 'Mange års erfaring med netværk, datacentre og IT i større virksomheder.' },
      { title: 'Support på lang sigt', desc: 'Overvågning, vedligehold og klare serviceaftaler efter idriftsættelse.' },
    ],
  },
  teamSubtitle: 'Teknikerne, der designer, installerer og supporterer vores løsninger.',
  band: {
    eyebrow: 'Find den rette løsning',
    heading: 'Hvor kan vi hjælpe?',
    note: 'I tvivl om, hvad der passer? Fortæl os om jeres sted eller organisation, så foreslår vi et sted at starte.',
  },
  footer: {
    tagline: 'Smarte løsninger til bygninger, jord og virksomheder.',
    solutionsTitle: 'Løsninger',
    areas: 'København · Hele Danmark',
  },
  contactAreas: ['Københavnsområdet', 'Hele Danmark'],
  titles: { home: 'MiraiTech Denmark – Smarte løsninger til bygninger, jord og virksomheder' },
};

export const solutions = { en, da };
