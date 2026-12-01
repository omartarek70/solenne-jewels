'use client';
import { useEffect, useRef } from 'react';

/* Hero 3D scene. One small procedural Three.js scene per site (kind),
   coloured from the site's own --accent. Pixel ratio capped, paused when
   offscreen or tab hidden, static frame for reduced motion. */

function cssColor(name, fallback) {
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  } catch (e) { return fallback; }
}

export default function Hero3D({ kind = 'house', className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import('three');
      if (disposed) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const W = () => mount.clientWidth || 500;
      const H = () => mount.clientHeight || 500;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, W() / H(), 0.1, 100);
      camera.position.set(0, 0.8, 14.5);
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(W(), H());
      mount.appendChild(renderer.domElement);

      const accent = new THREE.Color(cssColor('--accent-strong', '#c6a26b'));
      const accentMat = (o = {}) => new THREE.MeshStandardMaterial({ color: accent, roughness: 0.3, metalness: 0.85, ...o });
      scene.add(new THREE.AmbientLight(0xffffff, 0.5));
      const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(4, 6, 6); scene.add(key);
      const fill = new THREE.PointLight(accent, 18, 30); fill.position.set(-5, 1, 4); scene.add(fill);
      const rim = new THREE.PointLight(0xffffff, 8, 30); rim.position.set(3, -2, -5); scene.add(rim);

      const world = new THREE.Group(); scene.add(world);
      const anim = []; // functions (t)

      if (kind === 'house') {
        // Modern house massing with blueprint edges + ground grid
        const mat = new THREE.MeshStandardMaterial({ color: 0xe9e2d6, roughness: 0.8, metalness: 0.05 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x2a2724, roughness: 0.6, metalness: 0.2 });
        const glass = new THREE.MeshStandardMaterial({ color: accent, roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.55 });
        const parts = [
          [3.2, 1.3, 2.2, 0, 0.65, 0, mat],
          [1.8, 1.2, 2.0, -0.7, 1.9, 0.1, dark],
          [1.4, 1.0, 1.6, 1.4, 1.5, 0.2, mat],
          [3.4, 0.12, 2.4, 0, 0.0, 0, dark],
          [1.3, 0.9, 0.05, 0.5, 0.7, 1.12, glass],
          [0.9, 0.6, 0.05, -0.8, 1.9, 1.12, glass],
        ];
        const house = new THREE.Group();
        parts.forEach(([w, h, d, x, y, z, m]) => {
          const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); mesh.position.set(x, y, z); house.add(mesh);
          if (m !== glass) {
            const e = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.8 }));
            e.position.copy(mesh.position); house.add(e);
          }
        });
        house.position.y = -0.9; house.scale.setScalar(1.15); world.add(house);
        const grid = new THREE.GridHelper(12, 24, accent, accent);
        grid.material.transparent = true; grid.material.opacity = 0.22; grid.position.y = -0.95; world.add(grid);
        anim.push((t) => { world.rotation.y = t * 0.25; world.rotation.x = 0.12; });
      } else if (kind === 'watch') {
        // Gear train + bezel + hands
        function gear(r, teeth, thick, hole) {
          const s = new THREE.Shape();
          const n = teeth * 2;
          for (let i = 0; i < n; i++) {
            const a0 = (i / n) * Math.PI * 2, a1 = ((i + 0.5) / n) * Math.PI * 2;
            const rr = i % 2 === 0 ? r : r * 0.86;
            s.lineTo(Math.cos(a0) * rr, Math.sin(a0) * rr);
            s.lineTo(Math.cos(a1) * rr, Math.sin(a1) * rr);
          }
          const hp = new THREE.Path(); hp.absarc(0, 0, hole, 0, Math.PI * 2, true); s.holes.push(hp);
          for (let k = 0; k < 5; k++) {
            const p = new THREE.Path(); const a = (k / 5) * Math.PI * 2; const cx = Math.cos(a) * r * 0.55, cy = Math.sin(a) * r * 0.55;
            p.absarc(cx, cy, r * 0.17, 0, Math.PI * 2, true); s.holes.push(p);
          }
          return new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 6 }), accentMat());
        }
        const g1 = gear(1.6, 24, 0.18, 0.22); g1.position.set(0, 0, 0); world.add(g1);
        const g2 = gear(0.95, 14, 0.18, 0.14); g2.position.set(2.45, 0.9, 0.12); world.add(g2);
        const g3 = gear(0.7, 11, 0.18, 0.1); g3.position.set(-1.9, -1.55, 0.06); world.add(g3);
        const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.08, 16, 120), accentMat({ roughness: 0.2 }));
        bezel.position.z = 0.1; world.add(bezel);
        const hand = (len, w) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, 0.04), new THREE.MeshStandardMaterial({ color: 0xf2efe8, metalness: 0.6, roughness: 0.3 })); m.geometry.translate(0, len / 2, 0); m.position.z = 0.35; return m; };
        const hh = hand(1.2, 0.07), mh = hand(1.9, 0.05); world.add(hh, mh);
        anim.push((t) => {
          g1.rotation.z = t * 0.35; g2.rotation.z = -t * 0.35 * (24 / 14); g3.rotation.z = -t * 0.35 * (24 / 11) + 0.2;
          mh.rotation.z = -t * 0.8; hh.rotation.z = -t * 0.8 / 12;
          world.rotation.y = Math.sin(t * 0.4) * 0.45; world.rotation.x = Math.sin(t * 0.3) * 0.12;
        });
      } else if (kind === 'bottle') {
        // Perfume bottle (lathe) + cap + rising smoke
        const pts = [[0, 0], [1.05, 0], [1.2, 0.12], [1.25, 0.4], [1.25, 1.9], [1.1, 2.15], [0.55, 2.3], [0.42, 2.45], [0.42, 2.8]].map(([x, y]) => new THREE.Vector2(x, y));
        const glass = new THREE.MeshPhysicalMaterial({ color: 0x2b1318, roughness: 0.05, metalness: 0.1, transmission: 0.0, transparent: true, opacity: 0.88, clearcoat: 1, clearcoatRoughness: 0.05 });
        const bottle = new THREE.Mesh(new THREE.LatheGeometry(pts, 48), glass); bottle.position.y = -1.7; world.add(bottle);
        const liquid = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 1.3, 40), new THREE.MeshStandardMaterial({ color: accent, roughness: 0.2, metalness: 0.3, emissive: accent, emissiveIntensity: 0.35 }));
        liquid.position.y = -0.55; world.add(liquid);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.9, 40), accentMat({ roughness: 0.18 })); cap.position.y = 1.55; world.add(cap);
        const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 24), accentMat()); neck.position.y = 1.0; world.add(neck);
        const N = 90; const puffs = [];
        const smokeMat = new THREE.MeshBasicMaterial({ color: 0xf4ece6, transparent: true, opacity: 0.0, depthWrite: false });
        for (let i = 0; i < N; i++) {
          const m = new THREE.Mesh(new THREE.SphereGeometry(0.12 + Math.random() * 0.12, 10, 8), smokeMat.clone());
          m.userData = { p: Math.random(), x: (Math.random() - 0.5) * 0.7, z: (Math.random() - 0.5) * 0.7, sp: 0.06 + Math.random() * 0.05, ph: Math.random() * 6 };
          world.add(m); puffs.push(m);
        }
        anim.push((t) => {
          world.rotation.y = t * 0.3;
          puffs.forEach((m) => {
            const d = m.userData; const p = (d.p + t * d.sp) % 1;
            m.position.set(d.x + Math.sin(p * 9 + d.ph) * 0.35 * p * 2, 2.3 + p * 3.2, d.z + Math.cos(p * 7 + d.ph) * 0.3 * p * 2);
            m.scale.setScalar(0.5 + p * 1.5); m.material.opacity = Math.sin(p * Math.PI) * 0.1;
          });
        });
      } else if (kind === 'ring') {
        // Gold ring with a cut stone
        const band = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.34, 32, 120), accentMat({ roughness: 0.16 }));
        band.rotation.x = Math.PI / 2 - 0.35; world.add(band);
        const stone = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0),
          new THREE.MeshPhysicalMaterial({ color: 0xf6f1ff, roughness: 0.02, metalness: 0.1, clearcoat: 1, flatShading: true, emissive: 0x6a5acd, emissiveIntensity: 0.12 }));
        stone.scale.set(1, 1.15, 1); stone.position.set(0, 1.55, 0.55); stone.rotation.x = -0.35; world.add(stone);
        const claw = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.7, 0.25, 8), accentMat()); claw.position.set(0, 1.3, 0.5); claw.rotation.x = -0.35; world.add(claw);
        const sparks = [];
        for (let i = 0; i < 40; i++) {
          const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.04 + Math.random() * 0.05, 0), new THREE.MeshBasicMaterial({ color: 0xfff1c9 }));
          m.userData = { a: Math.random() * 6.28, r: 2.8 + Math.random() * 1.6, y: (Math.random() - 0.5) * 3.5, sp: 0.1 + Math.random() * 0.3 };
          world.add(m); sparks.push(m);
        }
        world.position.y = -0.2;
        anim.push((t) => {
          world.rotation.y = t * 0.45; world.rotation.x = Math.sin(t * 0.5) * 0.15;
          stone.rotation.y = t * 0.8;
          sparks.forEach((m) => { const d = m.userData; const a = d.a + t * d.sp; m.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * 2 + d.a) * 0.15, Math.sin(a) * d.r); m.scale.setScalar(0.6 + Math.abs(Math.sin(t * 3 + d.a))); });
        });
      } else {
        // Planner: three floating priority cards with check marks
        const card = (color, i) => {
          const g = new THREE.Group();
          const shape = new THREE.Shape(); const w = 3, h = 1.25, r = 0.22;
          shape.moveTo(-w / 2 + r, -h / 2); shape.lineTo(w / 2 - r, -h / 2); shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
          shape.lineTo(w / 2, h / 2 - r); shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); shape.lineTo(-w / 2 + r, h / 2);
          shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); shape.lineTo(-w / 2, -h / 2 + r); shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
          const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.18, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 }));
          g.add(body);
          const circ = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 12, 40), accentMat({ metalness: 0.3, roughness: 0.4 })); circ.position.set(-1.05, 0, 0.26); g.add(circ);
          if (i < 2) {
            const chk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24), accentMat({ metalness: 0.3, roughness: 0.4 })); chk.rotation.x = Math.PI / 2; chk.position.set(-1.05, 0, 0.27); g.add(chk);
          }
          [0.9, 0.55].forEach((len, k) => { const l = new THREE.Mesh(new THREE.BoxGeometry(len * 1.2, 0.09, 0.04), new THREE.MeshStandardMaterial({ color: 0x9aa59b })); l.position.set(0.25 + (len * 1.2 - 1.2) / 2 * 0 - 0.05, 0.14 - k * 0.32, 0.22); g.add(l); });
          return g;
        };
        const cs = [card(0xfbfaf6, 0), card(0xf0f3ea, 1), card(0xe6ebe0, 2)];
        cs.forEach((c, i) => { c.position.set((i - 1) * 0.35, 1.5 - i * 1.55, -i * 0.5); world.add(c); });
        anim.push((t) => {
          cs.forEach((c, i) => { c.position.y = 1.5 - i * 1.55 + Math.sin(t * 1.2 + i) * 0.1; c.rotation.y = Math.sin(t * 0.6 + i * 0.7) * 0.22; c.rotation.x = -0.1; });
          world.rotation.y = Math.sin(t * 0.3) * 0.25;
        });
      }

      let tx = 0, ty = 0, px = 0, py = 0, t = 0, raf = 0, inView = true;
      const onMove = (e) => { tx = (e.clientX / window.innerWidth - 0.5) * 2; ty = (e.clientY / window.innerHeight - 0.5) * 2; };
      window.addEventListener('pointermove', onMove, { passive: true });
      const frame = () => {
        raf = 0;
        if (!reduce) {
          t += 0.016; px += (tx - px) * 0.05; py += (ty - py) * 0.05;
          anim.forEach((f) => f(t));
          camera.position.x = px * 0.6; camera.position.y = 0.8 - py * 0.4; camera.lookAt(0, 0, 0);
        }
        renderer.render(scene, camera);
        if (inView && !document.hidden) raf = requestAnimationFrame(frame);
      };
      anim.forEach((f) => f(2));
      const play = () => { if (!raf && inView && !document.hidden) raf = requestAnimationFrame(frame); };
      const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) play(); }, { threshold: 0 });
      io.observe(mount);
      const onVis = () => play();
      document.addEventListener('visibilitychange', onVis);
      const onResize = () => { camera.aspect = W() / H(); camera.updateProjectionMatrix(); renderer.setSize(W(), H()); };
      window.addEventListener('resize', onResize);
      play();
      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect();
        window.removeEventListener('pointermove', onMove); window.removeEventListener('resize', onResize);
        document.removeEventListener('visibilitychange', onVis);
        renderer.dispose(); renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [kind]);

  return <div ref={ref} className={'hero3d ' + className} aria-hidden="true" />;
}
