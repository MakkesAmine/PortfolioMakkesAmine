import type { Project } from '../types';

const project: Project = {
  slug: 'solife',
  name: 'Solife AI',
  order: 0,
  roles: ['full_stack', 'ai', 'data'],
  scene: 'route',
  flip: true,
  about: { en: 'The medical code an invoice forgot', fr: 'Le code médical qui manque à une facture' },
  proof: { en: 'Right code in the top 5: 74.7%', fr: 'Bon code parmi les 5 proposés : 74,7 %' },
  lede: { en: 'The pathology code a health invoice forgot, suggested then checked.', fr: 'Le code de pathologie qui manque à une facture de santé, suggéré puis vérifié.' },
  problem: {
    en: 'When an invoice does not state the diagnosis, the usual rules cannot decide. This prototype chooses among 350 codes of the medical catalogue.',
    fr: 'Quand une facture ne dit pas le diagnostic, les règles habituelles ne peuvent pas conclure. Ce prototype choisit parmi 350 codes du catalogue médical.',
  },
  claim: {
    before: { en: 'The right code is among the five suggestions for', fr: 'Le bon code est dans les cinq suggestions pour' },
    gold: { en: '74.7% of invoices', fr: '74,7 % des factures' },
    after: { en: 'against 22.9% for a rule on the speciality alone.', fr: 'contre 22,9 % pour une règle sur la spécialité seule.' },
  },
  how: {
    en: 'From the e-mail to the decision: documents read and checked, an assistant that cites its sources, coverage computed by rules. When the model is not sure enough, a person decides.',
    fr: 'De l’e-mail à la décision : pièces lues et contrôlées, assistant qui cite ses sources, couverture calculée par des règles. Quand le modèle n’est pas assez sûr, une personne décide.',
  },
  stack: 'Python, XGBoost, FastAPI, PostgreSQL, pgvector, Gemini, React, TypeScript',
  tools: ['Python', 'TypeScript', 'FastAPI', 'React', 'PostgreSQL', 'pgvector', 'XGBoost', 'Docker'],
  note: {
    en: 'Final-year project at VERMEG. A prototype, not an official Solife module; synthetic invoices, fictitious files.',
    fr: 'Projet de fin d’études chez VERMEG. Prototype, pas un module officiel de Solife ; factures synthétiques, dossiers fictifs.',
  },
  caption: {
    en: 'The 39,200 test invoices, by the place of the right code in the list. Synthetic data.',
    fr: 'Les 39 200 factures de test, selon la place du bon code dans la liste. Données synthétiques.',
  },
  shots: [
    { image: 'solife/suggestions', text: { en: 'Five suggestions for one invoice, with their probability', fr: 'Cinq suggestions pour une facture, avec leur probabilité' } },
    { image: 'solife/dashboard', text: { en: 'The dashboard: document quality and what is blocking', fr: 'Le tableau de bord : qualité des pièces et blocages' } },
    { image: 'solife/assistant', text: { en: 'The assistant answers and cites its source, on a fictitious file', fr: 'L’assistant répond et cite sa source, sur un dossier fictif' } },
    { image: 'solife/flow', text: { en: 'The files at each step, from reception to payment', fr: 'Les dossiers à chaque étape, de la réception au paiement' } },
    { image: 'solife/tasks', text: { en: 'What the machine could not settle becomes a task', fr: 'Ce que la machine n’a pas pu trancher devient une tâche' } },
    { image: 'solife/payments', text: { en: 'The payments, planned then executed', fr: 'Les paiements, planifiés puis exécutés' } },
  ],
  study: {
    summary: {
      en: 'A prototype that reads health insurance files, suggests a missing pathology code and leaves the doubtful cases to a person.',
      fr: 'Un prototype qui lit des dossiers d’assurance santé, suggère un code de pathologie manquant et laisse les cas douteux à une personne.',
    },
    problem: [
      {
        en: 'A health claim arrives by e-mail with its invoice. When the diagnosis is missing, nobody can say if the care is covered.',
        fr: 'Une demande de remboursement arrive par e-mail avec sa facture. Quand le diagnostic manque, personne ne peut dire si le soin est couvert.',
      },
      {
        en: 'A specialist finds the code by experience. The question was: can a model propose a short list, and know when to stay silent?',
        fr: 'Un spécialiste retrouve le code par expérience. La question était : un modèle peut-il proposer une courte liste, et savoir quand se taire ?',
      },
    ],
    path: [
      { who: { en: 'The intake', fr: 'La réception' }, does: { en: 'collects the e-mail and its documents, keeps their origin, and spots duplicates.', fr: 'recueille l’e-mail et ses pièces, garde leur origine et repère les doublons.' } },
      { who: { en: 'The reading', fr: 'La lecture' }, does: { en: 'extracts the invoice lines, then checks that they add up to the total.', fr: 'extrait les lignes de la facture, puis vérifie que leur somme donne le total.' } },
      { who: { en: 'The model', fr: 'Le modèle' }, does: { en: 'ranks 350 codes and keeps five, each with its probability.', fr: 'classe 350 codes et en garde cinq, chacun avec sa probabilité.' } },
      { who: { en: 'The policy', fr: 'La politique' }, does: { en: 'assigns the code alone only when the first one is sure and far ahead of the second.', fr: 'attribue le code sans aide seulement quand le premier est sûr et loin devant le deuxième.' } },
      { who: { en: 'A person', fr: 'Une personne' }, does: { en: 'chooses among the five in every other case. When data is missing, the model abstains.', fr: 'choisit parmi les cinq dans tous les autres cas. Quand il manque des données, le modèle s’abstient.' } },
      { who: { en: 'The coverage', fr: 'La couverture' }, does: { en: 'is computed line by line by rules, never by a model.', fr: 'est calculée ligne par ligne par des règles, jamais par un modèle.' } },
    ],
    decisions: [
      {
        kept: { en: 'Five suggestions and a review', fr: 'Cinq suggestions et une relecture' },
        instead: { en: 'One answer, always applied', fr: 'Une seule réponse, toujours appliquée' },
        why: { en: 'The first code is right for 37.4% of invoices, one of the five for 74.7%. A person sees the difference at a glance.', fr: 'Le premier code est le bon pour 37,4 % des factures, l’un des cinq pour 74,7 %. Une personne voit la différence d’un coup d’œil.' },
      },
      {
        kept: { en: 'A high bar before deciding alone: 0.75', fr: 'Une barre haute avant de décider sans aide : 0,75' },
        instead: { en: 'A lower one, for more automatic cases', fr: 'Une barre plus basse, pour plus de cas automatiques' },
        why: { en: 'On the validation invoices, 0.5 lets more pass alone (36.7% instead of 23.3%) but precision falls from 93.9% to 77.3%.', fr: 'Sur les factures de validation, 0,5 en laisse passer plus toutes seules (36,7 % au lieu de 23,3 %) mais la précision tombe de 93,9 % à 77,3 %.' },
      },
      {
        kept: { en: 'Coverage computed by rules', fr: 'Une couverture calculée par des règles' },
        instead: { en: 'A language model that reads the contract', fr: 'Un modèle de langage qui lit le contrat' },
        why: { en: 'An amount paid to someone must be explained line by line, and give the same result twice.', fr: 'Un montant versé à quelqu’un doit s’expliquer ligne par ligne, et donner deux fois le même résultat.' },
      },
    ],
    setting: { en: 'Measured on 39,200 synthetic invoices kept for the test, among 350 codes.', fr: 'Mesuré sur 39 200 factures synthétiques gardées pour le test, parmi 350 codes.' },
    measures: [
      { value: { en: '74.7%', fr: '74,7 %' }, what: { en: 'of invoices with the right code among five suggestions, against 22.9% for a rule on the speciality', fr: 'des factures avec le bon code parmi cinq suggestions, contre 22,9 % pour une règle sur la spécialité' } },
      { value: { en: '93.5%', fr: '93,5 %' }, what: { en: 'right when the model decides alone, which it does for 23.5% of invoices', fr: 'de bonnes réponses quand le modèle décide sans aide, ce qu’il fait pour 23,5 % des factures' } },
      { value: { en: '492 of 492', fr: '492 sur 492' }, what: { en: 'values found in 80 digital documents; two of 124 misread on 15 clean scans', fr: 'valeurs retrouvées dans 80 documents numériques ; deux sur 124 mal lues sur 15 scans propres' } },
      { value: { en: '731', fr: '731' }, what: { en: 'automatic tests, and a replay of whole files on the real API', fr: 'tests automatiques, et un rejeu de dossiers entiers sur la vraie API' } },
    ],
    limits: [
      { en: 'The model knows 350 codes of ICD-10-CM, not the whole catalogue. With more codes, the choice would be harder.', fr: 'Le modèle connaît 350 codes de l’ICD-10-CM, pas tout le catalogue. Avec plus de codes, le choix serait plus difficile.' },
      { en: 'The invoices are synthetic. The figures say what the model learned from them, not what it would do on real ones.', fr: 'Les factures sont synthétiques. Les chiffres disent ce que le modèle en a appris, pas ce qu’il ferait sur de vraies factures.' },
      { en: 'On badly degraded scans, only 45% of the values are found: a person takes over.', fr: 'Sur des scans très abîmés, seules 45 % des valeurs sont retrouvées : une personne prend le relais.' },
      { en: 'It is a prototype, never connected to real files.', fr: 'C’est un prototype, jamais branché à de vrais dossiers.' },
    ],
  },
};

export default project;
