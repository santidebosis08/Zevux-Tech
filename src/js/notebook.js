import * as THREE from "three";
import { $ } from "./utils.js";

// 3D notebook
(function () {
  const box = $("#stage");
  if (!box) return;

  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  box.appendChild(R.domElement);

  const S = new THREE.Scene();
  const C = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  C.position.set(0, 2.2, 7.2);
  C.lookAt(0, 0.9, 0);

  S.add(new THREE.AmbientLight(0x7aa8ff, 0.7));
  const d = new THREE.DirectionalLight(0xffffff, 1);
  d.position.set(3, 5, 4);
  S.add(d);
  const p2 = new THREE.PointLight(0x5cc0ff, 1.4, 14);
  p2.position.set(-3, 2, 3);
  S.add(p2);

  const G = new THREE.Group();
  S.add(G);

  const metal = new THREE.MeshStandardMaterial({
    color: 0x15233f,
    metalness: 0.8,
    roughness: 0.35,
  });
  const base = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.12, 2.2), metal);
  G.add(base);

  // teclado
  const kc = document.createElement("canvas");
  kc.width = 512;
  kc.height = 352;
  const k = kc.getContext("2d");
  k.fillStyle = "#02040a";
  k.fillRect(0, 0, 512, 352);
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 13; c++) {
      k.fillStyle = "#16315f";
      k.fillRect(24 + c * 36, 20 + r * 36, 30, 30);
    }
  }
  k.fillStyle = "#16315f";
  k.fillRect(24 + 36 * 2, 20 + 36 * 5, 36 * 8, 30);
  k.fillStyle = "#102244";
  k.fillRect(176, 250, 160, 80);

  const kb = new THREE.Mesh(
    new THREE.PlaneGeometry(2.9, 2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(kc) }),
  );
  kb.rotation.x = -Math.PI / 2;
  kb.position.set(0, 0.065, 0);
  G.add(kb);

  // tapa
  const hinge = new THREE.Group();
  hinge.position.set(0, 0.06, -1.1);
  G.add(hinge);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 2.2), metal);
  lid.position.z = 1.1;
  hinge.add(lid);

  const sc = document.createElement("canvas");
  sc.width = 640;
  sc.height = 420;
  const x = sc.getContext("2d");
  const g = x.createLinearGradient(0, 0, 640, 420);
  g.addColorStop(0, "#02060f");
  g.addColorStop(1, "#0a4fb8");
  x.fillStyle = g;
  x.fillRect(0, 0, 640, 420);
  x.fillStyle = "#ffffff22";
  x.fillRect(0, 0, 640, 34);
  ["#5cc0ff", "#0a7cff", "#5cc0ff"].forEach((c, i) => {
    x.fillStyle = c;
    x.beginPath();
    x.arc(20 + i * 20, 17, 6, 0, 7);
    x.fill();
  });
  x.fillStyle = "#eef0ff";
  x.font = "800 44px sans-serif";
  x.fillText("Tu marca", 40, 120);
  x.fillStyle = "#5cc0ff";
  x.fillText("en la web", 40, 172);
  x.fillStyle = "#ffffff55";
  [40, 80, 120].forEach((w, i) =>
    x.fillRect(40, 200 + i * 18, 260 - i * 40, 8),
  );
  x.fillStyle = "#0a7cff";
  x.beginPath();
  x.roundRect ? x.roundRect(40, 270, 130, 40, 20) : x.rect(40, 270, 130, 40);
  x.fill();
  [90, 150, 110, 190].forEach((h, i) => {
    x.fillStyle = i % 2 ? "#5cc0ff" : "#0a7cff";
    x.fillRect(380 + i * 55, 380 - h, 38, h);
  });

  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(2.95, 1.95),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc) }),
  );
  scr.rotation.x = Math.PI / 2;
  scr.position.set(0, -0.045, 1.1);
  hinge.add(scr);
  hinge.rotation.x = 0;

  // figuras flotantes
  const fl = [];
  [
    [new THREE.IcosahedronGeometry(0.4), 0x0a7cff, -2.6, 2.6, -0.5],
    [new THREE.OctahedronGeometry(0.32), 0x5cc0ff, 2.7, 2.2, 0.3],
    [new THREE.TorusGeometry(0.28, 0.09, 12, 32), 0x0a7cff, 2.4, 0.2, 1],
    [new THREE.BoxGeometry(0.4, 0.4, 0.4), 0x5cc0ff, -2.5, 0.1, 1.2],
  ].forEach(([ge, co, a, b, c]) => {
    const m = new THREE.Mesh(
      ge,
      new THREE.MeshStandardMaterial({ color: co, wireframe: true }),
    );
    m.position.set(a, b, c);
    m.userData.y = b;
    S.add(m);
    fl.push(m);
  });

  let mx = 0,
    my = 0;
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    },
    { passive: true },
  );

  const rs = () => {
    const w = Math.max(box.clientWidth, 1);
    const h = Math.max(box.clientHeight, 1);
    const isMobile = w < 640;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, isMobile ? 1.5 : 2));
    R.setSize(w, h, false);
    R.domElement.style.width = "100%";
    R.domElement.style.height = "100%";
    C.aspect = w / h;
    C.fov = isMobile ? 42 : 35;
    C.position.z = isMobile ? 8.4 : 7.2;
    C.updateProjectionMatrix();
  };
  rs();
  addEventListener("resize", rs, { passive: true });
  addEventListener("orientationchange", () => setTimeout(rs, 120), {
    passive: true,
  });

  let vis = true;
  new IntersectionObserver((e) => (vis = e[0].isIntersecting)).observe(box);

  const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  G.rotation.x = 0.12;
  G.position.y = -0.2;

  (function loop(t) {
    requestAnimationFrame(loop);
    if (!vis) return;
    const o = window.__open
      ? Math.min(1, (t - window.__open) / 1600)
      : still
        ? 1
        : 0;
    const e = 1 - Math.pow(1 - o, 3);
    hinge.rotation.x = -1.85 * e;
    G.rotation.y = -0.5 + mx * 0.5 + (still ? 0 : Math.sin(t / 2500) * 0.08);
    G.rotation.x = 0.12 + my * 0.15;
    G.position.y = -0.2 + (still ? 0 : Math.sin(t / 1200) * 0.06);
    fl.forEach((m, i) => {
      m.rotation.x += 0.006 * (i + 1);
      m.rotation.y += 0.008;
      m.position.y = m.userData.y + (still ? 0 : Math.sin(t / 900 + i) * 0.18);
    });
    R.render(S, C);
  })(0);
})();
