import type { Project } from '../types';

const project: Project = {
  slug: 'data-analyst-agent',
  name: 'Data Analyst Agent',
  order: 3,
  roles: ['full_stack', 'ai', 'data'],
  scene: 'bars',
  about: { en: 'Ask a database in plain words', fr: 'Interroger une base en langage courant' },
  proof: { en: '47 right out of 100, against 26', fr: '47 bonnes réponses sur 100, contre 26' },
  lede: { en: 'Ask a database a question, in plain English or French.', fr: 'Poser une question à une base de données, en français ou en anglais.' },
  problem: {
    en: 'A model can write SQL that looks right and is wrong, or quote a number that is not in the result.',
    fr: 'Un modèle peut écrire du SQL qui a l’air juste et qui est faux, ou citer un chiffre absent du résultat.',
  },
  claim: {
    before: { en: 'Here, every figure in the answer leads back to its cell. Furniture and decor:', fr: 'Ici, chaque chiffre de la réponse ramène à sa cellule. Meubles et décoration :' },
    gold: { en: '729,762.49', fr: '729 762,49' },
    after: { en: '', fr: '' },
  },
  how: {
    en: '47 right out of 100 questions of the BIRD benchmark, against 26 for a single call to the same model. Four independent locks keep it read-only.',
    fr: '47 bonnes réponses sur 100 questions du banc d’essai BIRD, contre 26 pour un seul appel au même modèle. Quatre verrous indépendants le gardent en lecture seule.',
  },
  stack: 'Python, LangGraph, MCP, FastAPI, PostgreSQL, DuckDB, Next.js',
  tools: ['Python', 'TypeScript', 'FastAPI', 'Next.js', 'PostgreSQL', 'DuckDB', 'LangGraph', 'MCP', 'Docker', 'GitHub Actions'],
  note: { en: 'The demo runs on a free server that sleeps: the first question can take a minute.', fr: 'La démo tourne sur un serveur gratuit qui s’endort : la première question peut prendre une minute.' },
  caption: {
    en: 'A real result of the agent: revenue of the first ten categories of the Olist dataset.',
    fr: 'Un vrai résultat de l’agent : revenu des dix premières catégories du jeu de données Olist.',
  },
  live: 'https://data-analyst-agent-beryl.vercel.app',
  code: 'https://github.com/MakkesAmine/Data-Analyst-Agent',
  shots: [
    { image: 'agent/answer', text: { en: 'Every figure leads to its bar', fr: 'Chaque chiffre mène à sa barre' } },
    { image: 'agent/home', text: { en: 'The first screen, with ready questions', fr: 'Le premier écran, avec des questions prêtes' } },
    { image: 'agent/clarification', text: { en: 'A vague question gets a question back', fr: 'Une question floue reçoit une question' } },
    { image: 'agent/months', text: { en: 'Asked in French, answered in French', fr: 'Question en français, réponse en français' } },
    { image: 'agent/working', text: { en: 'Each step appears while the agent works', fr: 'Chaque étape s’affiche pendant que l’agent travaille' } },
    { image: 'agent/tables', text: { en: 'The tables it may read, and nothing else', fr: 'Les tables qu’il peut lire, et rien d’autre' } },
    { image: 'agent/own-files', text: { en: 'Your own CSV or Excel files, for an hour', fr: 'Vos propres fichiers CSV ou Excel, pendant une heure' } },
  ],
  study: {
    summary: {
      en: 'An agent that answers questions about a database in plain words, read-only by construction, and scores 47 out of 100 on BIRD Mini-Dev against 26 for one model call.',
      fr: 'Un agent qui répond à des questions sur une base en langage courant, en lecture seule par construction, avec 47 sur 100 à BIRD Mini-Dev contre 26 pour un seul appel au modèle.',
    },
    problem: [
      {
        en: 'A language model writes SQL that runs and answers another question. It mixes up two columns, joins on the wrong key, or quotes a total that no row contains.',
        fr: 'Un modèle de langage écrit du SQL qui s’exécute et répond à une autre question. Il confond deux colonnes, joint sur la mauvaise clé, ou cite un total qu’aucune ligne ne contient.',
      },
      {
        en: 'So the work was not to make it talk. It was to make it check, to stop it from writing in the database, and to measure how often it is right.',
        fr: 'Le travail n’était donc pas de le faire parler. C’était de le faire vérifier, de l’empêcher d’écrire dans la base, et de mesurer combien de fois il a raison.',
      },
    ],
    path: [
      { who: { en: 'Understand', fr: 'Comprendre' }, does: { en: 'reads the question. If it has two meanings, the agent asks which one instead of guessing.', fr: 'lit la question. Si elle a deux sens, l’agent demande lequel au lieu de deviner.' } },
      { who: { en: 'Choose', fr: 'Choisir' }, does: { en: 'picks the useful tables, and may look at a few real values before writing.', fr: 'retient les tables utiles, et peut regarder quelques vraies valeurs avant d’écrire.' } },
      { who: { en: 'Write', fr: 'Écrire' }, does: { en: 'writes one SQL query.', fr: 'écrit une requête SQL.' } },
      {
        who: { en: 'Guard', fr: 'Garder' },
        does: {
          en: 'refuses anything that is not a single read. The query then runs under a read-only role, in a read-only transaction, for 15 seconds at most.',
          fr: 'refuse tout ce qui n’est pas une simple lecture. La requête s’exécute ensuite avec un rôle en lecture seule, dans une transaction en lecture seule, pendant 15 secondes au plus.',
        },
      },
      { who: { en: 'Correct', fr: 'Corriger' }, does: { en: 'reads the error and tries again, twice at most. After that, the agent says it failed and shows why.', fr: 'lit l’erreur et réessaie, deux fois au plus. Ensuite, l’agent dit qu’il a échoué et montre pourquoi.' } },
      {
        who: { en: 'Explain', fr: 'Expliquer' },
        does: {
          en: 'answers with a chart and a text. Code compares every number with the result, and removes a sentence that quotes one that is not there.',
          fr: 'répond avec un graphique et un texte. Du code compare chaque nombre au résultat, et retire la phrase qui en cite un absent.',
        },
      },
    ],
    decisions: [
      {
        kept: { en: 'Fixed steps, with a bounded loop', fr: 'Des étapes fixes, avec une boucle bornée' },
        instead: { en: 'A free agent that picks its own tools', fr: 'Un agent libre qui choisit ses outils' },
        why: { en: 'Small local models call tools badly, and a free agent is hard to test and to stop. Each step here has its own tests.', fr: 'Les petits modèles locaux appellent mal les outils, et un agent libre est difficile à tester et à arrêter. Ici, chaque étape a ses tests.' },
      },
      {
        kept: { en: 'A single call kept as the opponent', fr: 'Un seul appel gardé comme adversaire' },
        instead: { en: 'Publishing the agent’s score alone', fr: 'Publier le score de l’agent tout seul' },
        why: { en: 'Same questions, same model: the difference shows what the agent adds, and a paired test says whether it is luck.', fr: 'Mêmes questions, même modèle : l’écart montre ce que l’agent apporte, et un test apparié dit si c’est de la chance.' },
      },
      {
        kept: { en: 'Four locks that do not trust each other', fr: 'Quatre verrous qui ne se font pas confiance' },
        instead: { en: 'Asking the model to be careful', fr: 'Demander au modèle de faire attention' },
        why: { en: 'A prompt is not a permission. Each lock stops a write even if the three others miss it.', fr: 'Une consigne n’est pas un droit d’accès. Chaque verrou arrête une écriture même si les trois autres la laissent passer.' },
      },
    ],
    setting: {
      en: '100 questions drawn from BIRD Mini-Dev (2026 update, PostgreSQL), 91 of them labelled challenging. These scores cannot be compared with those published on the original set.',
      fr: '100 questions tirées de BIRD Mini-Dev (mise à jour 2026, PostgreSQL), dont 91 classées difficiles. Ces scores ne se comparent pas à ceux publiés sur le jeu d’origine.',
    },
    measures: [
      { value: { en: '47 against 26', fr: '47 contre 26' }, what: { en: 'right answers out of 100 with gpt-oss-120b, agent against single call (p = 0.0005)', fr: 'bonnes réponses sur 100 avec gpt-oss-120b, l’agent contre un seul appel (p = 0,0005)' } },
      { value: { en: '12 against 4', fr: '12 contre 4' }, what: { en: 'with a small 4B model on a laptop (p = 0.021)', fr: 'avec un petit modèle de 4 milliards de paramètres sur un portable (p = 0,021)' } },
      { value: { en: '24 of 24', fr: '24 sur 24' }, what: { en: 'on a French set written for the project, traps and off-topic questions included; 21 with the small model', fr: 'sur un jeu français écrit pour le projet, pièges et hors sujet compris ; 21 avec le petit modèle' } },
      { value: { en: '50', fr: '50' }, what: { en: 'wrong answers read one by one: the first cause is picking the wrong table or column (14)', fr: 'réponses fausses lues une par une : la première cause est le choix de la mauvaise table ou colonne (14)' } },
    ],
    limits: [
      { en: 'More than half of the hard questions still get a wrong answer. Read the SQL before trusting a result.', fr: 'Plus de la moitié des questions difficiles reçoivent encore une réponse fausse. Lisez le SQL avant de vous fier à un résultat.' },
      { en: 'On 100 questions, a score of 47 is known to about 10 points either way.', fr: 'Sur 100 questions, un score de 47 est connu à environ 10 points près.' },
      { en: 'The French set is small, and written by the author of the agent.', fr: 'Le jeu français est petit, et écrit par l’auteur de l’agent.' },
      { en: 'The online demo allows a few questions a day.', fr: 'La démo en ligne autorise quelques questions par jour.' },
    ],
  },
};

export default project;
