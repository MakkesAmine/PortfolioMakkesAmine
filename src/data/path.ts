import type { Stop, Text } from './types';

export const PATH: Stop[] = [
  { time: { en: '2020 to 2023', fr: '2020 à 2023' }, title: 'ISSAT Mahdia', text: { en: 'Preparatory cycle, mathematics and physics', fr: 'Cycle préparatoire, mathématiques et physique' } },
  { time: { en: '2023 to November 2026', fr: '2023 à novembre 2026' }, title: 'ESPRIT', text: { en: 'Engineering cycle, data science and AI', fr: 'Cycle d’ingénieur, data science et IA' } },
  { time: { en: 'Summer 2024', fr: 'Été 2024' }, title: 'Fortis-Soft', kind: 'stage', text: { en: 'Internship: Odoo module for car rental', fr: 'Stage : module Odoo de location de voitures' } },
  {
    time: { en: 'Summer 2025', fr: 'Été 2025' },
    title: 'Digital Power Consulting',
    kind: 'stage',
    text: { en: 'Internship: fake news detection, evaluation of language models', fr: 'Stage : détection de fausses nouvelles, évaluation de modèles de langue' },
  },
  {
    time: { en: 'February to August 2026', fr: 'Février à août 2026' },
    title: 'VERMEG',
    kind: 'stage',
    text: { en: 'Final-year project: Solife AI', fr: 'Projet de fin d’études : Solife AI' },
  },
  { time: { en: '25 November 2026', fr: '25 novembre 2026' }, title: { en: 'Engineering degree', fr: 'Diplôme d’ingénieur' }, kind: 'now', text: { en: 'ESPRIT, end of the cycle', fr: 'ESPRIT, fin du cycle' } },
  {
    time: { en: 'Next', fr: 'Et après' },
    title: { en: 'Next chapter', fr: 'Prochain chapitre' },
    kind: 'next',
    text: { en: 'A first position in full-stack, AI or data, in Tunis, abroad or remote', fr: 'Un premier poste en full-stack, IA ou data, à Tunis, à l’étranger ou à distance' },
  },
];

/** Named exactly as on the badges. */
export const BADGES: string[] = ['AWS Academy Graduate — Cloud Foundations (Training Badge)', 'Hashgraph Developer Course, The Hashgraph Association'];

export const LANGUAGES: Text = { en: 'Arabic (native), French and English (B2)', fr: 'Arabe (langue maternelle), français et anglais (B2)' };
