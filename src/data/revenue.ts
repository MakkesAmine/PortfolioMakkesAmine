import type { Text } from './types';

/** A real result of the agent on the Olist dataset: revenue of the first ten categories. */
export const REVENUE: { name: Text; value: number }[] = [
  { name: { en: 'health and beauty', fr: 'santé et beauté' }, value: 1258681.34 },
  { name: { en: 'watches and gifts', fr: 'montres et cadeaux' }, value: 1205005.68 },
  { name: { en: 'bed, bath, table', fr: 'lit, bain, table' }, value: 1036988.68 },
  { name: { en: 'sports, leisure', fr: 'sport et loisirs' }, value: 988048.97 },
  { name: { en: 'computer accessories', fr: 'accessoires informatiques' }, value: 911954.32 },
  { name: { en: 'furniture, decor', fr: 'meubles, décoration' }, value: 729762.49 },
  { name: { en: 'cool stuff', fr: 'objets insolites' }, value: 635290.85 },
  { name: { en: 'housewares', fr: 'articles ménagers' }, value: 632248.66 },
  { name: { en: 'auto', fr: 'auto' }, value: 592720.11 },
  { name: { en: 'garden tools', fr: 'outils de jardin' }, value: 485256.46 },
];
/** The bar whose figure is quoted in the text. */
export const HIT = 5;
