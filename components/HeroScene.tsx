"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

const MODEL = "/gl/models/nike-tc-7900/nike_sko_apply_all.gltf";
const HDRI = "/gl/hdri/studio_small_08_1k--light.hdr";

export default function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    camera.position.set(0, 0, 3.4);

    scene.add(new THREE.HemisphereLight(0xffffff, 0x222222, 0.7));
    const key = new THREE.DirectionalLight(0xffffff, 1.4);
    key.position.set(2, 3, 2);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xffffff, 0.5);
    fill.position.set(-2, 1, -1);
    scene.add(fill);

    new RGBELoader().load(HDRI, (tex) => {
      tex.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = tex;
    });

    const shoe = new THREE.Group();
    scene.add(shoe);

    let revealStart = 0;
    new GLTFLoader().load(MODEL, (gltf) => {
      const obj = gltf.scene;
      const box = new THREE.Box3().setFromObject(obj);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      obj.position.sub(center);
      const targetSize = 1.4;
      const scale = targetSize / Math.max(size.x, size.y, size.z);
      obj.scale.setScalar(scale);
      shoe.add(obj);
      revealStart = performance.now();
      setLoaded(true);
    });

    const targetMouse = new THREE.Vector2(0, 0);
    const easedMouse = new THREE.Vector2(0, 0);
    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMouseMove);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const start = performance.now();
    let raf = 0;
    const tick = () => {
      const now = performance.now();
      const t = (now - start) / 1000;
      easedMouse.x += (targetMouse.x - easedMouse.x) * 0.05;
      easedMouse.y += (targetMouse.y - easedMouse.y) * 0.05;

      // Damped wave entrance — high-amplitude rocking that decays into the
      // gentle idle bob over ~4 seconds.
      const sinceReveal = revealStart ? (now - revealStart) / 1000 : 0;
      const waveDamp = Math.exp(-sinceReveal * 0.7);
      const waveY = Math.sin(sinceReveal * 3.0) * 0.22 * waveDamp;
      const waveTilt = Math.sin(sinceReveal * 2.4 + 0.4) * 0.35 * waveDamp;
      const idleBob = Math.sin(t * 1.2) * 0.015 * (1 - waveDamp);

      // Scroll-driven progress — only starts changing the pose after the
      // user has scrolled past 60% of the hero, so the hero pose stays
      // pristine for the full hero view.
      const vh = window.innerHeight || 1;
      const raw = (window.scrollY - vh * 0.6) / (vh * 0.4);
      const p = Math.max(0, Math.min(raw, 1));
      const e = 1 - Math.pow(1 - p, 2);

      // Section 2 pose: shoe centered, tilted near top-down for a hero
      // product layout flanked by short text on either side.
      shoe.rotation.x = -easedMouse.y * 0.18 + e * (Math.PI / 2 - 0.25);
      shoe.rotation.y = Math.PI / 2 + easedMouse.x * 0.4;
      shoe.rotation.z = waveTilt + e * 0.25;
      shoe.position.x = 0;
      shoe.position.y = waveY + idleBob;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", resize);
      ro.disconnect();
      renderer.dispose();
      scene.traverse((o) => {
        if ((o as THREE.Mesh).geometry) (o as THREE.Mesh).geometry.dispose();
        const mat = (o as THREE.Mesh).material as
          | THREE.Material
          | THREE.Material[]
          | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-[5] h-screen w-screen transition-opacity duration-[1200ms] ease-out ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
