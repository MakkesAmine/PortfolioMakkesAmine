import type { Project } from '../types';

const project: Project = {
  slug: 'fleetly',
  name: 'Fleetly',
  order: 2,
  roles: ['full_stack', 'devops'],
  scene: 'calendar',
  flip: true,
  about: { en: 'Car rental for agencies', fr: 'Location de voitures pour agences' },
  proof: { en: '10 requests at once, 1 winner', fr: '10 demandes au même instant, 1 gagnant' },
  lede: { en: 'Car rental for agencies, from the first car to the last invoice.', fr: 'La location de voitures pour agences, de la première voiture à la dernière facture.' },
  problem: {
    en: 'A notebook, a spreadsheet and phone calls: two customers end up with the same car.',
    fr: 'Un cahier, un tableur et le téléphone : deux clients se retrouvent avec la même voiture.',
  },
  claim: {
    before: { en: 'Ten customers ask for the same car at the same moment.', fr: 'Dix clients demandent la même voiture au même instant.' },
    gold: { en: '1 winner', fr: '1 gagnant' },
    after: { en: 'Fifty rounds out of fifty.', fr: 'Cinquante tours sur cinquante.' },
  },
  how: {
    en: 'Bookings, contracts, payments, workshop and live map on one calendar. Each agency only sees its own data: the database itself refuses the rest.',
    fr: 'Réservations, contrats, paiements, atelier et carte en direct sur un seul calendrier. Chaque agence ne voit que ses données : la base elle-même refuse le reste.',
  },
  stack: '.NET 10, Angular 22, PostgreSQL 18, PostGIS, Docker',
  tools: ['C#', 'TypeScript', '.NET', 'Angular', 'PostgreSQL', 'PostGIS', 'Docker', 'GitHub Actions'],
  note: { en: 'Invented agencies and customers, simulated positions.', fr: 'Agences et clients inventés, positions simulées.' },
  caption: {
    en: 'One line per car, one swelling per rental. Ten requests arrive, nine stop at the gate.',
    fr: 'Une ligne par voiture, un renflement par location. Dix demandes arrivent, neuf s’arrêtent à la porte.',
  },
  code: 'https://github.com/MakkesAmine/Fleetly',
  shots: [
    { image: 'fleetly/storefront', text: { en: 'The storefront of an agency', fr: 'La vitrine d’une agence' } },
    { image: 'fleetly/calendar', text: { en: 'The calendar, one line per car', fr: 'Le calendrier, une ligne par voiture' } },
    { image: 'fleetly/map', text: { en: 'The live map, with simulated positions', fr: 'La carte en direct, positions simulées' } },
    { image: 'fleetly/today', text: { en: 'The day at a glance: departures, returns, requests', fr: 'La journée d’un coup d’œil : départs, retours, demandes' } },
    { image: 'fleetly/contract', text: { en: 'The contract, prepared then signed on the screen', fr: 'Le contrat, préparé puis signé à l’écran' } },
    { image: 'fleetly/dashboard', text: { en: 'The month in figures: revenue, expenses, taxes', fr: 'Le mois en chiffres : recettes, dépenses, taxes' } },
    { image: 'fleetly/payments', text: { en: 'What to receive, what to give back', fr: 'Ce qu’il faut encaisser, ce qu’il faut rendre' } },
    { image: 'fleetly/home', text: { en: 'The home page, where every agency can be found', fr: 'L’accueil, où l’on trouve toutes les agences' } },
  ],
  study: {
    summary: {
      en: 'How Fleetly runs a car rental agency on one calendar: a PostgreSQL constraint that makes a double booking impossible, isolation between agencies, contracts and measures.',
      fr: 'Comment Fleetly fait tourner une agence de location sur un seul calendrier : une contrainte PostgreSQL contre la double réservation, des agences isolées, des contrats, des mesures.',
    },
    problem: [
      {
        en: 'A small agency works with a notebook, a spreadsheet and phone calls. Two customers get the same car, a breakdown on Friday spoils Saturday’s rentals, an insurance paper expires unnoticed.',
        fr: 'Une petite agence travaille avec un cahier, un tableur et le téléphone. Deux clients reçoivent la même voiture, une panne le vendredi gâche les locations du samedi, une assurance expire sans que personne le voie.',
      },
      {
        en: 'And at the end of the month, nobody knows which car makes money.',
        fr: 'Et à la fin du mois, personne ne sait quelle voiture rapporte.',
      },
    ],
    path: [
      {
        who: { en: 'The storefront', fr: 'La vitrine' },
        does: { en: 'shows only the cars that are free on your dates, with the full price, taxes included.', fr: 'montre seulement les voitures libres aux dates demandées, avec le prix complet, taxes comprises.' },
      },
      {
        who: { en: 'The .NET API', fr: 'L’API .NET' },
        does: { en: 'locks the car, then checks the request. A double click counts as one booking.', fr: 'verrouille la voiture, puis contrôle la demande. Un double clic compte pour une seule réservation.' },
      },
      {
        who: 'PostgreSQL',
        does: {
          en: 'refuses two periods that overlap on the same car, preparation time and workshop stays included.',
          fr: 'refuse deux périodes qui se chevauchent sur la même voiture, temps de préparation et passages à l’atelier compris.',
        },
      },
      {
        who: { en: 'The contract', fr: 'Le contrat' },
        does: { en: 'is signed on the screen, numbered, and frozen: the database refuses any change after the signature.', fr: 'est signé à l’écran, numéroté, puis figé : la base refuse toute modification après la signature.' },
      },
      {
        who: { en: 'The messages', fr: 'Les messages' },
        does: {
          en: 'are saved with the event that causes them, then sent. Sixteen automatic e-mails, from the confirmation to the reminder.',
          fr: 'sont enregistrés avec l’événement qui les provoque, puis envoyés. Seize e-mails automatiques, de la confirmation au rappel.',
        },
      },
      {
        who: { en: 'The return', fr: 'Le retour' },
        does: {
          en: 'records the mileage, the fuel and any new damage, settles the deposit and opens the car to the next customer.',
          fr: 'note le kilométrage, le carburant et les nouveaux dégâts, règle la caution et rouvre la voiture au client suivant.',
        },
      },
    ],
    decisions: [
      {
        kept: { en: 'One application, cut into modules', fr: 'Une seule application, découpée en modules' },
        instead: { en: 'Microservices', fr: 'Des microservices' },
        why: {
          en: 'Booking a car, blocking its dates and invoicing must succeed or fail together. In one database, that is one transaction.',
          fr: 'Réserver une voiture, bloquer ses dates et facturer doivent réussir ou échouer ensemble. Dans une seule base, c’est une transaction.',
        },
      },
      {
        kept: { en: 'A constraint on the car and the period', fr: 'Une contrainte sur la voiture et la période' },
        instead: { en: 'Checking the calendar in the code before writing', fr: 'Vérifier le calendrier dans le code avant d’écrire' },
        why: {
          en: 'Two requests can both read “free” in the same instant. Even if the code is wrong, the database refuses the second.',
          fr: 'Deux demandes peuvent lire « libre » au même instant. Même si le code se trompe, la base refuse la seconde.',
        },
      },
      {
        kept: { en: 'Agencies isolated by the database', fr: 'Des agences isolées par la base de données' },
        instead: { en: 'A filter in the code alone', fr: 'Un filtre dans le code seulement' },
        why: {
          en: 'One forgotten filter would show another agency’s customers. Row-level security refuses it, and a test proves it with the filter removed.',
          fr: 'Un seul filtre oublié montrerait les clients d’une autre agence. La sécurité par ligne le refuse, et un test le prouve sans le filtre.',
        },
      },
    ],
    setting: {
      en: 'Measured on one laptop (i5-13450HX, 16 GB), with one year of data for three agencies and no network time. These are not production figures.',
      fr: 'Mesuré sur un seul portable (i5-13450HX, 16 Go), avec un an de données pour trois agences et sans temps de réseau. Ce ne sont pas des chiffres de production.',
    },
    measures: [
      { value: { en: '50 of 50', fr: '50 sur 50' }, what: { en: 'rounds of ten customers for one car that ended with one winner', fr: 'tours de dix clients pour une voiture, terminés avec un gagnant' } },
      { value: { en: '3.2 to 3.9 ms', fr: '3,2 à 3,9 ms' }, what: { en: 'to answer half of the requests at 200 per second, 15 to 18 ms for 95% of them', fr: 'pour répondre à la moitié des demandes à 200 par seconde, 15 à 18 ms pour 95 % d’entre elles' } },
      { value: { en: '0 of 9,003', fr: '0 sur 9 003' }, what: { en: 'requests failed in three runs', fr: 'demandes échouées en trois passages' } },
      { value: { en: '580', fr: '580' }, what: { en: 'GPS positions written per second while the pages keep answering', fr: 'positions GPS écrites par seconde pendant que les pages continuent de répondre' } },
      { value: { en: '289', fr: '289' }, what: { en: 'automatic tests, plus 23 journeys in a real browser', fr: 'tests automatiques, plus 23 parcours dans un vrai navigateur' } },
    ],
    limits: [
      { en: 'The agencies and customers are invented and the GPS positions are simulated: no real tracker has been connected yet.', fr: 'Les agences et les clients sont inventés, les positions GPS sont simulées : aucun vrai boîtier n’a encore été branché.' },
      { en: 'Customers pay by bank transfer or at the agency. There is no online card payment.', fr: 'Les clients paient par virement ou à l’agence. Il n’y a pas de paiement en ligne par carte.' },
      { en: 'The contract and the taxes follow the texts found, and still need the eye of a lawyer and an accountant.', fr: 'Le contrat et les taxes suivent les textes trouvés, et attendent encore l’œil d’un juriste et d’un comptable.' },
      { en: 'The signature drawn on the screen is not a certified electronic signature.', fr: 'La signature dessinée à l’écran n’est pas une signature électronique certifiée.' },
    ],
  },
};

export default project;
