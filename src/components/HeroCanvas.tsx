"use client";

// Hero backdrop: a slow, procedural research lattice — a faceted core inside a shell of
// connected nodes, built with the open-3d-skills `threejs-scene` recipe (three r169):
// MSAA half-float target -> additive bloom -> tone map + sRGB, plus quality tiers, a
// frame-time watchog, a page-clock scheduler and named camera vantages.
//
// It sits behind hero copy, so everything here is decorative: no pointer capture, no
// OrbitControls, no shadow map, nothing that can steal a click or a frame on a phone.
// three is code-split behind a dynamic import and a WebGL guard; without WebGL the host
// simply stays empty and the page's own glow carries the hero.

import { useEffect, useRef } from "react";

const INK = 0x05070d;
const ACCENT = 0x4f7cff;
const ACCENT_2 = 0x22d3ee;

const TIERS = ["high", "balanced", "fast"] as const;
type Tier = (typeof TIERS)[number];

/** Keeps the horizontal field of view on tall screens so a phone sees the same framing. */
function fitFov(aspect: number, base = 38, baseAspect = 16 / 9) {
  if (aspect >= baseAspect) return base;
  const h = Math.tan((base * Math.PI) / 360) * baseAspect;
  return Math.min((2 * Math.atan(h / aspect) * 180) / Math.PI, 70);
}

/** Feathers the canvas into the page background so the layer never reads as a rectangle. */
const MASK = "radial-gradient(118% 100% at 62% 44%, #000 34%, rgba(0,0,0,0) 82%)";

