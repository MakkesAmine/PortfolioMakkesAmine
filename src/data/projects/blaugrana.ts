import type { Project } from '../types';

const project: Project = {
  slug: 'blaugrana',
  name: 'Blaugrana',
  order: 1,
  roles: ['full_stack', 'devops'],
  scene: 'stadium',
  about: { en: 'Stadium ticketing in 3D', fr: 'Billetterie d’un stade en 3D' },
  proof: { en: '500 buyers, 20 seats, 20 winners', fr: '500 acheteurs, 20 places, 20 gagnants' },
  lede: { en: 'Stadium ticketing where you choose your seat in 3D.', fr: 'Une billetterie de stade où l’on choisit sa place en 3D.' },
  problem: {
    en: 'When a big sale opens, thousands of people want the same seats at the same second.',
    fr: 'Quand une grande vente ouvre, des milliers de personnes veulent les mêmes places à la même seconde.',
  },
  claim: {
    before: { en: '500 buyers rush for 20 seats.', fr: '500 acheteurs se jettent sur 20 places.' },
    gold: { en: '20 winners', fr: '20 gagnants' },
    after: { en: 'Fifty times out of fifty.', fr: 'Cinquante fois sur cinquante.' },
  },
  how: {
    en: 'Redis holds the seat, PostgreSQL makes a double sale impossible, Kafka delivers the ticket.',
    fr: 'Redis réserve la place, PostgreSQL rend la double vente impossible, Kafka livre le billet.',
  },
  stack: 'Java 25, Spring WebFlux, Redis, Kafka, PostgreSQL, React, Three.js, Kubernetes',
  tools: ['Java', 'TypeScript', 'Spring Boot', 'React', 'Three.js', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus, Grafana'],
  note: { en: 'Unofficial personal project, synthetic data.', fr: 'Projet personnel non officiel, données synthétiques.' },
  caption: {
    en: 'Each thread is a row of the stadium. The golden one leads to the twenty seats, each sold once.',
    fr: 'Chaque fil est un rang du stade. Le fil doré mène aux vingt places, vendues une seule fois chacune.',
  },
  code: 'https://github.com/MakkesAmine/Blaugrana',
  shots: [
    { image: 'blaugrana/stadium', text: { en: 'Choosing a seat in 3D, held while you pay', fr: 'Le choix d’une place en 3D, gardée le temps de payer' } },
    { image: 'blaugrana/seat-view', text: { en: 'The view from that seat', fr: 'La vue depuis cette place' } },
    { image: 'blaugrana/tickets', text: { en: 'The tickets and their QR codes', fr: 'Les billets et leurs QR codes' } },
    { image: 'blaugrana/outside', text: { en: 'The stadium from the plaza, built in code', fr: 'Le stade vu de l’esplanade, construit en code' } },
    { image: 'blaugrana/matches', text: { en: 'The season: a waiting room opens for big matches', fr: 'La saison : une salle d’attente s’ouvre pour les grands matchs' } },
    { image: 'blaugrana/gate', text: { en: 'At the gate, a ticket lets one person in', fr: 'Au portique, un billet fait entrer une personne' } },
    { image: 'blaugrana/loyalty', text: { en: 'Loyalty: levels, gifts and twelve months of purchases', fr: 'La fidélité : niveaux, cadeaux et douze mois d’achats' } },
    { image: 'blaugrana/grafana-kubernetes', text: { en: 'The load tests seen from Grafana, failures included', fr: 'Les tests de charge vus dans Grafana, pannes comprises' } },
  ],
  study: {
    summary: {
      en: 'How Blaugrana sells 104,123 seats in 3D without selling one twice: Redis holds, a unique index in PostgreSQL, Kafka, and what was measured.',
      fr: 'Comment Blaugrana vend 104 123 places en 3D sans jamais vendre la même deux fois : Redis, un index unique dans PostgreSQL, Kafka, et ce qui a été mesuré.',
    },
    problem: [
      {
        en: 'A ticket sale is quiet for weeks, then everyone arrives in the same second. Two people click the same seat, a payment takes thirty seconds, a server stops in the middle.',
        fr: 'Une billetterie dort pendant des semaines, puis tout le monde arrive à la même seconde. Deux personnes cliquent sur la même place, un paiement prend trente secondes, un serveur s’arrête au milieu.',
      },
      {
        en: 'The rule never changes: one seat, one owner. And the buyer has to see where the seat is before paying for it.',
        fr: 'La règle ne change jamais : une place, un propriétaire. Et l’acheteur doit voir où est la place avant de la payer.',
      },
    ],
    path: [
      {
        who: { en: 'The browser', fr: 'Le navigateur' },
        does: {
          en: 'draws 104,123 seats in 3D and finds the one under the pointer by arithmetic, in 0.05 to 0.08 ms.',
          fr: 'dessine 104 123 sièges en 3D et trouve celui sous la souris par un calcul, en 0,05 à 0,08 ms.',
        },
      },
      {
        who: 'Redis',
        does: {
          en: 'holds the seat in one indivisible step. Of two people who click together, one gets it and the other knows at once.',
          fr: 'réserve la place en une seule étape indivisible. De deux personnes qui cliquent ensemble, l’une l’obtient et l’autre le sait tout de suite.',
        },
      },
      {
        who: 'PostgreSQL',
        does: {
          en: 'writes the order. A unique index on live tickets refuses a second sale of the same seat, even when Redis is wrong.',
          fr: 'écrit la commande. Un index unique sur les billets valides refuse de vendre deux fois la même place, même quand Redis se trompe.',
        },
      },
      {
        who: { en: 'The payment', fr: 'Le paiement' },
        does: {
          en: 'answers with a signed message, processed once however many times it arrives. The bank is simulated.',
          fr: 'répond par un message signé, traité une seule fois même s’il arrive plusieurs fois. La banque est simulée.',
        },
      },
      {
        who: 'Kafka',
        does: {
          en: 'carries the sale to the service that signs the QR code. The event is saved with the order, so a failure delays a ticket and never loses it.',
          fr: 'porte la vente au service qui signe le QR code. L’événement est enregistré avec la commande : une panne retarde un billet, elle ne le perd pas.',
        },
      },
      {
        who: { en: 'The gate', fr: 'Le portique' },
        does: {
          en: 'checks the signature and marks the ticket used. Read by 50 gates at the same instant, it opens one.',
          fr: 'vérifie la signature et marque le billet utilisé. Lu par 50 portiques au même instant, il en ouvre un.',
        },
      },
    ],
    decisions: [
      {
        kept: { en: 'The database has the last word', fr: 'La base de données a le dernier mot' },
        instead: { en: 'Trusting the lock in Redis alone', fr: 'Faire confiance au seul verrou de Redis' },
        why: {
          en: 'Redis was removed for ten seconds during a sale and came back empty. PostgreSQL refused 53 double sales.',
          fr: 'Redis a été coupé dix secondes pendant une vente et est revenu vide. PostgreSQL a refusé 53 doubles ventes.',
        },
      },
      {
        kept: { en: 'Computing the seat under the pointer', fr: 'Calculer la place sous la souris' },
        instead: { en: 'Testing the seats one by one with a ray', fr: 'Tester les sièges un par un avec un rayon' },
        why: { en: '0.05 to 0.08 ms instead of 6 to 11 ms: the map follows the hand.', fr: '0,05 à 0,08 ms au lieu de 6 à 11 ms : le plan suit la main.' },
      },
      {
        kept: { en: 'Accounts inside the application', fr: 'Des comptes dans l’application' },
        instead: { en: 'Keycloak, a separate identity server', fr: 'Keycloak, un serveur d’identité à part' },
        why: {
          en: 'About 500 MB of memory for a need covered by short tokens renewed in rotation. The door stays open: the API follows the OAuth 2 standard.',
          fr: 'Environ 500 Mo de mémoire pour un besoin couvert par des jetons courts, renouvelés à chaque usage. La porte reste ouverte : l’API suit le standard OAuth 2.',
        },
      },
    ],
    setting: {
      en: 'Measured on one laptop (i5-13450HX, 16 GB) that ran the servers and the buyers together. These are not production figures.',
      fr: 'Mesuré sur un seul portable (i5-13450HX, 16 Go) qui faisait tourner les serveurs et les acheteurs ensemble. Ce ne sont pas des chiffres de production.',
    },
    measures: [
      { value: { en: '50 of 50', fr: '50 sur 50' }, what: { en: 'rounds of 500 buyers for 20 seats that ended with exactly 20 winners', fr: 'tours de 500 acheteurs pour 20 places, terminés avec exactement 20 gagnants' } },
      { value: { en: '0', fr: '0' }, what: { en: 'seats sold twice in 26 load runs', fr: 'place vendue deux fois en 26 passages de charge' } },
      { value: { en: '3.7 ms', fr: '3,7 ms' }, what: { en: 'to hold a seat during a rush, for 95% of requests', fr: 'pour réserver une place pendant une ruée, pour 95 % des demandes' } },
      { value: { en: '162 to 186 ms', fr: '162 à 186 ms' }, what: { en: 'to show a sold seat to 5,000 people watching the same match', fr: 'pour montrer une place vendue à 5 000 personnes qui regardent le même match' } },
      { value: { en: '0', fr: '0' }, what: { en: 'failed requests while Kubernetes replaced a server during a sale', fr: 'demande échouée pendant que Kubernetes remplaçait un serveur en pleine vente' } },
    ],
    limits: [
      { en: 'The bank is simulated, and prices, supporters and sales are synthetic.', fr: 'La banque est simulée ; les prix, les supporters et les ventes sont synthétiques.' },
      {
        en: 'In the waiting room, 12 to 158 answers per run said “try again”. The cause is not found yet.',
        fr: 'Dans la salle d’attente, 12 à 158 réponses par passage disaient « réessayez ». La cause n’est pas encore trouvée.',
      },
      {
        en: 'On Kubernetes, Redis and Kafka run as single copies on a test cluster: a demonstration, not a production setup.',
        fr: 'Sur Kubernetes, Redis et Kafka tournent en un seul exemplaire sur un cluster d’essai : une démonstration, pas une installation de production.',
      },
      { en: 'A gate without network checks the signature only, not whether the ticket was already used.', fr: 'Un portique sans réseau vérifie seulement la signature, pas si le billet a déjà servi.' },
    ],
  },
};

export default project;
