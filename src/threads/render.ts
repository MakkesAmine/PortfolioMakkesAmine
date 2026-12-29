/** The graphics card draws the threads: one small table of points goes up, smooth ribbons come out. */
const HEAD = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D points; uniform vec2 page; uniform float ratio;`;
const RIBBON = `${HEAD}
uniform float wide; uniform int first, last, sub; out float side; out float tone; out float half_;
void main() {
  int row = first + gl_InstanceID, k = gl_VertexID / 2, i = min(k / sub, last - 1); float f = float(k - i * sub) / float(sub);
  vec4 b = texelFetch(points, ivec2(i, row), 0), c = texelFetch(points, ivec2(i + 1, row), 0);
  vec4 a = i > 0 ? texelFetch(points, ivec2(i - 1, row), 0) : 2. * b - c, d = i + 2 <= last ? texelFetch(points, ivec2(i + 2, row), 0) : 2. * c - b;
  vec2 p = .5 * (2. * b.xy + (c.xy - a.xy) * f + (2. * a.xy - 5. * b.xy + 4. * c.xy - d.xy) * f * f + (3. * b.xy - a.xy - 3. * c.xy + d.xy) * f * f * f);
  vec2 v = .5 * ((c.xy - a.xy) + 2. * (2. * a.xy - 5. * b.xy + 4. * c.xy - d.xy) * f + 3. * (3. * b.xy - a.xy - 3. * c.xy + d.xy) * f * f);
  if (dot(v, v) < 1e-6) v = c.xy - b.xy + vec2(1e-4, 0.);
  half_ = wide * .5 + 1. / ratio; side = (gl_VertexID & 1) == 0 ? half_ : -half_; tone = mix(b.z, c.z, f);
  p += normalize(vec2(-v.y, v.x)) * side;
  gl_Position = vec4(p.x / page.x * 2. - 1., 1. - p.y / page.y * 2., 0., 1.);
}`;
const PAINT = `
const vec3 GOLD = vec3(1., .847, .29);
vec3 dye(float t) { if (t < -.5) return GOLD; t = clamp(t, 0., 1.) * 3.; vec3 a = vec3(1., .384, .322), b = vec3(1., .588, .29), c = vec3(.408, .816, .667), d = vec3(.376, .745, 1.);
  return t < 1. ? mix(a, b, t) : t < 2. ? mix(b, c, t - 1.) : mix(c, d, t - 2.); }`;
const INK = `${HEAD}${PAINT}
uniform float wide, alpha, thin; uniform bool golden; in float side; in float tone; in float half_; out vec4 color;
void main() {
  float x = abs(side), edge = 1. / ratio;
  if (golden) { // a bright core, a dark border that lifts it off the others, a soft light
    float core = 1. - smoothstep(2.1 - edge, 2.1 + edge, x * thin), border = 1. - smoothstep(4.4, 5.4, x * thin), glow = .2 * exp(-x * x / 34.);
    vec4 under = vec4(vec3(.063, .11, .18) * border * .85, border * .85), light = vec4(GOLD * glow, glow * .6), c = under * (1. - light.a) + light;
    color = (c * (1. - core) + vec4(GOLD, 1.) * core) * alpha; return;
  }
  float cover = clamp((half_ - x) * ratio, 0., 1.) * min(1., wide * ratio), a = (.42 + .36 * (tone < -.5 ? 1. : clamp(tone, 0., 1.))) * cover * alpha;
  color = vec4(dye(tone) * a, a);
}`;
/** Behind the threads: a lattice of points, straight where there is order, warm and disturbed where there is none. */
const FULL = `#version 300 es
void main() { gl_Position = vec4(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1., 0., 1.); }`;
const NIGHT = `${HEAD}
uniform vec4 warm, cool; uniform float time, scroll, mess; out vec4 color;
void main() {
  vec2 p = vec2(gl_FragCoord.x, 0.) / ratio; p.y = page.y - gl_FragCoord.y / ratio; float big = max(page.x, page.y);
  vec2 a = (p - warm.xy) / (big * .34), b = (p - cool.xy) / (big * .42);
  float w = warm.z * exp(-dot(a, a)), c = cool.z * exp(-dot(b, b)), wild = clamp(w * 1.5 + mess, 0., 1.);
  vec3 night = mix(vec3(.046, .08, .135), vec3(.074, .127, .212), p.y / page.y) + vec3(.2, .052, .03) * w * .55 + vec3(.012, .066, .13) * c * .6;
  vec2 q = vec2(p.x, p.y + scroll);
  q += wild * 11. * vec2(sin(q.y * .023 + time * .3) + .6 * sin(q.x * .017 + q.y * .031), cos(q.x * .021 - time * .24) + .6 * sin(q.y * .015 - q.x * .027));
  float spot = 1. - smoothstep(.55, 1.35, length((fract(q / 32.) - .5) * 32.));
  night += spot * mix(vec3(.1, .155, .225), vec3(.26, .115, .075), wild);
  night += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  color = vec4(night, 1.);
}`;
const DOT = `${HEAD}
layout(location = 0) in vec4 spot; out float tone; out float size;
void main() { size = spot.w * 2. + 2.; tone = spot.z; gl_PointSize = size * ratio; gl_Position = vec4(spot.x / page.x * 2. - 1., 1. - spot.y / page.y * 2., 0., 1.); }`;
const ROUND = `${HEAD}${PAINT}
uniform float alpha; in float tone; in float size; out vec4 color;
void main() {
  float d = length(gl_PointCoord - .5) * size, r = size * .5 - 1., a = clamp((r - d) * ratio + .5, 0., 1.);
  if (tone < -1.5) { float hole = clamp((r - 3.6 - d) * ratio + .5, 0., 1.); color = vec4(mix(GOLD, vec3(.055, .095, .16), hole), 1.) * a * alpha; return; } // an open ring
  color = vec4(dye(tone), 1.) * a * alpha;
}`;

export interface Picture {
  W: number;
  scroll: number;
  time: number;
  /** x, y, colour of every point, thread after thread, the golden one last. */
  sheet: Float32Array;
  /** x, y, colour, size of each spot; the first ones are the ends of the threads. */
  spots: number[];
  ends: number;
  endsAlpha: number;
  alpha: number;
  goldAlpha: number;
  golden: boolean;
  mess: number;
  warm: [number, number, number];
  cool: [number, number, number];
}
export interface Painter {
  size(W: number, ratio: number, N: number, M: number, small: boolean): void;
  draw(p: Picture): void;
}

const SUB = 3;

/** Null when the browser cannot draw: the page then works without its threads. */
export function painter(canvas: HTMLCanvasElement): Painter | null {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl || gl.isContextLost()) return null;

  const program = (v: string, f: string) => {
    const p = gl.createProgram(), seen: Record<string, WebGLUniformLocation | null> = {};
    for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return { p, use: () => gl.useProgram(p), at: (name: string) => (seen[name] ??= gl.getUniformLocation(p, name)) };
  };
  const night = program(FULL, NIGHT), ribbon = program(RIBBON, INK), spotter = program(DOT, ROUND);
  if ([night, ribbon, spotter].some(({ p }) => !gl.getProgramParameter(p, gl.LINK_STATUS))) return null;

  const table = gl.createTexture(), bag = gl.createBuffer(), empty = gl.createVertexArray(), spots = gl.createVertexArray();
  gl.bindTexture(gl.TEXTURE_2D, table);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]] as const) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.bindVertexArray(spots);
  gl.bindBuffer(gl.ARRAY_BUFFER, bag);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let ratio = 1, N = 0, M = 0, small = false;
  return {
    size(W, r, n, m, phone) {
      ratio = r; N = n; M = m; small = phone;
      canvas.width = Math.round(W * ratio);
      canvas.height = Math.round(canvas.offsetHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.bindTexture(gl.TEXTURE_2D, table);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, M, N + 1, 0, gl.RGBA, gl.FLOAT, null);
    },
    draw(p) {
      const tall = canvas.height / ratio, strip = 2 * ((M - 1) * SUB + 1);
      gl.bindTexture(gl.TEXTURE_2D, table);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, M, N + 1, gl.RGBA, gl.FLOAT, p.sheet);

      night.use();
      gl.bindVertexArray(empty);
      gl.uniform2f(night.at('page'), p.W, tall);
      gl.uniform1f(night.at('ratio'), ratio);
      gl.uniform1f(night.at('time'), p.time);
      gl.uniform1f(night.at('scroll'), p.scroll);
      gl.uniform1f(night.at('mess'), p.mess);
      gl.uniform4f(night.at('warm'), ...p.warm, 0);
      gl.uniform4f(night.at('cool'), ...p.cool, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      const threads = (first: number, many: number, wide: number, alpha: number, golden: boolean) => {
        ribbon.use();
        gl.bindVertexArray(empty);
        gl.uniform2f(ribbon.at('page'), p.W, tall);
        gl.uniform1f(ribbon.at('ratio'), ratio);
        gl.uniform1i(ribbon.at('last'), M - 1);
        gl.uniform1i(ribbon.at('sub'), SUB);
        gl.uniform1i(ribbon.at('first'), first);
        gl.uniform1f(ribbon.at('wide'), wide);
        gl.uniform1f(ribbon.at('alpha'), alpha);
        gl.uniform1f(ribbon.at('thin'), small ? 1.4 : 1);
        gl.uniform1i(ribbon.at('golden'), golden ? 1 : 0);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, strip, many);
      };
      const points = (from: number, many: number, alpha: number) => {
        if (many < 1) return;
        spotter.use();
        gl.bindVertexArray(spots);
        gl.uniform2f(spotter.at('page'), p.W, tall);
        gl.uniform1f(spotter.at('ratio'), ratio);
        gl.uniform1f(spotter.at('alpha'), alpha);
        gl.drawArrays(gl.POINTS, from, many);
      };
      threads(0, N, small ? 1.15 : 1.35, p.alpha, false);
      gl.bindBuffer(gl.ARRAY_BUFFER, bag);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(p.spots), gl.DYNAMIC_DRAW);
      points(0, p.ends, p.endsAlpha);
      if (p.golden) threads(N, 1, 34, p.goldAlpha, true);
      points(p.ends, p.spots.length / 4 - p.ends, p.goldAlpha);
    },
  };
}
