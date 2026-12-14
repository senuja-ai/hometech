// Content for the "Future-Proof Digital Ecosystem" product page.
// Based on MiraiTech Denmark's Future-Proof Digital Ecosystem proposal (general version,
// not tied to any one customer). Same structure for 'en' and 'da'.

type Module = { id: string; cat: 'connect' | 'living' | 'protect'; name: string; stage: string; desc: string; link?: string };

const en = {
  badge: 'New · For villages & housing developments',
  title: 'Future-Proof Digital Ecosystem',
  lead: 'For new villages, housing developments and rural communities: connected homes, protected buildings and smarter services, built in from day one and repeatable at every site.',
  ctaPrimary: 'Discuss your project',
  ctaSecondary: 'See the modules',
  conceptNote: 'A concept we design, price and agree with you per site. Not a coverage, performance or engineering guarantee.',

  audience: [
    { title: 'For residents', text: 'Convenience. Visibility. Choice.' },
    { title: 'For the village operator', text: 'Service income. Better operations.' },
    { title: 'For the developer', text: 'A phased, testable platform.' },
  ],

  ideaEyebrow: 'The idea',
  ideaHeading: 'Build the digital utility. Grow the services around it.',
  ideaText: 'Connect the village once. Add useful services when residents, operators and the business are ready.',
  idea: [
    { title: 'Better everyday living', text: 'Reliable connectivity, home and resource information, simple bookings, helpful alerts and local IT support in one place.' },
    { title: 'Visible village operations', text: 'A map-based view of internet, water, energy, lighting and safety assets. Spot a fault, assign a task and keep residents informed.' },
    { title: 'A repeatable business', text: 'Infrastructure access, optional service subscriptions and operational support. Prove demand and costs before expanding to other communities.' },
  ],

  whyHeading: 'New villages deserve a digital backbone.',
  whyText: 'For developers, housing associations, eco-villages, landowners and municipalities. Plan it in early: retrofitting later costs more and disrupts residents.',
  why: [
    { title: 'WaterGuard in every home', text: 'Our flagship: LoRaWAN leak and moisture sensing in every unit. Hidden water damage is costly in any building and critical in timber homes. Catch it in hours, not months.' },
    { title: 'Made for off-grid utilities', text: 'The container hub connects energy, water and network assets in one operator view, alongside the site\u2019s chosen power concept.' },
    { title: 'One design, every site', text: 'A standard village package (container hub, sensors, portal and fibre or wireless home connections) deployed the same way at each site, so cost and quality improve every time.' },
  ],

  netEyebrow: 'Choose your connectivity',
  netHeading: 'The network for people. The network for things.',
  netText: 'Fibre or P2MP / P2P wireless carries high-capacity services to homes. LoRaWAN connects low-data sensors across homes, land and infrastructure.',
  net: [
    {
      tag: 'Option · Fibre to every home',
      title: 'A dedicated path to every home.',
      text: 'Open-access, point-to-point fibre from each home to a central optical distribution frame (ODF) in the container hub. Best planned while the ground is open. Alternatively, homes connect by point-to-multipoint (P2MP) or point-to-point (P2P) wireless from the hub, with fibre added later if wanted.',
      resident: 'A lasting physical connection and potential provider choice where internet providers participate.',
      company: 'Ownership of passive last-mile infrastructure, with a proposed monthly access fee per connected service.',
    },
    {
      tag: 'Core · LoRaWAN',
      title: 'Small signals. Village-wide insight.',
      text: 'A shared LoRaWAN sensor network for low-data measurements: moisture, temperature, water levels, leaks, soil conditions and asset status.',
      resident: 'Useful monitoring without a separate mobile subscription for every compatible sensor.',
      company: 'Shared sensor connectivity, installation, device rental and optional monitoring subscriptions.',
    },
  ],
  residentLabel: 'For residents',
  companyLabel: 'For the operator',

  hubEyebrow: 'How it fits together',
  hubHeading: 'A service hub in a container',
  hubText: 'The hub is built and tested off-site in a standard shipping container, then delivered and placed on a simple foundation. No new building or long construction phase: the village can be online sooner.',
  uplinksTitle: 'Uplinks: 5G/LTE, Starlink & fibre',
  uplinksText: 'The hub combines public 5G/LTE, Starlink and provider fibre (where available) as internet uplinks. Shared Starlink and 5G/LTE can provide internet before provider fibre arrives, and backup afterwards.',
  inside: 'Inside the container: 5G/LTE, Starlink & fibre uplinks · network core · P2MP/P2P radios · LoRaWAN gateway · optional ODF · backup power',
  hubPoints: [
    { title: 'Secure, expandable, relocatable', text: 'A lockable, climate-controlled enclosure for network, sensor and power equipment. Add a second container as the village grows, or move the hub if plans change.' },
    { title: 'Multi-WAN, planned realistically', text: 'Starlink and 5G/LTE can share the load through multi-WAN routing. Availability, capacity, latency and service terms are tested per site.' },
    { title: 'Local faults stay visible', text: 'Local event processing, queued messages, health checks and backup power, so an internet outage does not hide problems in the village.' },
  ],
  layers: [
    { title: 'Resident app / web + operator map', text: 'Information · Bookings · Support · Alerts · Asset status' },
    { title: 'Shared service platform', text: 'APIs · Identity & permissions · Events · Asset register · Billing · Edge processing' },
    { title: 'Common connectivity layer', text: 'LoRaWAN · Fibre or P2MP / P2P wireless to homes · Outdoor Wi-Fi · Optional private LTE/5G' },
    { title: 'Container service hub', text: 'Delivered on site · 5G/LTE, Starlink & fibre uplinks' },
  ],

  modEyebrow: 'The modular service portfolio',
  modHeading: 'Start with what matters. Add the rest when it pays.',
  modText: 'Twelve independently scoped modules. Each has its own scope, budget and acceptance gate; shared standards make later integration easier.',
  cats: { all: 'All modules', connect: 'Connectivity', living: 'Resident services', protect: 'Monitoring & resilience' },
  readMore: 'Read more',
  modules: [
    { id: 'fibre', cat: 'connect', name: 'Open-access fibre to every home', stage: 'Optional module', desc: 'A dedicated optical path from each home to the central ODF. Passive infrastructure is kept separate from retail internet service.' },
    { id: 'lora', cat: 'connect', name: 'LoRaWAN sensor network', stage: 'Core foundation', desc: 'A shared low-data wireless layer for measurements across homes, utility assets, agriculture and the village perimeter.' },
    { id: 'upstream', cat: 'connect', name: 'Hub uplinks: 5G/LTE, Starlink & fibre', stage: 'Early launch / upgrade later', desc: 'Start on 5G/LTE and Starlink before provider fibre arrives, then keep them as backup.' },
    { id: 'wireless', cat: 'connect', name: 'P2MP / P2P wireless & public Wi-Fi', stage: 'Alternative to fibre', desc: 'Point-to-multipoint wireless connects homes where fibre is not chosen; point-to-point links reach farms or remote buildings. Outdoor Wi-Fi covers shared areas.' },
    { id: 'mobile', cat: 'connect', name: 'Private LTE / 5G', stage: 'Optional later module', desc: 'A local mobile network for justified operational coverage, compatible devices and mobility needs.' },
    { id: 'home', cat: 'living', name: 'WaterGuard · Leak & building health', stage: 'Flagship module', desc: 'Leak, moisture, temperature, humidity and CO\u2082 sensing for every unit, especially valuable for timber buildings. Early alerts and maintenance prompts.', link: '/smart-monitoring#waterguard' },
    { id: 'land', cat: 'protect', name: 'AgriGuard · Agriculture & water', stage: 'Asset-by-asset module', desc: 'Farm sensors for soil and irrigation, plus tank and reservoir levels, leakage and water quality. StableGuard extends this to stables and farm buildings.', link: '/smart-monitoring#agriguard' },
    { id: 'threat', cat: 'protect', name: 'Storm, flood & fire awareness', stage: 'Specialist pilot first', desc: 'Sensing for flooding, freezing and storm threats, plus forest-edge fire detection (FireGuard) where sites border woodland, with a documented response procedure.', link: '/smart-monitoring#fireguard' },
    { id: 'pet', cat: 'living', name: 'Pet & asset location', stage: 'Optional resident module', desc: 'Location tags with safe-zone notifications and clear last-seen times for pets or movable assets.' },
    { id: 'support', cat: 'living', name: 'IT support & equipment rental', stage: 'Can launch independently', desc: 'On-demand help with home networks, devices and setup. Optional routers, sensors and other equipment for rent.' },
    { id: 'portal', cat: 'living', name: 'Common village app / web', stage: 'Launch a useful core first', desc: 'One portal for notices, parking, bicycles, EV charging, farm produce, bookings and IT requests.' },
    { id: 'ops', cat: 'protect', name: 'GIS & lifeline operations', stage: 'Grow with connected assets', desc: 'A map-based asset register for internet, water, energy, streetlights, security, faults and maintenance.' },
  ] as Module[],

  rollEyebrow: 'A practical path to delivery',
  rollHeading: 'Different launch dates. One coherent plan.',
  rollText: 'Phases are decision gates, not promised dates. Each module gets its own implementation plan.',
  gateLabel: 'Gate',
  phases: [
    { name: 'Define', title: 'Agree the partnership & pilot scope', text: 'Confirm roles, asset ownership, site boundaries and resident priorities. Survey routes and radio conditions.', gate: 'Signed terms, costed scope and approved responsibilities.' },
    { name: 'Connect', title: 'Launch the essential connectivity', text: 'Deliver the container hub, local distribution and a LoRaWAN trial. Use Starlink and 5G/LTE until provider fibre is ready.', gate: 'Measured coverage, capacity, restore tests and support readiness.' },
    { name: 'Operate', title: 'Prove the resident & operator experience', text: 'Pilot the portal, service tickets, bookings and selected home, water and environmental sensors.', gate: 'Consent, data quality, resident feedback and viable unit costs.' },
    { name: 'Expand', title: 'Add the modules that earn their place', text: 'Add fibre and open-access providers where chosen; add wider sensing and services only when justified.', gate: 'Documented benefits, capacity and a funded operational owner.' },
  ],

  trustHeading: 'What we confirm together in the design phase',
  trust: [
    { title: 'Site & infrastructure', text: 'Home count, land rights, hub placement, permits, power and upstream availability. Fibre to every home is optional.' },
    { title: 'Network & providers', text: 'Participating internet providers, handover, access fees and who is responsible for what.' },
    { title: 'Radio & coverage', text: 'Surveys for LoRaWAN, Wi-Fi, P2MP/P2P paths and 5G/LTE. Private LTE/5G depends on suitable spectrum.' },
    { title: 'Privacy & security', text: 'GDPR roles, consent, retention and resident access. Separate guest, IoT, utility and admin networks.' },
    { title: 'Safety & operations', text: 'Alarm ownership, maintenance and response. Certified fire and emergency systems remain independent.' },
    { title: 'Commercial evidence', text: 'Willingness to pay and lifecycle costs are validated in a bounded pilot before larger commitments.' },
  ],

  ctaHeading: 'Start small. Make it useful. Build to grow.',
  ctaText: 'Planning a new village, housing development or rural community? MiraiTech Denmark designs, delivers and operates this technology as your technology partner, from the first site survey to day-to-day operation.',
  ctaSteps: [
    'Tell us about your site, number of homes and priorities.',
    'Start with a paid design phase: choose the modules, place the container hub and survey radio, uplink and optional fibre routes.',
    'Cost a bounded pilot and agree measurable acceptance criteria.',
    'Expand with the modules that prove their value.',
  ],
  ctaButton: 'Send an enquiry',
  prefill:
    'Hi MiraiTech,\n\nWe are interested in the Future-Proof Digital Ecosystem.\n\nType of site (new village / housing development / rural community):\nNumber of homes:\nModules we are most interested in:\nExpected timeline:\n\nBest regards,',
};

