export interface Box { x: number; y: number; w: number; h: number; cx: number; cy: number }

/** What every figure needs to know about the screen. */
export interface View {
  W: number;
  H: number;
  /** Number of threads, and of points on each. */
  N: number;
  M: number;
  phone: boolean;
  /** Seconds of movement since the page opened. */
  time: number;
  /** From 0 to 1 while the threads arrive on the first screen. */
  intro: number;
  scroll: number;
}

export interface Row extends Box { out: boolean; dim: number }
export interface Stop extends Box { small: boolean }
export interface Link { from: Box; to: Box; tool: number; rank: number; many: number }
/** x and y are parts of the screen, then a strength: first the disorder (warm), then the order (cool). */
export type Light = [number, number, number, number, number, number];

export interface Scene {
  name: string;
  kind: Kind;
  sec: Box;
  fig: Box;
  /** The figure quoted in the text: the golden thread starts there. */
  chip: Box;
  /** Right edge of the text beside the figure. */
  edge: number;
  flip: boolean;
  tag: Box;
  query: Box;
  rows: Row[];
  stops: Stop[];
  links: Link[];
  parts: Record<string, Box>;
  /** The row, or the tool, under the pointer. */
  lit: number;
  /** Where the page must be for this figure to be in order, and for how long. */
  at: number;
  hold: number;
  kept?: Float32Array | undefined;
}

export type Mark = (x: number, y: number, tone: number, size: number) => void;
/** A golden point, and the same one left open. */
export const GOLD = -1;
export const RING = -2;

/** One figure of the page. shape and gold answer through put(). */
export interface Kind {
  /** Moves even when nobody touches it. The others are computed once per layout. */
  live?: boolean;
  /** A small point at the end of every thread. */
  ends?: boolean;
  light: Light | ((v: View, s: Scene) => Light);
  shape(v: View, s: Scene, n: number, u: number): void;
  gold(v: View, s: Scene, u: number): void;
  /** Golden points. Without it, one at the end of the golden thread. */
  marks?(v: View, s: Scene, add: Mark): void;
  /** Reads the page, once per layout. */
  measure?(s: Scene, el: HTMLElement, box: (el: Element) => Box): void;
}
