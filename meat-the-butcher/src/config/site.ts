export const SITE_URL = 'https://www.meatthebutcher.de';

export const SITE = {
  name: 'Meat The Butcher',
  alternateName: 'Meat the Butcher',
  tagline: 'Professioneller BBQ- und Grill-Catering-Service in Euskirchen',
  description:
    'Exklusive Grill- und BBQ-Erlebnisse im Open Kitchen Style für Events in Euskirchen, Kreis Euskirchen und Umgebung.',
  phone: '+49 163 2656288',
  phoneDisplay: '+49 (0) 163 265 6288',
  email: 'meatthebutcher@web.de',
  owner: 'Lasse Hosemann',
  address: {
    street: 'Rüdesheimer Ring 142',
    postalCode: '53879',
    locality: 'Euskirchen',
    region: 'Nordrhein-Westfalen',
    country: 'DE',
  },
  areaServed: ['Euskirchen', 'Kreis Euskirchen', 'Region Euskirchen', 'Nordrhein-Westfalen'],
  priceRange: '€€',
  cuisine: 'BBQ, Grill, Barbecue, Catering',
  social: {
    instagram: 'https://instagram.com/meatthebutcher2',
    facebook: 'https://www.facebook.com/Meatthebutcher2/',
  },
} as const;

export const FAQ_ITEMS = [
  {
    question: 'Was bietet Meat The Butcher an?',
    answer:
      'Meat The Butcher ist ein professioneller BBQ- und Grill-Catering-Service in Euskirchen. Wir bieten Live-Grill-Catering im Open-Kitchen-Stil mit Feuerplatten, Holzbackofen und Kamado-Grills – inklusive individueller Menüplanung für Fingerfood, Tapas, Seafood, Steaks und Grillgemüse.',
  },
  {
    question: 'In welcher Region ist Meat The Butcher tätig?',
    answer:
      'Unser Catering-Service ist in Euskirchen, im Kreis Euskirchen und in der gesamten Region Euskirchen sowie der weiteren Umgebung in Nordrhein-Westfalen tätig. Wir kommen zu eurem Event vor Ort.',
  },
  {
    question: 'Für welche Events eignet sich BBQ Catering?',
    answer:
      'BBQ Catering eignet sich für Firmenfeiern, Sommerfeste, Hochzeiten, Geburtstage, private Gartenpartys, Vereinsfeste und Events jeder Größe. Jedes Konzept wird individuell auf Anlass, Gästezahl und Location abgestimmt.',
  },
  {
    question: 'Wie läuft eine Anfrage ab?',
    answer:
      'Über das Kontaktformular auf meatthebutcher.de, per E-Mail an meatthebutcher@web.de oder telefonisch unter +49 163 2656288. Wir besprechen Wunschdatum, Gästezahl, Location und Menüwünsche und erstellen ein unverbindliches Angebot.',
  },
  {
    question: 'Bietet ihr auch vegetarische und vegane Optionen?',
    answer:
      'Ja. Neben Premium-Fleisch bieten wir vegetarische und vegane Grillkreationen an, die geschmacklich auf Augenhöhe mit unseren BBQ-Klassikern stehen.',
  },
  {
    question: 'Was kostet BBQ Catering in Euskirchen?',
    answer:
      'Die Kosten hängen von Gästezahl, Menüwahl, Location und Zusatzleistungen ab. Wir erstellen für jedes Event ein individuelles Angebot auf Anfrage – transparent und unverbindlich.',
  },
] as const;