const da: typeof en = {
  badge: 'Nyhed · Til landsbyer og boligbyggerier',
  title: 'Fremtidssikret digitalt økosystem',
  lead: 'Til nye landsbyer, boligbyggerier og landdistrikter: forbundne boliger, beskyttede bygninger og smartere services – indbygget fra dag ét og gentageligt på hvert sted.',
  ctaPrimary: 'Drøft jeres projekt',
  ctaSecondary: 'Se modulerne',
  conceptNote: 'Et koncept, vi designer, prissætter og aftaler med jer for hvert sted. Ingen garanti for dækning, ydeevne eller teknisk løsning.',

  audience: [
    { title: 'For beboerne', text: 'Bekvemmelighed. Overblik. Valgfrihed.' },
    { title: 'For landsbyens operatør', text: 'Serviceindtægter. Bedre drift.' },
    { title: 'For bygherren', text: 'En platform i faser, der kan afprøves.' },
  ],

  ideaEyebrow: 'Idéen',
  ideaHeading: 'Byg den digitale forsyning. Lad servicerne vokse omkring den.',
  ideaText: 'Forbind landsbyen én gang. Tilføj nyttige services, når beboere, operatører og forretningen er klar.',
  idea: [
    { title: 'Bedre hverdag', text: 'Stabil forbindelse, information om bolig og ressourcer, nem booking, nyttige alarmer og lokal IT-hjælp ét sted.' },
    { title: 'Synlig drift af landsbyen', text: 'Et kortbaseret overblik over internet, vand, energi, belysning og sikkerhed. Find en fejl, tildel en opgave og hold beboerne orienteret.' },
    { title: 'En forretning, der kan gentages', text: 'Adgang til infrastruktur, valgfrie serviceabonnementer og driftsstøtte. Bevis efterspørgsel og omkostninger, før I udvider til andre fællesskaber.' },
  ],

  whyHeading: 'Nye landsbyer fortjener en digital rygrad.',
  whyText: 'Til bygherrer, boligforeninger, økolandsbyer, jordejere og kommuner. Planlæg det tidligt: at eftermontere senere koster mere og generer beboerne.',
  why: [
    { title: 'WaterGuard i hver bolig', text: 'Vores flagskib: LoRaWAN-sensorer for lækage og fugt i hver bolig. Skjulte vandskader er dyre i alle bygninger og kritiske i træhuse. Opdag dem på timer, ikke måneder.' },
    { title: 'Lavet til selvforsynende forsyning', text: 'Container-hubben samler energi, vand og netværk i ét driftsoverblik sammen med stedets valgte energiløsning.' },
    { title: 'Ét design, hvert sted', text: 'En standardpakke (container-hub, sensorer, portal og fiber eller trådløs forbindelse til boligerne), der udrulles ens hvert sted, så pris og kvalitet bliver bedre hver gang.' },
  ],

  netEyebrow: 'Vælg jeres forbindelse',
  netHeading: 'Netværket til mennesker. Netværket til ting.',
  netText: 'Fiber eller trådløs P2MP / P2P leverer højhastighedsservices til boligerne. LoRaWAN forbinder sensorer med små datamængder i boliger, på jorden og i infrastrukturen.',
  net: [
    {
      tag: 'Valgfrit · Fiber til hver bolig',
      title: 'En dedikeret forbindelse til hver bolig.',
      text: 'Åben punkt-til-punkt-fiber fra hver bolig til et centralt fiberfordelingsstativ (ODF) i container-hubben. Bedst at planlægge, mens jorden er gravet op. Alternativt forbindes boligerne trådløst fra hubben med punkt-til-multipunkt (P2MP) eller punkt-til-punkt (P2P), og fiber kan tilføjes senere.',
      resident: 'En varig fysisk forbindelse og mulig valgfrihed mellem internetudbydere, hvor de deltager.',
      company: 'Ejerskab af den passive infrastruktur med et foreslået månedligt adgangsgebyr pr. tilsluttet service.',
    },
    {
      tag: 'Kerne · LoRaWAN',
      title: 'Små signaler. Overblik over hele landsbyen.',
      text: 'Et fælles LoRaWAN-sensornetværk til målinger med små datamængder: fugt, temperatur, vandstand, lækager, jordforhold og status på udstyr.',
      resident: 'Nyttig overvågning uden et separat mobilabonnement til hver kompatibel sensor.',
      company: 'Fælles sensorforbindelse, installation, udlejning af udstyr og valgfrie overvågningsabonnementer.',
    },
  ],
  residentLabel: 'For beboerne',
  companyLabel: 'For operatøren',

  hubEyebrow: 'Sådan hænger det sammen',
  hubHeading: 'En servicehub i en container',
  hubText: 'Hubben bygges og testes på forhånd i en almindelig skibscontainer og leveres derefter på et enkelt fundament. Ingen ny bygning og ingen lang byggefase: landsbyen kan komme hurtigere på nettet.',
  uplinksTitle: 'Forbindelser: 5G/LTE, Starlink og fiber',
  uplinksText: 'Hubben kombinerer offentligt 5G/LTE, Starlink og udbyderfiber (hvor det findes) som internetforbindelser. Fælles Starlink og 5G/LTE kan levere internet, før udbyderfiberen kommer, og fungere som backup bagefter.',
  inside: 'I containeren: 5G/LTE-, Starlink- og fiberforbindelser · netværkskerne · P2MP/P2P-radioer · LoRaWAN-gateway · valgfrit ODF · nødstrøm',
  hubPoints: [
    { title: 'Sikker, udvidelig og flytbar', text: 'Et aflåst, klimastyret rum til netværk, sensorer og strøm. Tilføj en container mere, når landsbyen vokser, eller flyt hubben, hvis planerne ændres.' },
    { title: 'Flere forbindelser, realistisk planlagt', text: 'Starlink og 5G/LTE kan dele belastningen via multi-WAN-routing. Tilgængelighed, kapacitet, svartid og vilkår testes for hvert sted.' },
    { title: 'Lokale fejl forbliver synlige', text: 'Lokal behandling af hændelser, beskeder i kø, sundhedstjek og nødstrøm, så et internetudfald ikke skjuler problemer i landsbyen.' },
  ],
  layers: [
    { title: 'Beboer-app / web + driftskort', text: 'Information · Booking · Support · Alarmer · Status på udstyr' },
    { title: 'Fælles serviceplatform', text: 'API\u2019er · Identitet og rettigheder · Hændelser · Anlægsregister · Fakturering · Lokal databehandling' },
    { title: 'Fælles forbindelseslag', text: 'LoRaWAN · Fiber eller trådløs P2MP / P2P til boligerne · Udendørs Wi-Fi · Valgfrit privat LTE/5G' },
    { title: 'Servicehub i container', text: 'Leveres på stedet · 5G/LTE-, Starlink- og fiberforbindelser' },
  ],

  modEyebrow: 'Den modulære serviceportefølje',
  modHeading: 'Start med det vigtigste. Tilføj resten, når det betaler sig.',
  modText: 'Tolv moduler, der hver har deres eget omfang, budget og godkendelseskriterier. Fælles standarder gør det nemmere at samle dem senere.',
  cats: { all: 'Alle moduler', connect: 'Forbindelse', living: 'Services til beboerne', protect: 'Overvågning og robusthed' },
  readMore: 'Læs mere',
  modules: [
    { id: 'fibre', cat: 'connect', name: 'Åben fiber til hver bolig', stage: 'Valgfrit modul', desc: 'En dedikeret fiberforbindelse fra hver bolig til det centrale ODF. Den passive infrastruktur holdes adskilt fra internetabonnementet.' },
    { id: 'lora', cat: 'connect', name: 'LoRaWAN-sensornetværk', stage: 'Kernefundament', desc: 'Et fælles trådløst lag til målinger i boliger, forsyningsanlæg, landbrug og langs landsbyens grænse.' },
    { id: 'upstream', cat: 'connect', name: 'Forbindelser: 5G/LTE, Starlink og fiber', stage: 'Tidlig start / opgrader senere', desc: 'Start på 5G/LTE og Starlink, før udbyderfiberen kommer, og behold dem som backup.' },
    { id: 'wireless', cat: 'connect', name: 'Trådløs P2MP / P2P og offentligt Wi-Fi', stage: 'Alternativ til fiber', desc: 'Punkt-til-multipunkt forbinder boliger, hvor der ikke vælges fiber; punkt-til-punkt når gårde og fjerne bygninger. Udendørs Wi-Fi dækker fællesområder.' },
    { id: 'mobile', cat: 'connect', name: 'Privat LTE / 5G', stage: 'Valgfrit modul senere', desc: 'Et lokalt mobilnet til driftsbehov, kompatible enheder og mobilitet, hvor det giver mening.' },
    { id: 'home', cat: 'living', name: 'WaterGuard · Lækage og bygningssundhed', stage: 'Flagskibsmodul', desc: 'Sensorer for lækage, fugt, temperatur, luftfugtighed og CO\u2082 i hver bolig – særligt værdifuldt i træbyggeri. Tidlige alarmer og påmindelser om vedligehold.', link: '/smart-monitoring#waterguard' },
    { id: 'land', cat: 'protect', name: 'AgriGuard · Landbrug og vand', stage: 'Modul pr. anlæg', desc: 'Sensorer for jord og vanding samt niveau i tanke og bassiner, lækager og vandkvalitet. StableGuard udvider det til stalde og landbrugsbygninger.', link: '/smart-monitoring#agriguard' },
    { id: 'threat', cat: 'protect', name: 'Overvågning af storm, oversvømmelse og brand', stage: 'Specialpilot først', desc: 'Sensorer for oversvømmelse, frost og storm samt branddetektion ved skovkanten (FireGuard), hvor stedet grænser op til skov – med en beskrevet beredskabsprocedure.', link: '/smart-monitoring#fireguard' },
    { id: 'pet', cat: 'living', name: 'Sporing af kæledyr og udstyr', stage: 'Valgfrit beboermodul', desc: 'Lokationsbrikker med besked, når et kæledyr forlader et sikkert område, og tydelig visning af hvornår det sidst blev set.' },
    { id: 'support', cat: 'living', name: 'IT-hjælp og udlejning af udstyr', stage: 'Kan starte selvstændigt', desc: 'Hjælp efter behov med hjemmenetværk, enheder og opsætning. Routere, sensorer og andet udstyr kan lejes.' },
    { id: 'portal', cat: 'living', name: 'Fælles landsby-app / web', stage: 'Start med en nyttig kerne', desc: 'Én portal til opslag, parkering, cykler, elbilsopladning, lokale råvarer, booking og IT-henvendelser.' },
    { id: 'ops', cat: 'protect', name: 'GIS og drift af forsyninger', stage: 'Vokser med tilsluttet udstyr', desc: 'Et kortbaseret anlægsregister for internet, vand, energi, gadelys, sikkerhed, fejl og vedligehold.' },
  ] as Module[],

  rollEyebrow: 'En praktisk vej til levering',
  rollHeading: 'Forskellige startdatoer. Én sammenhængende plan.',
  rollText: 'Faserne er beslutningspunkter, ikke lovede datoer. Hvert modul får sin egen implementeringsplan.',
  gateLabel: 'Kriterium',
  phases: [
    { name: 'Definér', title: 'Aftal samarbejdet og pilotens omfang', text: 'Fastlæg roller, ejerskab, områdets grænser og beboernes prioriteter. Undersøg ruter og radioforhold.', gate: 'Underskrevne vilkår, prissat omfang og godkendt ansvarsfordeling.' },
    { name: 'Forbind', title: 'Etabler den nødvendige forbindelse', text: 'Lever container-hubben, den lokale distribution og en LoRaWAN-afprøvning. Brug Starlink og 5G/LTE, indtil udbyderfiberen er klar.', gate: 'Målt dækning og kapacitet, gendannelsestest og klar support.' },
    { name: 'Drift', title: 'Bevis oplevelsen for beboere og operatør', text: 'Afprøv portalen, servicesager, booking og udvalgte sensorer i boliger, vand og natur.', gate: 'Samtykke, datakvalitet, feedback fra beboerne og holdbare enhedsomkostninger.' },
    { name: 'Udvid', title: 'Tilføj de moduler, der gør sig fortjent', text: 'Tilføj fiber og åbne udbydere, hvor det vælges; flere sensorer og services kun når det kan betale sig.', gate: 'Dokumenterede fordele, kapacitet og en finansieret driftsansvarlig.' },
  ],

  trustHeading: 'Det bekræfter vi sammen i designfasen',
  trust: [
    { title: 'Sted og infrastruktur', text: 'Antal boliger, rettigheder til jorden, placering af hubben, tilladelser, strøm og tilgængelige forbindelser. Fiber til hver bolig er valgfrit.' },
    { title: 'Netværk og udbydere', text: 'Hvilke internetudbydere der deltager, overlevering, adgangsgebyrer og hvem der har ansvar for hvad.' },
    { title: 'Radio og dækning', text: 'Målinger for LoRaWAN, Wi-Fi, P2MP/P2P-forbindelser og 5G/LTE. Privat LTE/5G kræver egnede frekvenser.' },
    { title: 'Privatliv og sikkerhed', text: 'GDPR-roller, samtykke, opbevaring og beboernes adgang. Adskilte netværk til gæster, IoT, forsyning og administration.' },
    { title: 'Sikkerhed og drift', text: 'Ansvar for alarmer, vedligehold og udrykning. Certificerede brand- og nødsystemer forbliver selvstændige.' },
    { title: 'Forretningsgrundlag', text: 'Betalingsvilje og omkostninger over hele levetiden afprøves i en afgrænset pilot før større forpligtelser.' },
  ],

  ctaHeading: 'Start småt. Gør det nyttigt. Byg til vækst.',
  ctaText: 'Planlægger I en ny landsby, et boligbyggeri eller et landdistrikt? MiraiTech Denmark designer, leverer og driver teknologien som jeres teknologipartner – fra den første besigtigelse til den daglige drift.',
  ctaSteps: [
    'Fortæl os om stedet, antallet af boliger og jeres prioriteter.',
    'Start med en betalt designfase: vælg moduler, placér container-hubben og undersøg radio, forbindelser og eventuelle fiberruter.',
    'Prissæt en afgrænset pilot og aftal målbare godkendelseskriterier.',
    'Udvid med de moduler, der beviser deres værdi.',
  ],
  ctaButton: 'Send en henvendelse',
  prefill:
    'Hej MiraiTech,\n\nVi er interesserede i det fremtidssikrede digitale økosystem.\n\nType sted (ny landsby / boligbyggeri / landdistrikt):\nAntal boliger:\nModuler vi er mest interesserede i:\nForventet tidsplan:\n\nVenlig hilsen,',
};

export const ecosystem = { en, da };
