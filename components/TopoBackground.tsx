"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const SIMPLEX_3D_GLSL = `
// Ashima webgl-noise — simplex 3D noise
vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0/289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x*34.0)+1.0)*x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0/6.0, 1.0/3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}
`;

const VERT = `
varying vec2 vUv;
void main(){
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vUv = uv;
}
`;

const NOISE_FRAG = `
varying vec2 vUv;
uniform float uAspect, uTime, uMousePace, uReveal;
uniform vec2 uMouseCoords;
uniform float SCALE, SPEED, DISTORT_SCALE, DISTORT_INTENSITY, NOISE_DETAIL;
uniform float CURSOR_INTENSITY, CURSOR_SCALE, CURSOR_BOUNCE, REVEAL_SIZE;

${SIMPLEX_3D_GLSL}

void main(){
  vec2 uv = vUv;
  uv.x *= uAspect;
  uv.y += (REVEAL_SIZE + REVEAL_SIZE/3.0) * (1.0 - uReveal);
  uv.y /= 1.0 + REVEAL_SIZE * (1.0 - uReveal);

  vec2 mouse = uMouseCoords * 0.5 + 0.5;
  mouse.x *= uAspect;
  float cursor = 1.0 - distance(mouse, uv) * CURSOR_SCALE;
  cursor *= uMousePace;
  cursor = clamp(cursor, CURSOR_BOUNCE, 1.0);

  float noiseDistort = 0.5 + snoise(vec3(uv.x * DISTORT_SCALE, uv.y * DISTORT_SCALE, uTime * SPEED * 0.1)) * 0.5;
  float noiseFinal = 0.5 + snoise(vec3(
    (uv.x + cursor * CURSOR_INTENSITY + noiseDistort * DISTORT_INTENSITY) * SCALE,
    (uv.y + cursor * CURSOR_INTENSITY + noiseDistort * DISTORT_INTENSITY) * SCALE,
    uTime * SPEED
  )) * 0.5;
  noiseFinal *= NOISE_DETAIL;
  noiseFinal = fract(noiseFinal);
  float noiseBase = step(0.5, noiseFinal);
  gl_FragColor = vec4(noiseBase, noiseFinal, 0.0, 1.0);
}
`;

const COMPOSITE_FRAG = `
varying vec2 vUv;
uniform float uReveal, THICKNESS;
uniform sampler2D tBackgroundNoise;
uniform bool OUTLINE;
uniform vec3 COLOR_BACKGROUND, COLOR_FOREGROUND;
void main(){
  vec4 c = texture2D(tBackgroundNoise, vUv);
  float base = c.r;
  vec3 bg = mix(COLOR_BACKGROUND, mix(COLOR_BACKGROUND, COLOR_FOREGROUND, uReveal), base);
  if(OUTLINE){
    float r = texture2D(tBackgroundNoise, vUv + vec2(THICKNESS, 0.0)).r;
    float l = texture2D(tBackgroundNoise, vUv + vec2(-THICKNESS, 0.0)).r;
    float u = texture2D(tBackgroundNoise, vUv + vec2(0.0, THICKNESS)).r;
    float d = texture2D(tBackgroundNoise, vUv + vec2(0.0, -THICKNESS)).r;
    float edge = (r != base || l != base || u != base || d != base) ? 1.0 : 0.0;
    bg = mix(COLOR_BACKGROUND, mix(COLOR_BACKGROUND, COLOR_FOREGROUND, uReveal), edge);
  }
  gl_FragColor = vec4(bg, 1.0);
}
`;

export default function TopoBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.PlaneGeometry(2, 2);

    const noiseUniforms = {
      uAspect: { value: 1 },
      uTime: { value: 0 },
      uMouseCoords: { value: new THREE.Vector2(0, 0) },
      uMousePace: { value: 0 },
      uReveal: { value: 0 },
      SCALE: { value: 1 },
      SPEED: { value: 0.1 },
      DISTORT_SCALE: { value: 1 },
      DISTORT_INTENSITY: { value: 0.5 },
      NOISE_DETAIL: { value: 3 },
      CURSOR_INTENSITY: { value: 0.15 },
      CURSOR_SCALE: { value: 3 },
      CURSOR_BOUNCE: { value: -0.75 },
      REVEAL_SIZE: { value: 25 },
    };

    const noiseMaterial = new THREE.ShaderMaterial({
      uniforms: noiseUniforms,
      vertexShader: VERT,
      fragmentShader: NOISE_FRAG,
    });

    const noiseScene = new THREE.Scene();
    noiseScene.add(new THREE.Mesh(geometry, noiseMaterial));

    let renderTarget = new THREE.WebGLRenderTarget(1, 1, { samples: 1 });

    const compositeUniforms = {
      tBackgroundNoise: { value: renderTarget.texture },
      uReveal: { value: 0 },
      THICKNESS: { value: 0.000005 },
      OUTLINE: { value: true },
      COLOR_BACKGROUND: { value: new THREE.Color("#222222") },
      COLOR_FOREGROUND: { value: new THREE.Color("#808080") },
    };

    const compositeMaterial = new THREE.ShaderMaterial({
      uniforms: compositeUniforms,
      vertexShader: VERT,
      fragmentShader: COMPOSITE_FRAG,
    });

    const compositeScene = new THREE.Scene();
    compositeScene.add(new THREE.Mesh(geometry, compositeMaterial));

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      const dpr = renderer.getPixelRatio();
      renderTarget.setSize(Math.floor(w * dpr), Math.floor(h * dpr));
      noiseUniforms.uAspect.value = w / h;
    };
    resize();
    window.addEventListener("resize", resize);

    const targetMouse = new THREE.Vector2(0, 0);
    const easedMouse = new THREE.Vector2(0, 0);
    let lastMouse = new THREE.Vector2(0, 0);
    let targetPace = 0;
    let easedPace = 0;

    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      targetMouse.set(x, y);
      const dx = x - lastMouse.x;
      const dy = y - lastMouse.y;
      targetPace = Math.min(Math.sqrt(dx * dx + dy * dy), 1);
      lastMouse.set(x, y);
    };
    window.addEventListener("mousemove", onMouseMove);

    const start = performance.now();
    const revealStart = start;
    const revealDuration = 1100;
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

    let raf = 0;
    const tick = () => {
      const now = performance.now();
      const elapsed = (now - start) / 1000;
      noiseUniforms.uTime.value = elapsed;

      const tReveal = Math.min((now - revealStart) / revealDuration, 1);
      const reveal = easeOut(tReveal);
      noiseUniforms.uReveal.value = reveal;
      compositeUniforms.uReveal.value = reveal;

      easedMouse.x += (targetMouse.x - easedMouse.x) * 0.025;
      easedMouse.y += (targetMouse.y - easedMouse.y) * 0.025;
      noiseUniforms.uMouseCoords.value.copy(easedMouse);

      easedPace += (targetPace - easedPace) * 0.01;
      targetPace *= 0.9;
      noiseUniforms.uMousePace.value = easedPace * 4;

      renderer.setRenderTarget(renderTarget);
      renderer.render(noiseScene, camera);
      renderer.setRenderTarget(null);
      renderer.render(compositeScene, camera);

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      geometry.dispose();
      noiseMaterial.dispose();
      compositeMaterial.dispose();
      renderTarget.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
