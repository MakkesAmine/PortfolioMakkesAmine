import type { Project } from '../types';

const project: Project = {
  slug: 'gethired',
  name: 'GetHired',
  order: 4,
  roles: ['full_stack', 'ai', 'data'],
  scene: 'match',
  flip: true,
  about: { en: 'A CV scored, explained, matched', fr: 'Un CV noté, expliqué, comparé' },
  proof: { en: 'Exact F1 of 0.57, against 0.18', fr: 'F1 exact de 0,57, contre 0,18' },
  lede: { en: 'A CV scored, explained and matched with a job offer.', fr: 'Un CV noté, expliqué et comparé à une offre.' },
  problem: {
    en: 'A CV says one thing, an offer asks for another, and a rejection explains nothing.',
    fr: 'Un CV dit une chose, une offre en demande une autre, et un refus n’explique rien.',
  },
  claim: {
    before: { en: 'This CV covers', fr: 'Ce CV couvre' },
    gold: { en: '6 of the 9 skills', fr: '6 des 9 compétences' },
    after: { en: 'the offer asks for. The other three stop short.', fr: 'demandées. Les trois autres s’arrêtent en route.' },
  },
  how: {
    en: 'The score comes from written rules, the skills from a model trained for the project: exact F1 of 0.57 against 0.18 for a dictionary. The language model only writes, and code checks what it writes.',
    fr: 'La note vient de règles écrites, les compétences d’un modèle entraîné pour le projet : F1 exact de 0,57 contre 0,18 pour un dictionnaire. Le modèle de langage ne fait qu’écrire, et du code vérifie ce qu’il écrit.',
  },
  stack: 'Python, PyTorch, ONNX Runtime, LangGraph, FastAPI, PostgreSQL, Next.js',
  tools: ['Python', 'TypeScript', 'FastAPI', 'Next.js', 'PostgreSQL', 'Redis', 'LangGraph', 'PyTorch', 'ONNX Runtime', 'Docker'],
  note: { en: 'The demo runs on a free server that sleeps: it can take two minutes to wake up.', fr: 'La démo tourne sur un serveur gratuit qui s’endort : le réveil peut prendre deux minutes.' },
  caption: {
    en: 'The sample CV on the left, the nine skills of the offer on the right. In red, what is missing.',
    fr: 'À gauche le CV d’exemple, à droite les neuf compétences de l’offre. En rouge, ce qui manque.',
  },
  live: 'https://get-hired-flame.vercel.app',
  code: 'https://github.com/MakkesAmine/GetHired',
  shots: [
    { image: 'gethired/match', text: { en: 'The match with an offer, explained', fr: 'La correspondance avec une offre, expliquée' } },
    { image: 'gethired/quiz', text: { en: 'A quiz on the skills in common', fr: 'Un quiz sur les compétences en commun' } },
    { image: 'gethired/editor', text: { en: 'The CV editor, with its score', fr: 'L’éditeur de CV, avec sa note' } },
    { image: 'gethired/home', text: { en: 'The first screen: a CV, no account needed', fr: 'Le premier écran : un CV, sans compte' } },
    { image: 'gethired/letter', text: { en: 'A letter, and the list of what to check in it', fr: 'Une lettre, et la liste de ce qu’il faut y vérifier' } },
    { image: 'gethired/board', text: { en: 'Every application, from sent to offer', fr: 'Chaque candidature, de l’envoi à l’offre' } },
  ],
  study: {
    summary: {
      en: 'How GetHired scores a CV with written rules, finds skills with a model trained for the project, and checks every sentence the language model writes.',
      fr: 'Comment GetHired note un CV avec des règles écrites, trouve les compétences avec un modèle entraîné pour le projet, et vérifie chaque phrase du modèle de langage.',
    },
    problem: [
      {
        en: 'A candidate sends a CV and hears nothing, or a polite no. They do not know if the file was readable, if a skill was missing, or if it was there and badly said.',
        fr: 'Un candidat envoie un CV et ne reçoit rien, ou un non poli. Il ne sait pas si le fichier était lisible, si une compétence manquait, ou si elle était là et mal dite.',
      },
      {
        en: 'Asking a language model for a score does not help: the marks change from one time to the next, and nobody can say why.',
        fr: 'Demander une note à un modèle de langage n’aide pas : la note change d’une fois à l’autre, et personne ne peut dire pourquoi.',
      },
    ],
    path: [
      { who: { en: 'Read', fr: 'Lire' }, does: { en: 'opens the PDF or Word file, and spots hidden text.', fr: 'ouvre le PDF ou le Word, et repère le texte caché.' } },
      { who: { en: 'Mask', fr: 'Masquer' }, does: { en: 'replaces the name, e-mail, phone and address before any text can leave the server.', fr: 'remplace le nom, l’e-mail, le téléphone et l’adresse avant qu’un texte puisse quitter le serveur.' } },
      { who: { en: 'Find', fr: 'Trouver' }, does: { en: 'marks the skills with a model trained for this task (mmBERT).', fr: 'marque les compétences avec un modèle entraîné pour cette tâche (mmBERT).' } },
      { who: { en: 'Link', fr: 'Relier' }, does: { en: 'connects each one to the European list of skills, across French and English.', fr: 'rattache chacune à la liste européenne des compétences, entre le français et l’anglais.' } },
      { who: { en: 'Score', fr: 'Noter' }, does: { en: 'adds points by written rules. Every lost point has a reason and a correction.', fr: 'additionne des points selon des règles écrites. Chaque point perdu a une raison et une correction.' } },
      { who: { en: 'Write', fr: 'Écrire' }, does: { en: 'drafts a letter or a stronger line. Code refuses a figure, a tool or a title the CV does not contain.', fr: 'rédige une lettre ou une ligne plus forte. Du code refuse un chiffre, un outil ou un titre absent du CV.' } },
    ],
    decisions: [
      {
        kept: { en: 'A score made of written rules', fr: 'Une note faite de règles écrites' },
        instead: { en: 'The score of a trained model', fr: 'La note d’un modèle entraîné' },
        why: {
          en: 'On CVs it had never seen, the model ordered two CVs correctly 59.9% of the time, the rules 59.3%. Between two equals, the one that can explain itself wins; the model gives a rank beside it.',
          fr: 'Sur des CV jamais vus, le modèle classait bien deux CV dans 59,9 % des cas, les règles dans 59,3 %. À égalité, celle qui sait s’expliquer l’emporte ; le modèle donne un rang à côté.',
        },
      },
      {
        kept: { en: 'A language model that only writes', fr: 'Un modèle de langage qui ne fait qu’écrire' },
        instead: { en: 'A language model that judges', fr: 'Un modèle de langage qui juge' },
        why: { en: 'Published studies show that its marks vary and that it prefers CVs it has rewritten itself.', fr: 'Des études publiées montrent que ses notes varient et qu’il préfère les CV qu’il a réécrits lui-même.' },
      },
      {
        kept: { en: 'Models reduced to 8 bits, run by ONNX Runtime', fr: 'Des modèles réduits à 8 bits, exécutés par ONNX Runtime' },
        instead: { en: 'PyTorch on the server', fr: 'PyTorch sur le serveur' },
        why: { en: 'About 350 MB of memory instead of 2.6 GB: the API fits on a free server.', fr: 'Environ 350 Mo de mémoire au lieu de 2,6 Go : l’API tient sur un serveur gratuit.' },
      },
    ],
    setting: {
      en: 'Skills: two public sets of hand-annotated English job ads, mean of three runs. Rewriting: ten invented CVs, so read that figure as optimistic.',
      fr: 'Compétences : deux jeux publics d’offres en anglais annotées à la main, moyenne de trois essais. Réécriture : dix CV inventés, donc un chiffre à lire comme optimiste.',
    },
    measures: [
      { value: { en: '0.57 against 0.18', fr: '0,57 contre 0,18' }, what: { en: 'exact F1 to find skills, against a dictionary; 0.79 when each word counts alone', fr: 'de F1 exact pour trouver les compétences, contre un dictionnaire ; 0,79 quand chaque mot compte seul' } },
      { value: { en: '87% against 76%', fr: '87 % contre 76 %' }, what: { en: 'of English skills matched to their French name at the first try, after training', fr: 'des compétences anglaises reliées à leur nom français du premier coup, après entraînement' } },
      { value: { en: '74%', fr: '74 %' }, what: { en: 'of pairs ordered like a person did, by the written rules (chance is 50%); plain text similarity does as well', fr: 'des paires classées comme une personne, par les règles écrites (le hasard fait 50 %) ; la simple ressemblance des textes fait aussi bien' } },
      { value: { en: '53 of 54', fr: '53 sur 54' }, what: { en: 'inventions caught in rewritten lines, for 3 false alarms out of 49', fr: 'inventions repérées dans des lignes réécrites, pour 3 fausses alertes sur 49' } },
    ],
    limits: [
      { en: 'No data says what a good CV is: the score is a set of rules, and it says so.', fr: 'Aucune donnée ne dit ce qu’est un bon CV : la note est un ensemble de règles, et elle le dit.' },
      { en: 'About one quiz question in five was wrong or ambiguous in a first reading. The quiz is a self-test, not a proof.', fr: 'Environ une question de quiz sur cinq était fausse ou ambiguë à la première lecture. Le quiz sert à s’entraîner, pas à prouver.' },
      { en: 'The French measure rests on 40 sentences and one annotator.', fr: 'La mesure en français repose sur 40 phrases et un seul annotateur.' },
      { en: 'The free servers allow a few people a day, not a public.', fr: 'Les serveurs gratuits conviennent à quelques personnes par jour, pas à un public.' },
    ],
  },
};

export default project;
