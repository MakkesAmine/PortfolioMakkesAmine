import type { Lang, Text } from '../data/types';

export const LANGS: Lang[] = ['en', 'fr'];

/** French spacing: no line may start with a colon, a percent sign or the end of a number. */
const french = (s: string) => s.replace(/ ([:;?!%»€])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (?=\d)/g, '$1\u00a0');

export const say = (text: Text | string, lang: Lang): string => {
  if (typeof text === 'string') return text;
  return lang === 'fr' ? french(text.fr) : text.en;
};

/** The address of a page in a language: English at the root, French under /fr/. */
export const link = (lang: Lang, path = '/'): string => (lang === 'fr' ? `/fr${path}` : path);

/** Routes of a page that exists in both languages. */
export const both = <T extends object>(props: T) => LANGS.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { ...props, lang } }));
