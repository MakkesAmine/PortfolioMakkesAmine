export type Lang = 'en' | 'fr';
/** Every sentence of the site exists in both languages: a missing one stops the build. */
export type Text = Record<Lang, string>;
export type Role = 'full_stack' | 'ai' | 'data' | 'devops';

export interface Shot {
  /** Path of the picture under src/assets/projects, without its extension. */
  image: string;
  text: Text;
}

export interface Step {
  who: string | Text;
  does: Text;
}

export interface Decision {
  kept: Text;
  instead: Text;
  why: Text;
}

export interface Measure {
  value: Text;
  what: Text;
  how?: Text;
}

export interface Study {
  /** One sentence for search engines. */
  summary: Text;
  problem: Text[];
  path: Step[];
  decisions: Decision[];
  /** Where and how the figures were taken. */
  setting: Text;
  measures: Measure[];
  limits: Text[];
}

export interface Project {
  slug: string;
  name: string;
  order: number;
  roles: Role[];
  /** The figure drawn by the threads: a file of src/threads/scenes. */
  scene: string;
  flip?: boolean;
  /** The two columns of the list of projects. */
  about: Text;
  proof: Text;
  lede: Text;
  problem: Text;
  /** The sentence around the figure the golden thread starts from. */
  claim: { before: Text; gold: Text; after: Text };
  how: Text;
  stack: string;
  /** Names taken from src/data/tools.ts. */
  tools: string[];
  note?: Text;
  caption: Text;
  live?: string;
  code?: string;
  shots: Shot[];
  study: Study;
}

export interface Stop {
  time: Text;
  title: Text | string;
  text: Text;
  kind?: 'stage' | 'now' | 'next';
}
