export type Lang = 'en' | 'da';

export const translations = {
  en: {
    nav: {
      ForHomes: 'For Homes',
      ForCompanies: 'For Companies',
      aiSolutions: 'AI Solutions',
      monitoring: 'Smart Monitoring',
      ecosystem: 'Digital Ecosystem',
      home: 'Home',
      Prices: 'Prices',
      whyUs: 'Why Us',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      badge: 'Available Copenhagen-wide',
      heading1: 'IT support',
      heading2: 'for homes and businesses',
      subheading: 'IT support that comes to you',
      subheadingYou: '- accessible for all',
      tagline: 'Troubleshooting · IT systems · Hardware upgrades · Customer Support',
      taglineSub: 'Personal & professional service',
      highlights: [
        'We come to your doorstep',
        'Fast help at fair prices',
        'Friendly & patient service',
        'English spoken',
      ],
      cta1: '71 87 54 94',
      cta2: 'Contact us',
      areaLabel: 'Service area',
    },
    about: {
      badge: 'About Us',
      heading: 'Who We Are',
      subtitle: 'Local, certified IT professionals — we make technology easy for everyone.',
      body: 'MiraiTech Denmark was born out of a simple idea: everyone deserves reliable, friendly IT support at home. Based in Amager, we serve households across Dragør, Tårnby, and Copenhagen — showing up in person so you never have to struggle alone with a frustrating tech problem.',
      body2: 'Whether you\'re 18 or 85, we take the time to explain everything clearly, fix it properly, and make sure you feel confident using your devices before we leave.',
      certifiedBadge: 'Certified & Trusted',
      certifiedText: 'Our technicians hold recognised IT certifications and keep their skills up to date. You\'re in safe hands — we treat your home and equipment with the same respect we\'d want for our own.',
      stats: [
        { value: '100%', label: 'Satisfaction goal' },
      ],
    },
    ForHomes: {
      badge: 'For Homes',
      heading: 'How do we help your home?',
      subtitle: 'From personal computers to smart home devices',
      bottomNote: "Not sure if we can help with your home? Give us a call – we'll figure it out together.",
      cards: [
        {
          title: 'Device Maintenance',
          subtitle: 'Caring for your devices',
          items : ['Improve Computer Performance', 'New Computer & Device Setup', 'Data Transfer to New Devices', 'Software Installation & Updates', 'Printer & Peripheral Setup', 'Remote Technical Support'],
        },        
        {
          title: 'Better Connectivity',
          subtitle: 'Connecting your home',
          items : ['Improve Wi-Fi Coverage','Resolve Slow or Unstable Internet','Home Network Optimisation','Router Installation & Configuration','Home Office Connectivity','Network Health Check'],
        },
        {
          title: 'Digital Safety',
          subtitle: 'Protecting your digital identity',
          items: ['Device Security Health Check', 'Online Safety Check', 'Password & Account Protection', 'Scam Prevention Guidance', 'Backup & Recovery Planning', 'Privacy & Security Advice'],
        },
        {
          title: 'Data recovery & Backup',
          subtitle: 'Family-Photo Care',
          items: ['Organize Photos & Videos', 'Cloud Storage & Backup Setup', 'Move Data to New Devices', 'Video Calling Setup', 'Technology Support', 'Family Digital Archive'],
        },
      ],
    },
    ForCompanies: {
      badge: 'For Companies',
      heading: 'How do we help your business?',
      subtitle: 'From servers to office systems',
      bottomNote: "Not sure if we can help your business? Give us a call – we'll figure it out together.",
      cards: [
        {
          title: 'Automation and Optimization',
          subtitle: 'Automate tasks and optimize workflows',
          items: ['Workflow Automation', 'AI Business Solutions', 'Business Process Optimisation', 'Custom Business Applications', 'Dashboards & Reporting', 'System Integration'],
        },
        {
          title: 'Company Network Support',
          subtitle: 'Support the digital backbone of your business',
          items: ['Business Network Design & Upgrades', 'Improve Network Performance', 'Secure Business Networks', 'Business Wi-Fi Solutions', 'Secure Remote Access (VPN)', 'Network Health Assessments'],
        },
        {
          title: 'Staff Technical Training',
          subtitle: 'Helping businesses build stronger IT teams',
          items: ['Enterprise Network Engineering', 'Network Troubleshooting Workshops', 'Python & Network Automation', 'AI for IT Teams', 'Technical Mentoring', 'Knowledge Transfer'],
        },
        {
          title: 'Data Center Remote-hands Support',
          subtitle: 'Have a swift team ready to fulfill your data center needs',
          items: ['Rack & Stack Services', 'Equipment Installation & Decommissioning', 'Hardware Replacement (RMA)', 'Console Access & Remote Engineering Support', 'Optical Power & Link Verification', 'Smart Hands & Emergency Support'],
        },
      ],
    },
    AISolutions: {
      badge: 'AI Solutions',
      heading: 'Put AI to work for your business',
      subtitle: 'From autonomous agents to private, cost-efficient AI – built around your needs',
      bottomNote: "Not sure where AI fits in your business? Give us a call – we'll map it out together.",
      cards: [
        {
          title: 'AI Agents',
          subtitle: 'AI that takes action – not just answers',
          items: ['Agentic AI Workflows', 'Multi-Step Task Automation', 'Agents Connected to Your Tools & Data', 'Customer & Internal Service Agents', 'Human-in-the-Loop Controls', 'Monitoring & Maintenance'],
        },
        {
          title: 'AI for Developers',
          subtitle: 'AI tools inside your code editor',
          items: ['AI Coding Assistants & Extensions', 'Setup for VS Code, JetBrains & More', 'Custom Editor Add-ons', 'Secure Team-Wide Rollout', 'Best-Practice AI Coding Workflows', 'Developer Training'],
        },
        {
          title: 'Local & Private AI',
          subtitle: 'Run language models on your own hardware',
          items: ['On-Premise LLM Deployment', 'Keep Sensitive Data In-House', 'GDPR-Friendly AI Setups', 'Hardware Sizing & Setup', 'Private Chat & Document Search', 'Offline-Capable AI'],
        },
        {
          title: 'AI for Business Optimisation',
          subtitle: 'Work smarter across your organisation',
          items: ['AI Opportunity Assessment', 'Process Streamlining with AI', 'Document & Data Processing', 'Reporting & Insights', 'Integration with Existing Systems', 'Staff AI Training'],
        },
        {
          title: 'AI Cost Optimisation',
          subtitle: 'Get more value from your current AI spend',
          items: ['Review of Existing AI Architecture', 'Token & API Usage Analysis', 'Right-Sized Models for Each Task', 'Caching & Efficiency Improvements', 'Cloud vs. Local Cost Comparison', 'Ongoing Cost Monitoring'],
        },
      ],
    },
    team: {
      badge: 'Our Team',
      heading: 'The people behind MiraiTech',
      subtitle: 'Friendly faces you can trust to come to your home and get things working.',
    },
    whyUs: {
      badge: 'Why us',
      heading: 'Why choose MiraiTech?',
      subtitle: 'Local, friendly, and professional – we make technology simple for you.',
      bannerText: '"We come to you!"',
      reasons: [
        {
          title: 'We come to your home',
          desc: 'No need to carry heavy equipment anywhere – we show up at your door.',
        },
        {
          title: 'Fast response',
          desc: 'We aim to help you as quickly as possible so you can get back online.',
        },
        {
          title: 'Friendly & patient',
          desc: 'We explain things clearly, without jargon. No question is too small.',
        },
        {
          title: 'Fair prices',
          desc: 'Transparent and competitive pricing – you always know what you pay.',
        },
        {
          title: 'Personal & professional',
          desc: 'Local, trusted, and dedicated to giving you the best experience.',
        },
      ],
    },
    pricing: {
      badge: 'Pricing',
      heading: 'Simple and transparent pricing',
      subtitle:
        'Clear prices before we begin. No hidden fees or unexpected charges.',

      plans: [
        {
          id: 'first-hour',
          title: 'First hour',
          subtitle: 'Home IT support at your doorstep',
          price: '499',
          priceSuffix: 'DKK',
          oldPrice: '',
          badge: 'Standard visit',
          icon: 'home',
          featured: true,
          enabled: true,

          features: [
            'Up to 60 minutes of IT support',
            'Travel within our normal service area included',
            'Help with computers, Wi-Fi, printers and devices',
            'The price is explained before work begins',
          ],

          buttonText: 'Book home support',
          buttonHref: '#contact',
          note:
            'Parts, equipment and parking fees are not included unless agreed in advance.',
        },

        {
          id: 'additional-hour',
          title: 'Additional time',
          subtitle: 'When more than one hour is needed',
          price: '499',
          priceSuffix: 'DKK per hour',
          oldPrice: '',
          badge: '',
          icon: 'clock',
          featured: false,
          enabled: true,

          features: [
            'Only continues with your approval',
            'No automatic additional charges',
            'You can stop the visit at any time',
            'Charged according to the additional time used',
          ],

          buttonText: 'Contact us',
          buttonHref: '#contact',
          note:
            'We will tell you before the first hour ends if additional time may be needed.',
        },

        {
          id: 'remote-support',
          title: 'Remote support',
          subtitle: 'Help without an on-site visit',
          price: 'Contact us',
          priceSuffix: '',
          oldPrice: '',
          badge: '',
          icon: 'remote',
          featured: false,
          enabled: false,

          features: [
            'Support by phone or secure remote connection',
            'Suitable for software and account problems',
            'No travel required',
            'Price agreed before support begins',
          ],

          buttonText: 'Ask about remote support',
          buttonHref: '#contact',
          note: '',
        },

        {
          id: 'business-support',
          title: 'Business IT support',
          subtitle: 'Flexible support for companies',
          price: 'Custom quote',
          priceSuffix: '',
          oldPrice: '',
          badge: '',
          icon: 'business',
          featured: false,
          enabled: true,

          features: [
            'Network and infrastructure troubleshooting',
            'Remote and on-site technical support',
            'Data-centre remote-hands services',
            'Scope and price agreed before work begins',
          ],

          buttonText: 'Request a quote',
          buttonHref: '#contact',
          note:
            'Business pricing depends on the work, location and required response time.',
        },
      ],

      bottomNote:
        'All prices include VAT unless otherwise stated. Special travel, parts and equipment are agreed separately.',

      phoneText: 'Questions about pricing? Call 71 87 54 94',
    },
    contact: {
      badge: 'Contact',
      heading: 'Get in touch',
      subtitle: "We're happy to help – reach out any way you like.",
      info: {
        heading: 'Contact Information',
        phoneLabel: 'Phone',
        emailLabel: 'E-mail',
        chatLabel: 'WhatsApp / Chat',
        chatSub: 'Chat with us',
        areaLabel: 'Service area',
      },
      facebook: {
        title: 'Find us on Facebook',
        sub: 'Visit our Facebook page',
      },
      form: {
        heading: 'Send a message',
        sub: "We'll get back to you as soon as possible.",
        nameLabel: 'Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'E-mail',
        phoneLabel: 'Phone',
        phonePlaceholder: '12 34 56 78',
        messageLabel: 'Message',
        messagePlaceholder: 'Describe what you need help with…',
        submit: 'Send message',
      },
      success: {
        heading: 'Thank you!',
        sub: "Your message has been sent. We'll get back to you soon.",
      },
    },
    footer: {
      tagline: 'Your personal home IT support.',
      servicesHeading: 'Services',
      servicesList: ['Smart monitoring (LoRaWAN)', 'Computer & Laptop', 'Wi-Fi & Internet', 'Printer & E-mail', 'Phone & TV', 'Remote support'],
      contactHeading: 'Contact',
      areaLabel: 'Amager area, Copenhagen',
      copyright: 'All rights reserved.',
      slogan: 'We come to you',
    },
  },

  da: {
    nav: {
      ForHomes: 'Til Boliger',
      ForCompanies: 'Til Virksomheder',
      aiSolutions: 'AI-løsninger',
      monitoring: 'Overvågning',
      ecosystem: 'Digitalt økosystem',
      home: 'Forside',
      prices: 'Priser',
      whyUs: 'Hvorfor os',
      about: 'Om os',
      contact: 'Kontakt',
    },
    hero: {
      badge: 'Tilgængelig i hele København',
      heading1: 'IT-support',
      heading2: 'til hjem og virksomheder',
      subheading: 'IT-support der kommer til dig',
      subheadingYou: '- tilgængelig for alle',
      tagline: 'Fejlfinding · IT-systemer · Hardwareopgraderinger · Kundesupport',
      taglineSub: 'Personlig og professionel service',
      highlights: [
        'Vi kommer hjem til din dør',
        'Hurtig hjælp · Rimelige priser',
        'Venlig og tålmodig service',
        'Engelsk',
      ],
      cta1: '71 87 54 94',
      cta2: 'Kontakt os',
      areaLabel: 'Betjeningsområde',
    },
    about: {
      badge: 'Om os',
      heading: 'Hvem er vi?',
      subtitle: 'Lokale, certificerede IT-fagfolk — vi gør teknologi let for alle.',
      body: 'MiraiTech Denmark er opstået ud af en simpel idé: alle fortjener pålidelig og venlig IT-support derhjemme. Med base på Amager betjener vi husstande i Dragør, Tårnby og København — vi møder op i person, så du aldrig behøver at kæmpe alene med et frustrerende teknologiproblem.',
      body2: 'Uanset om du er 18 eller 85 år, tager vi os tid til at forklare alt tydeligt, løse problemet ordentligt og sikre, at du er tryg ved at bruge dine enheder, inden vi tager af sted.',
      certifiedBadge: 'Certificerede & Pålidelige',
      certifiedText: 'Vores teknikere har anerkendte IT-certificeringer og holder løbende deres kompetencer opdaterede. Du er i trygge hænder — vi behandler dit hjem og udstyr med samme respekt, som vi ønsker for vores eget.',
      stats: [
        { value: '100%', label: 'Tilfredshedsmål' },
      ],
    },
    ForHomes: {
    badge: 'Til hjemmet',
    heading: 'Hvordan hjælper vi dit hjem?',
    subtitle: 'Fra personlige computere til smarte hjemmeenhederFra personlige computere til smarte hjemmeenheder',
    bottomNote: "Er du ikke sikker på, om vi kan hjælpe med dit hjem? Ring til os – så finder vi ud af det sammen.",
    cards: [
    {
    title: 'Enhedsvedligeholdelse',
    subtitle: 'Pleje af dine enheder',
    items: ['Forbedring af computerens ydeevne', 'Opsætning af ny computer og enhed', 'Dataoverførsel til nye enheder', 'Installation og opdatering af software', 'Opsætning af printer og tilbehør', 'Fjernsupport'],
    },
    {
    title: 'Bedre internetforbindelse',
    subtitle: 'Forbindelse til dit hjem',
    items: ['Forbedring af Wi-Fi-dækning', 'Løsning af langsomt eller ustabilt internet', 'Optimering af hjemmenetværk', 'Installation og opsætning af router', 'Forbindelse til hjemmekontor', 'Tjek af netværkets tilstand'],
    },
    {
    title: 'Digital sikkerhed',
    subtitle: 'Beskyttelse af din digitale identitet',
    items: ['Sikkerhedstjek af enhed', 'Online sikkerhedstjek', 'Beskyttelse af adgangskoder og konti', 'Vejledning i svindelforebyggelse', 'Planlægning af backup og genoprettelse', 'Rådgivning om privatliv og sikkerhed'],
    },
    {
    title: 'Datagenoprettelse & Backup',
    subtitle: 'Pleje af familiebilleder',
    items: ['Organisering af billeder og videoer', 'Opsætning af cloud-lagring og backup', 'Flytning af data til nye enheder', 'Opsætning af videoopkald', 'Teknologisk support', 'Digitalt familiearkiv'],
        },
      ],
    },
    ForCompanies: {
    badge: 'Til virksomheder',
    heading: 'Hvordan hjælper vi din virksomhed?',
    subtitle: 'Fra servere til kontorsystemer',
    bottomNote: "Er du ikke sikker på, om vi kan hjælpe med din virksomhed? Ring til os – så finder vi ud af det sammen.",
    cards: [
    {
    title: 'Automatisering og optimering',
    subtitle: 'Automatiser opgaver og optimer arbejdsgange',
    items: ['Automatisering af arbejdsgange', 'AI-forretningsløsninger', 'Optimering af forretningsprocesser', 'Skræddersyede forretningsapplikationer', 'Dashboards og rapportering', 'Systemintegration'],
    },
    {
    title: 'Netværkssupport til virksomheder',
    subtitle: 'Support til den digitale rygrad i din virksomhed',
    items: ['Design og opgradering af virksomhedsnetværk', 'Forbedring af netværksydeevne', 'Sikre virksomhedsnetværk', 'Wi-Fi-løsninger til erhverv', 'Sikker fjernadgang (VPN)', 'Sundhedstjek af netværk'],
    },
    {
    title: 'Teknisk træning af medarbejdere',
    subtitle: 'Hjælp til virksomheder med at opbygge stærkere IT-teams',
    items: ['Netværksingeniørarbejde for virksomheder', 'Workshops i fejlfinding på netværk', 'Python og netværksautomatisering', 'AI til IT-teams', 'Teknisk mentorskab', 'Vidensdeling'],
    },
    {
    title: 'Remote-hands support til datacentre',
    subtitle: 'Hav et hurtigt team klar til at opfylde dine datacenterbehov',
    items: ['Rack & Stack-tjenester', 'Installation og nedlukning af udstyr', 'Udskiftning af hardware (RMA)', 'Konsoladgang og teknisk fjernsupport', 'Verificering af optisk effekt og link', 'Smart Hands & nødsupport'],
        },
      ],
    },
    AISolutions: {
      badge: 'AI-løsninger',
      heading: 'Få AI til at arbejde for din virksomhed',
      subtitle: 'Fra selvstændige AI-agenter til privat og omkostningseffektiv AI – tilpasset dine behov',
      bottomNote: "Er du i tvivl om, hvor AI passer ind i din virksomhed? Ring til os – så finder vi ud af det sammen.",
      cards: [
        {
          title: 'AI-agenter',
          subtitle: 'AI der handler – ikke kun svarer',
          items: ['Agentiske AI-arbejdsgange', 'Automatisering af opgaver i flere trin', 'Agenter forbundet til dine værktøjer og data', 'Agenter til kundeservice og intern support', 'Menneskelig kontrol og godkendelse', 'Overvågning og vedligeholdelse'],
        },
        {
          title: 'AI til udviklere',
          subtitle: 'AI-værktøjer direkte i din kodeeditor',
          items: ['AI-kodeassistenter og udvidelser', 'Opsætning til VS Code, JetBrains m.fl.', 'Skræddersyede editor-tilføjelser', 'Sikker udrulning til hele teamet', 'Best practice for kodning med AI', 'Træning af udviklere'],
        },
        {
          title: 'Lokal og privat AI',
          subtitle: 'Kør sprogmodeller på din egen hardware',
          items: ['Lokal installation af LLM’er', 'Følsomme data bliver i huset', 'GDPR-venlige AI-løsninger', 'Dimensionering og opsætning af hardware', 'Privat chat og dokumentsøgning', 'AI der kan køre offline'],
        },
        {
          title: 'AI til forretningsoptimering',
          subtitle: 'Arbejd smartere i hele organisationen',
          items: ['Vurdering af AI-muligheder', 'Effektivisering af processer med AI', 'Behandling af dokumenter og data', 'Rapportering og indsigt', 'Integration med eksisterende systemer', 'AI-træning af medarbejdere'],
        },
        {
          title: 'Omkostningsoptimering af AI',
          subtitle: 'Få mere ud af jeres nuværende AI-forbrug',
          items: ['Gennemgang af eksisterende AI-arkitektur', 'Analyse af token- og API-forbrug', 'Den rette model til hver opgave', 'Caching og effektivisering', 'Sammenligning af cloud og lokal drift', 'Løbende overvågning af omkostninger'],
        },
      ],
    },
    team: {
      badge: 'Vores team',
      heading: 'Folkene bag MiraiTech',
      subtitle: 'Venlige ansigter du kan stole på – vi kommer hjem til dig og løser problemet.',
    },
    whyUs: {
      badge: 'Hvorfor os',
      heading: 'Hvorfor vælge MiraiTech?',
      subtitle: 'Lokal, venlig og professionel – vi gør teknologi enkelt for dig.',
      bannerText: '"Vi kommer hjem til dig!"',
      reasons: [
        {
          title: 'Vi kommer hjem til dig',
          desc: 'Intet behov for at slæbe tungt udstyr nogen steder – vi møder op ved din dør.',
        },
        {
          title: 'Hurtig hjælp',
          desc: 'Vi bestræber os på at hjælpe dig så hurtigt som muligt, så du kommer online igen.',
        },
        {
          title: 'Venlig og tålmodig',
          desc: 'Vi forklarer tingene klart og uden fagudtryk. Intet spørgsmål er for småt.',
        },
        {
          title: 'Rimelige priser',
          desc: 'Gennemsigtig og konkurrencedygtig prissætning – du ved altid, hvad du betaler.',
        },
        {
          title: 'Personlig og professionel',
          desc: 'Lokal, pålidelig og dedikeret til at give dig den bedste oplevelse.',
        },
      ],
    },
    pricing: {
      badge: 'Priser',
      heading: 'Enkle og gennemskuelige priser',
      subtitle:
        'Du kender prisen, før vi begynder. Ingen skjulte gebyrer eller uventede udgifter.',

      plans: [
        {
          id: 'first-hour',
          title: 'Første time',
          subtitle: 'IT-support hjemme hos dig',
          price: '499',
          priceSuffix: 'kr.',
          oldPrice: '',
          badge: 'Standardbesøg',
          icon: 'home',
          featured: true,
          enabled: true,

          features: [
            'Op til 60 minutters IT-support',
            'Transport i vores normale serviceområde inkluderet',
            'Hjælp til computer, Wi-Fi, printer og andre enheder',
            'Prisen forklares, før arbejdet begynder',
          ],

          buttonText: 'Bestil hjemmehjælp',
          buttonHref: '#contact',
          note:
            'Reservedele, udstyr og parkeringsudgifter er ikke inkluderet, medmindre andet aftales på forhånd.',
        },

        {
          id: 'additional-hour',
          title: 'Ekstra tid',
          subtitle: 'Når der er brug for mere end én time',
          price: '499',
          priceSuffix: 'kr. pr. time',
          oldPrice: '',
          badge: '',
          icon: 'clock',
          featured: false,
          enabled: true,

          features: [
            'Vi fortsætter kun efter din godkendelse',
            'Ingen automatiske ekstra gebyrer',
            'Du kan stoppe besøget når som helst',
            'Du betaler efter den ekstra tid, der bruges',
          ],

          buttonText: 'Kontakt os',
          buttonHref: '#contact',
          note:
            'Vi fortæller dig inden udgangen af den første time, hvis der kan blive brug for ekstra tid.',
        },

        {
          id: 'remote-support',
          title: 'Fjernsupport',
          subtitle: 'Hjælp uden et hjemmebesøg',
          price: 'Kontakt os',
          priceSuffix: '',
          oldPrice: '',
          badge: '',
          icon: 'remote',
          featured: false,
          enabled: false,

          features: [
            'Support via telefon eller sikker fjernforbindelse',
            'Velegnet til software- og kontoproblemer',
            'Ingen transport nødvendig',
            'Prisen aftales, før supporten begynder',
          ],

          buttonText: 'Spørg om fjernsupport',
          buttonHref: '#contact',
          note: '',
        },

        {
          id: 'business-support',
          title: 'IT-support til virksomheder',
          subtitle: 'Fleksibel support til virksomheder',
          price: 'Indhent tilbud',
          priceSuffix: '',
          oldPrice: '',
          badge: '',
          icon: 'business',
          featured: false,
          enabled: true,

          features: [
            'Fejlfinding på netværk og infrastruktur',
            'Teknisk fjernsupport og support på stedet',
            'Remote-hands service i datacentre',
            'Omfang og pris aftales, før arbejdet begynder',
          ],

          buttonText: 'Få et tilbud',
          buttonHref: '#contact',
          note:
            'Prisen for virksomheder afhænger af opgaven, placeringen og den ønskede responstid.',
        },
      ],

      bottomNote:
        'Alle priser er inklusive moms, medmindre andet er angivet. Særlig transport, reservedele og udstyr aftales separat.',

      phoneText: 'Har du spørgsmål om priser? Ring på 71 87 54 94',
    },
    contact: {
      badge: 'Kontakt',
      heading: 'Tag fat i os',
      subtitle: 'Vi hjælper gerne – kontakt os på den måde, der passer dig bedst.',
      info: {
        heading: 'Kontaktoplysninger',
        phoneLabel: 'Telefon',
        emailLabel: 'E-mail',
        chatLabel: 'WhatsApp / Chat',
        chatSub: 'Chatte med os',
        areaLabel: 'Betjeningsområde',
      },
      facebook: {
        title: 'Find os på Facebook',
        sub: 'Besøg vores Facebook-side',
      },
      form: {
        heading: 'Send en besked',
        sub: 'Vi svarer hurtigst muligt.',
        nameLabel: 'Navn',
        namePlaceholder: 'Dit fulde navn',
        emailLabel: 'E-mail',
        phoneLabel: 'Telefon',
        phonePlaceholder: '12 34 56 78',
        messageLabel: 'Besked',
        messagePlaceholder: 'Beskriv hvad du har brug for hjælp til…',
        submit: 'Send besked',
      },
      success: {
        heading: 'Tak!',
        sub: 'Din besked er afsendt. Vi vender tilbage snarest.',
      },
    },
    footer: {
      tagline: 'Din personlige IT-hjælp i hjemmet.',
      servicesHeading: 'Tjenester',
      servicesList: ['Smart overvågning (LoRaWAN)', 'Computer & Laptop', 'Wi-Fi & Internet', 'Printer & E-mail', 'Telefon & TV', 'Fjernsupport'],
      contactHeading: 'Kontakt',
      areaLabel: 'Amagerområdet, København',
      copyright: 'Alle rettigheder forbeholdes.',
      slogan: 'Vi kommer hjem til dig',
    },
  },
} as const;

export type T = typeof translations['en'];
