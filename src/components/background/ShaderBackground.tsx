import React, { useEffect, useRef, useState } from 'react';
import { usePortfolioUI } from '../../context/portfolioUI';
import { journeyColorsAt } from '../../utils/scroll';

const VERTEX_SHADER = `
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Bespoke multi-octave domain-warped fBM liquid obsidian aurora shader
// Reacts smoothly to cursor gravity, scroll progress, scroll velocity, and theme palette
const FRAGMENT_SHADER = `
precision highp float;

varying vec2 v_uv;

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform float u_velocity;
uniform vec3 u_base;
uniform vec3 u_primary;
uniform vec3 u_secondary;
uniform vec3 u_tertiary;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
    -0.577350269189626,
    0.024390243902439
  );
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * snoise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

  // Subtle gravitational lens distortion around cursor
  vec2 toMouse = p - m;
  float dist = length(toMouse);
  float cursorPull = exp(-dist * 2.4) * 0.16;
  vec2 warpedP = p - toMouse * cursorPull;

  // Drift with time + scroll progression
  float t = u_time * 0.085 + u_scroll * 1.15;
  float velBoost = clamp(u_velocity * 0.03, 0.0, 0.35);

  vec2 q = vec2(
    fbm(warpedP * 1.15 + vec2(t * 0.7, -t * 0.4)),
    fbm(warpedP * 1.15 + vec2(-t * 0.5, t * 0.6) + vec2(4.2, 1.9))
  );

  vec2 r = vec2(
    fbm(warpedP * 1.45 + 1.65 * q + vec2(1.7, 9.2) + 0.35 * t),
    fbm(warpedP * 1.45 + 1.65 * q + vec2(8.3, 2.8) - 0.25 * t)
  );

  float f = fbm(warpedP * 1.25 + 1.4 * r);

  // Luminous silky caustic ribbons
  float ribbon1 = smoothstep(0.08, 0.78, f * 0.5 + 0.5);
  float ribbon2 = smoothstep(0.18, 0.88, length(q) * 0.72);
  float caustic = pow(clamp(1.0 - abs(f), 0.0, 1.0), 3.4);

  // Scroll-coupled color temperature breathing
  float scrollWave = sin(u_scroll * 3.14159 * 1.5) * 0.5 + 0.5;
  vec3 tintA = mix(u_primary, u_tertiary, scrollWave * 0.55);
  vec3 tintB = mix(u_secondary, u_primary, scrollWave * 0.45);

  vec3 col = u_base;
  col += tintA * ribbon1 * (0.48 + velBoost * 0.3);
  col += tintB * ribbon2 * 0.42;
  col += mix(u_tertiary, vec3(0.95, 0.98, 1.0), 0.25) * caustic * 0.16;

  // Soft overhead studio spotlight + cursor luminous bloom
  float topGlow = exp(-length(p - vec2(0.0, 0.48)) * 1.55);
  float mouseBloom = exp(-dist * 2.85);
  col += tintA * topGlow * 0.28;
  col += mix(tintA, tintB, 0.4) * mouseBloom * 0.46;

  // Cinematic edge vignette for razor-sharp text legibility
  float vig = smoothstep(1.38, 0.22, length(p * vec2(0.88, 1.05)));
  col = mix(u_base * 0.72, col, vig);

  // Subtle dithering to prevent dark banding
  float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  col += dither / 255.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const ShaderBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { themeMeta } = usePortfolioUI();
  const [webglReady, setWebglReady] = useState(true);

  // Manual atmosphere still lerps in when set, but journey colour (scroll) always wins per-frame.
  const targetColorsRef = useRef(themeMeta.shaderColors);
  useEffect(() => {
    targetColorsRef.current = themeMeta.shaderColors;
  }, [themeMeta]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl =
      canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }) ||
      (canvas.getContext('experimental-webgl') as WebGLRenderingContext | null);

    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vShader || !fShader) {
      setWebglReady(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setWebglReady(false);
      return;
    }

    gl.attachShader(program, vShader);
    gl.attachShader(program, fShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uVelocity = gl.getUniformLocation(program, 'u_velocity');
    const uBase = gl.getUniformLocation(program, 'u_base');
    const uPrimary = gl.getUniformLocation(program, 'u_primary');
    const uSecondary = gl.getUniformLocation(program, 'u_secondary');
    const uTertiary = gl.getUniformLocation(program, 'u_tertiary');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      // Render shader at slightly softened resolution for silky smoothness & zero GPU heat
      const scale = 0.72 * dpr;
      const w = Math.max(1, Math.floor(window.innerWidth * scale));
      const h = Math.max(1, Math.floor(window.innerHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const mouse = { x: 0.5, y: 0.55, tx: 0.5, ty: 0.55 };
    const scrollState = { current: 0, target: 0, lastY: window.scrollY, velocity: 0 };

    const curColors = {
      base: [...targetColorsRef.current.base] as [number, number, number],
      primary: [...targetColorsRef.current.primary] as [number, number, number],
      secondary: [...targetColorsRef.current.secondary] as [number, number, number],
      tertiary: [...targetColorsRef.current.tertiary] as [number, number, number],
    };

    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const y = window.scrollY;
      scrollState.target = y / maxScroll;
      scrollState.velocity = Math.min(Math.abs(y - scrollState.lastY) * 0.14, 10);
      scrollState.lastY = y;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    const start = performance.now();
    let hidden = document.hidden;

    const onVisibility = () => {
      hidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const lerpColor = (cur: [number, number, number], target: [number, number, number], factor: number) => {
      cur[0] += (target[0] - cur[0]) * factor;
      cur[1] += (target[1] - cur[1]) * factor;
      cur[2] += (target[2] - cur[2]) * factor;
    };

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (hidden) return;

      const elapsed = prefersReducedMotion ? 1.5 : (now - start) * 0.001;

      mouse.x += (mouse.tx - mouse.x) * 0.055;
      mouse.y += (mouse.ty - mouse.y) * 0.055;
      scrollState.current += (scrollState.target - scrollState.current) * 0.08;
      scrollState.velocity *= 0.9;

      // Journey colour: shader hue follows the Ahmedabad→Paderborn scroll arc.
      const journey = journeyColorsAt(scrollState.current);
      const primary: [number, number, number] = [journey.accent[0] / 255, journey.accent[1] / 255, journey.accent[2] / 255];
      const secondary: [number, number, number] = [journey.secondary[0] / 255, journey.secondary[1] / 255, journey.secondary[2] / 255];
      const tertiary: [number, number, number] = [journey.tertiary[0] / 255, journey.tertiary[1] / 255, journey.tertiary[2] / 255];
      lerpColor(curColors.base, journey.base, 0.045);
      lerpColor(curColors.primary, primary, 0.045);
      lerpColor(curColors.secondary, secondary, 0.045);
      lerpColor(curColors.tertiary, tertiary, 0.045);

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uScroll, scrollState.current);
      gl.uniform1f(uVelocity, scrollState.velocity);
      gl.uniform3fv(uBase, curColors.base);
      gl.uniform3fv(uPrimary, curColors.primary);
      gl.uniform3fv(uSecondary, curColors.secondary);
      gl.uniform3fv(uTertiary, curColors.tertiary);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vShader);
      gl.deleteShader(fShader);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Live WebGL fluid aurora shader canvas */}
      {webglReady ? (
        <canvas ref={canvasRef} className="w-full h-full block opacity-95" />
      ) : (
        <div
          className="w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 80% 55% at 50% 0%, rgb(var(--accent-rgb) / 0.22), transparent 70%), radial-gradient(ellipse 65% 50% at 85% 85%, rgb(var(--accent-secondary-rgb) / 0.16), transparent 70%), var(--bg-void)',
          }}
        />
      )}

      {/* Subtle architectural perspective grid */}
      <div className="absolute inset-0 bg-architectural-grid opacity-80" />

      {/* Ambient top horizon hairline */}
      <div
        className="absolute top-0 inset-x-0 h-[1px] opacity-55"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgb(var(--accent-rgb)) 50%, transparent 100%)',
        }}
      />

      {/* Fine analog film grain for tactile studio finish */}
      <div className="absolute inset-0 bg-noise-grain opacity-[0.03] mix-blend-overlay" />
    </div>
  );
};
