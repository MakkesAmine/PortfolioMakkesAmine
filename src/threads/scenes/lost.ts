import { goldWave, mix, put, seed, smooth, wave } from '../math';
import { RING, type Kind } from '../types';

/** The page that does not exist: nothing to put in order. */
export const lost: Kind = {
  live: true,
  light: [0.75, 0.5, 1, 0.1, 0.2, 0.2],
  shape(v, s, n, u) { const x = -10 + u * (v.W + 20); put(x, s.sec.y + v.H * 0.5 + wave(n, x, v.time, 1.2) * v.H * 0.95, 0.02 + seed(n).c * 0.3); },
  gold(v, s, u) { const x = -10 + u * (s.tag.x - 8), h = v.H * 0.8; put(x, mix(s.tag.cy + goldWave(x, v.time, 1.4) * h, s.tag.cy, smooth(s.tag.x - v.W * 0.2, s.tag.x - 20, x))); },
  marks(_v, s, add) { add(s.tag.x - 18, s.tag.cy, RING, 10); },
};