export function HeroCanvas() {
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let teardown: (() => void) | undefined;

    void (async () => {
      let THREE: typeof import("three");
      let EffectComposer: (typeof import("three/addons/postprocessing/EffectComposer.js"))["EffectComposer"];
      let RenderPass: (typeof import("three/addons/postprocessing/RenderPass.js"))["RenderPass"];
      let UnrealBloomPass: (typeof import("three/addons/postprocessing/UnrealBloomPass.js"))["UnrealBloomPass"];
      let OutputPass: (typeof import("three/addons/postprocessing/OutputPass.js"))["OutputPass"];
      try {
        [THREE, { EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }] = await Promise.all([
          import("three"),
          import("three/addons/postprocessing/EffectComposer.js"),
          import("three/addons/postprocessing/RenderPass.js"),
          import("three/addons/postprocessing/UnrealBloomPass.js"),
          import("three/addons/postprocessing/OutputPass.js"),
        ]);
      } catch {
        return; // chunk failed to load — decorative only, keep the hero as-is
      }
      if (disposed) return;

      const params = new URLSearchParams(window.location.search);
      const RECORD = params.has("record");
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

      // ---- renderer ---------------------------------------------------------------
      const canvas = document.createElement("canvas");
      canvas.className = "block h-full w-full";
      let renderer: import("three").WebGLRenderer | null = null;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: false,
          alpha: false,
          stencil: false,
          preserveDrawingBuffer: RECORD,
          powerPreference: "high-performance",
        });
      } catch {
        renderer = null;
      }
      if (!renderer) return;

      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      host.appendChild(canvas);

      // ---- scene ------------------------------------------------------------------
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(INK);

      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 220);

      scene.add(new THREE.HemisphereLight(0x9fb9ff, 0x05070d, 0.85));
      const key = new THREE.DirectionalLight(0xcfe0ff, 2.1);
      key.position.set(7, 10, 8);
      scene.add(key);
      const rim = new THREE.PointLight(ACCENT_2, 26, 40, 2);
      rim.position.set(-4.5, 2, -5);
      scene.add(rim);

      // deterministic jitter so stills and re-recordings are identical
      let seed = 1337;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      // ---- faceted core + wire cage ------------------------------------------------
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x0b1730,
        emissive: new THREE.Color(ACCENT),
        emissiveIntensity: 1.7,
        roughness: 0.3,
        metalness: 0.55,
        flatShading: true,
      });
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 1), coreMat);
      scene.add(core);

      const cage = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.25, 1),
        new THREE.MeshBasicMaterial({
          color: ACCENT,
          wireframe: true,
          transparent: true,
          opacity: 0.32,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      scene.add(cage);

      // ---- node shell: fibonacci sphere, each node wired to its two nearest peers ----
      const N = 150;
      const nodes: import("three").Vector3[] = [];
      const golden = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const rad = 3.5 + (rnd() - 0.5) * 0.5;
        nodes.push(new THREE.Vector3(Math.cos(golden * i) * r * rad, y * rad, Math.sin(golden * i) * r * rad));
      }

      const shell = new THREE.Group();
      scene.add(shell);

      const dotGeo = new THREE.OctahedronGeometry(0.1, 0);
      const dots = new THREE.InstancedMesh(
        dotGeo,
        new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
        N,
      );
      const tint = new THREE.Color();
      const tintA = new THREE.Color(ACCENT_2);
      const tintB = new THREE.Color(ACCENT);
      for (let i = 0; i < N; i++) dots.setColorAt(i, tint.copy(tintA).lerp(tintB, rnd()));
      if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
      dots.frustumCulled = false;
      shell.add(dots);

      const chordData: number[] = [];
      for (let i = 0; i < N; i++) {
        const best = [-1, -1];
        const bestD = [Infinity, Infinity];
        for (let j = 0; j < N; j++) {
          if (i === j) continue;
          const d = nodes[i].distanceToSquared(nodes[j]);
          if (d < bestD[0]) {
            bestD[1] = bestD[0];
            best[1] = best[0];
            bestD[0] = d;
            best[0] = j;
          } else if (d < bestD[1]) {
            bestD[1] = d;
            best[1] = j;
          }
        }
        for (const j of best) {
          if (j > i) chordData.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
      const chordGeo = new THREE.BufferGeometry();
      chordGeo.setAttribute("position", new THREE.Float32BufferAttribute(chordData, 3));
      const chords = new THREE.LineSegments(
        chordGeo,
        new THREE.LineBasicMaterial({
          color: ACCENT,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      chords.frustumCulled = false;
      shell.add(chords);

      // ---- orbital rings -----------------------------------------------------------
      const rings: import("three").Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(4.15 + i * 0.62, 0.009, 6, 220),
          new THREE.MeshBasicMaterial({
            color: i === 1 ? ACCENT : ACCENT_2,
            transparent: true,
            opacity: 0.55 - i * 0.09,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          }),
        );
        ring.rotation.set(1.35 - i * 0.42, 0.3 + i * 0.55, 0);
        rings.push(ring);
        scene.add(ring);
      }

      // ---- dust --------------------------------------------------------------------
      const DUST = 900;
      const dustPos = new Float32Array(DUST * 3);
      for (let i = 0; i < DUST; i++) {
        const u = rnd() * 2 - 1;
        const th = rnd() * Math.PI * 2;
        const s = Math.sqrt(Math.max(0, 1 - u * u));
        const rad = 7 + rnd() * 18;
        dustPos[i * 3] = Math.cos(th) * s * rad;
        dustPos[i * 3 + 1] = u * rad * 0.72;
        dustPos[i * 3 + 2] = Math.sin(th) * s * rad;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
      const dust = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({
          size: 0.08,
          color: 0x6f8cd0,
          transparent: true,
          opacity: 0.62,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        }),
      );
      dust.frustumCulled = false;
      scene.add(dust);

      // ---- post: MSAA half-float target -> bloom -> tone map + sRGB -----------------
      // (no GTAO: everything that matters is emissive and nothing casts a shadow)
      const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
      const composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.75, 0.78, 0.5);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());

      // ---- named vantages + autonomous framing -------------------------------------
      const VANTAGE = {
        wide: { az: 0.55, el: 0.2, rad: 15.5 },
        corner: { az: 1.02, el: 0.4, rad: 13 },
        low: { az: 0.08, el: -0.14, rad: 12.6 },
        aerial: { az: 0.8, el: 0.76, rad: 19 },
      } as const;
      type ViewName = keyof typeof VANTAGE;
      type Pose = { az: number; el: number; rad: number };

      const startName: ViewName = (params.get("view") as ViewName) in VANTAGE ? (params.get("view") as ViewName) : "wide";
      let cur: Pose = { ...VANTAGE[startName] };
      let flight: { from: Pose; to: Pose; start: number; secs: number } | null = null;
      const lookAt = new THREE.Vector3();

      function flyTo(name: ViewName, secs = 4.2) {
        if (reduced) {
          cur = { ...VANTAGE[name] };
          return;
        }
        flight = { from: { ...cur }, to: { ...VANTAGE[name] }, start: performance.now() / 1000, secs };
      }
      function stepFlight(now: number) {
        if (!flight) return;
        const t = Math.min(1, (now - flight.start) / flight.secs);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // easeInOutCubic
        cur.az = flight.from.az + (flight.to.az - flight.from.az) * e;
        cur.el = flight.from.el + (flight.to.el - flight.from.el) * e + Math.sin(Math.PI * e) * 0.07;
        cur.rad = flight.from.rad + (flight.to.rad - flight.from.rad) * e;
        if (t >= 1) {
          cur = { ...flight.to };
          flight = null;
        }
      }

      let shift = 0;
      function applyPose(t: number) {
        // a gentle sway on top of the vantage so the frame is never completely still
        const az = cur.az + (reduced ? 0 : 0.07 * Math.sin(t * 0.11));
        const el = cur.el + (reduced ? 0 : 0.026 * Math.sin(t * 0.083 + 1.2));
        const rad = cur.rad + (reduced ? 0 : 0.4 * Math.sin(t * 0.06 + 0.4));
        lookAt.set(-shift, 0.1, 0);
        camera.position.set(
          lookAt.x + Math.sin(az) * Math.cos(el) * rad,
          lookAt.y + Math.sin(el) * rad,
          lookAt.z + Math.cos(az) * Math.cos(el) * rad,
        );
        camera.lookAt(lookAt);
      }

      // ---- per-frame world animation ------------------------------------------------
      const matrix = new THREE.Matrix4();
      const quat = new THREE.Quaternion();
      const scale = new THREE.Vector3();
      const node = new THREE.Vector3();

      function updateWorld(t: number) {
        const tt = reduced ? 0 : t;
        shell.rotation.y = tt * 0.055;
        shell.rotation.x = 0.14 * Math.sin(tt * 0.09);
        cage.rotation.y = -tt * 0.12;
        cage.rotation.x = tt * 0.07;
        core.rotation.y = tt * 0.1;
        core.rotation.x = 0.3 * Math.sin(tt * 0.07);
        dust.rotation.y = -tt * 0.018;
        for (let i = 0; i < rings.length; i++) {
          rings[i].rotation.z = tt * (0.05 + i * 0.026) * (i % 2 ? -1 : 1);
        }

        const breath = 1 + (reduced ? 0 : 0.03 * Math.sin(tt * 0.9));
        core.scale.setScalar(breath);
        coreMat.emissiveIntensity = 1.7 + (reduced ? 0 : 0.4 * Math.sin(tt * 0.75));

        for (let i = 0; i < N; i++) {
          const pulse = reduced ? 0.9 : 0.72 + 0.42 * Math.sin(tt * 1.3 + i * 0.7);
          scale.setScalar(pulse);
          node.copy(nodes[i]);
          matrix.compose(node, quat, scale);
          dots.setMatrixAt(i, matrix);
        }
        dots.instanceMatrix.needsUpdate = true;

        bloom.strength = 0.46 + (reduced ? 0 : 0.08 * Math.sin(tt * 0.4));
      }

      // ---- quality tiers; drops one tier by itself if frames run long ----------------
      let pixelRatio = 1;
      let quality: Tier = TIERS.includes(params.get("quality") as Tier)
        ? (params.get("quality") as Tier)
        : (window.devicePixelRatio || 1) > 1.5
          ? "balanced"
          : "high";

      function setQuality(q: Tier) {
        quality = q;
        const dprCap = q === "high" ? 2 : q === "balanced" ? 1.5 : 1;
        pixelRatio = Math.min(window.devicePixelRatio || 1, dprCap);
        resize();
      }

      function resize() {
        const w = Math.max(1, hostRef.current?.clientWidth ?? 1);
        const h = Math.max(1, hostRef.current?.clientHeight ?? 1);
        camera.aspect = w / h;
        camera.fov = fitFov(camera.aspect);
        camera.updateProjectionMatrix();
        renderer!.setPixelRatio(pixelRatio);
        renderer!.setSize(w, h, false);
        composer.setPixelRatio(pixelRatio);
        composer.setSize(w, h);
        // on wide screens the copy sits left: shift the look-at so the lattice lands right
        shift = Math.min(Math.max((camera.aspect - 1.25) * 1.5, 0), 2.2);
        if (reduced) tick();
      }

      const perf = { sum: 0, n: 0, since: 0 };
      function watchFrameTime(dt: number, now: number) {
        if (RECORD || params.has("quality") || dt > 0.25) return; // ignore tab switches
        perf.sum += dt;
        perf.n++;
        if (now - perf.since > 3 && perf.n > 60) {
          if (perf.sum / perf.n > 1 / 40 && quality !== "fast") {
            setQuality(TIERS[TIERS.indexOf(quality) + 1]);
          }
          perf.sum = 0;
          perf.n = 0;
          perf.since = now;
        }
      }

      // ---- page clock: setTimeout drifts against rAF, and breaks frame-exact records --
      const pending: { at: number; fn: () => void }[] = [];
      const later = (secs: number, fn: () => void) => pending.push({ at: performance.now() / 1000 + secs, fn });
      function runPending(now: number) {
        for (let i = pending.length - 1; i >= 0; i--) {
          if (now >= pending[i].at) pending.splice(i, 1)[0].fn();
        }
      }

      const TOUR: ViewName[] = ["corner", "wide", "low", "aerial", "wide"];
      let tourStep = 0;
      function scheduleTour() {
        later(14, () => {
          flyTo(TOUR[tourStep % TOUR.length], 5.5);
          tourStep++;
          scheduleTour();
        });
      }

      // ---- frame loop ---------------------------------------------------------------
      let frames = 0;
      let raf = 0;
      let last = performance.now() / 1000;
      let visible = true;

      function tick() {
        const now = performance.now() / 1000;
        const dt = now - last;
        last = now;
        runPending(now);
        stepFlight(now);
        applyPose(now);
        updateWorld(now);
        composer.render();
        watchFrameTime(dt, now);
        if (++frames === 3) {
          (window as unknown as { __ready?: boolean }).__ready = true;
        }
      }
      function loop() {
        raf = requestAnimationFrame(loop);
        tick();
      }
      function start() {
        if (reduced || raf || !visible || disposed) return;
        last = performance.now() / 1000;
        raf = requestAnimationFrame(loop);
      }
      function stop() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      }

      (window as unknown as { __app?: unknown }).__app = {
        scene,
        camera,
        renderer,
        composer,
        flyTo,
        later,
        setQuality,
        VANTAGE,
      };

      // ---- lifecycle ----------------------------------------------------------------
      const onResize = () => resize();
      let ro: ResizeObserver | undefined;
      if (typeof ResizeObserver !== "undefined") {
        ro = new ResizeObserver(onResize);
        ro.observe(host);
      } else {
        window.addEventListener("resize", onResize);
      }

      let io: IntersectionObserver | undefined;
      if (typeof IntersectionObserver !== "undefined") {
        io = new IntersectionObserver(
          (entries) => {
            visible = entries.some((e) => e.isIntersecting);
            if (visible) start();
            else stop();
          },
          { threshold: 0.01 },
        );
        io.observe(host);
      }

      const onVisibility = () => {
        if (document.hidden) stop();
        else if (visible) start();
      };
      document.addEventListener("visibilitychange", onVisibility);

      const onLost = (event: Event) => {
        event.preventDefault();
        stop();
      };
      canvas.addEventListener("webglcontextlost", onLost);

      resize();
      tick(); // paint one frame immediately so the hero is never empty
      if (!reduced) {
        later(0.25, () => flyTo("corner", 6));
        scheduleTour();
        start();
      }

      teardown = () => {
        stop();
        ro?.disconnect();
        io?.disconnect();
        window.removeEventListener("resize", onResize);
        document.removeEventListener("visibilitychange", onVisibility);
        canvas.removeEventListener("webglcontextlost", onLost);
        composer.dispose();
        scene.traverse((obj) => {
          const mesh = obj as import("three").Mesh;
          mesh.geometry?.dispose();
          const mat = mesh.material;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat?.dispose();
        });
        renderer!.dispose();
        canvas.remove();
        delete (window as unknown as { __app?: unknown }).__app;
      };
    })();

    return () => {
      disposed = true;
      teardown?.();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ WebkitMaskImage: MASK, maskImage: MASK }}
    />
  );
}
