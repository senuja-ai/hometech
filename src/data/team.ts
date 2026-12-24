// ─────────────────────────────────────────────
//  TEAM MEMBERS — edit this file to update the
//  employee gallery on the website.
//
//  Fields:
//    name   – full display name
//    photo  – URL to a portrait photo (square or portrait)
//    role   – job title in English and Danish
//    bio    – short description in English and Danish
// ─────────────────────────────────────────────

export interface TeamMember {
  name: string;
  photo: string;
  role: { en: string; da: string };
  bio: { en: string; da: string };
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Senuja',
    photo: 'https://i.postimg.cc/NjKdX2ZJ/senuja-employyee.jpg',
    role: {
      en: 'Co-founder',
      da: 'Medstifter',
    },
    bio: {
      en: 'Senuja is a skilled IT professional with a hands-on approach, from hardware and networks to software. Certified in Windows tech support and programming, he works on our AI solutions and smart monitoring systems, and has a talent for explaining complex tech in plain language.',
      da: 'Senuja er en dygtig IT-professionel med en praktisk tilgang til alt fra hardware og netværk til software. Han er certificeret i Windows teknisk support og programmering, arbejder med vores AI-løsninger og smarte overvågningssystemer og har et talent for at forklare kompleks teknologi på et letforståeligt sprog.',
    },
  },
  {
    name: 'Sewwandi',
    photo: 'https://i.postimg.cc/VLHH6PKm/imageedit-2-2091943460.jpg',
    role: {
      en: 'Founder',
      da: 'Stifter',
    },
    bio: {
      en: 'Sewwandi is the founder of MiraiTech Denmark, with years of IT experience. She excels in customer support and is very helpful, guiding clients from the first idea to a running solution. She is good at teaching our customers how to use their new systems, dashboards and interfaces.',
      da: 'Sewwandi er stifteren af MiraiTech Denmark og har mange års erfaring med IT. Hun udmærker sig inden for kundesupport og er meget hjælpsom, og hun guider kunderne fra den første idé til en løsning i drift. Hun er god til at lære vores kunder at bruge deres nye systemer, dashboards og brugerflader.',
    },
  },
  {
    name: 'Anuhas',
    photo: 'https://i.postimg.cc/RFmkJYt2/anuhasemployee.jpg',
    role: {
      en: 'Co-founder',
      da: 'Medstifter',
    },
    bio: {
      en: 'Anuhas is a disciplined IT professional with a strong work ethic and a passion for technology. He is always eager to take on new challenges and handles installations of networks, sensors and business IT with a proactive approach and a commitment to getting the job done.',
      da: 'Anuhas er en disciplineret IT-professionel med en stærk arbejdsmoral og en passion for teknologi. Han er altid ivrig efter at tage nye udfordringer op og står for installation af netværk, sensorer og IT til virksomheder med en proaktiv tilgang og en forpligtelse til at få arbejdet gjort.',
    },
  },
  {
    name: 'Selini',
    photo: 'https://i.postimg.cc/kgXd4Y23/seliniemployee.jpg',
    role: {
      en: 'Co-founder',
      da: 'Medstifter',
    },
    bio: {
      en: 'Selini is dedicated to support and service, with a patient and caring approach to helping customers solve technical issues, from devices and repairs to their connected systems. She is always ready to assist and has a talent for guiding users through challenges with clear explanations and a calm, friendly attitude.',
      da: 'Selini er dedikeret til support og service med en tålmodig og omsorgsfuld tilgang til at hjælpe kunder med at løse tekniske problemer, fra enheder og reparationer til deres tilsluttede systemer. Hun er altid klar til at hjælpe og har et talent for at guide brugere gennem udfordringer med klare forklaringer og en rolig og venlig attitude.',
    },
  },
];
