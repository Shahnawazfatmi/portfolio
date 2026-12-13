"use client";

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import type { Project } from "@/lib/content";
import { CAM_OFFSET, GAP, journey } from "@/lib/journey";
import { SHOT_ASPECT, composeShot, loadImage } from "@/lib/shot";

/*
  The page is a forward pass. The camera flies down a tunnel of neuron layers;
  signals pulse from each layer to the next. Project layers carry a live-site
  screen you can click. At the end sits the output node, where Contact lives.
*/

const SIGNAL = new THREE.Color("#c4f25b");
const COOL = new THREE.Color("#6ad7ff");
const FOUNDER = "#ff8a5c";
const SPACING = 4.2;
const START_Z = 12;
/** Where the network ends and where the output node sits, for a page whose last layer is `lastDepth`. */
const endZ = (lastDepth: number) => -lastDepth * GAP - 16;
const coreZ = (lastDepth: number) => -lastDepth * GAP - 11;

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ network */

function buildNetwork(dense: boolean, END_Z: number) {
  const r = mulberry32(20261212);
  const perLayer = dense ? 32 : 28;
  const layerCount = Math.floor((START_Z - END_Z) / SPACING) + 1;

  const pos: number[] = [];
  const seed: number[] = [];
  const size: number[] = [];
  const hue: number[] = [];
  const layers: THREE.Vector3[][] = [];

  for (let k = 0; k < layerCount; k++) {
    const z = START_Z - k * SPACING;
    const layer: THREE.Vector3[] = [];
    for (let i = 0; i < perLayer; i++) {
      const a = r() * Math.PI * 2;
      const rad = 2.7 + Math.pow(r(), 0.75) * 7.2;
      const v = new THREE.Vector3(Math.cos(a) * rad, Math.sin(a) * rad * 0.7, z + (r() - 0.5) * 1.3);
      layer.push(v);
      pos.push(v.x, v.y, v.z);
      seed.push(r());
      size.push(r() < 0.07 ? 2.4 : 0.7 + r() * 0.9);
      hue.push(r() < 0.28 ? 1 : 0);
    }
    layers.push(layer);
  }

  // Dust between the layers, for depth.
  const dust = dense ? 700 : 520;
  for (let i = 0; i < dust; i++) {
    pos.push((r() - 0.5) * 30, (r() - 0.5) * 18, START_Z - r() * (START_Z - END_Z));
    seed.push(r());
    size.push(0.25 + r() * 0.3);
    hue.push(r() < 0.5 ? 0.5 : 0);
  }

  const nodes = new THREE.BufferGeometry();
  nodes.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  nodes.setAttribute("aSeed", new THREE.Float32BufferAttribute(seed, 1));
  nodes.setAttribute("aSize", new THREE.Float32BufferAttribute(size, 1));
  nodes.setAttribute("aHue", new THREE.Float32BufferAttribute(hue, 1));

  // Edges: each neuron feeds two of its nearest neighbours in the next layer.
  const ePos: number[] = [];
  const eT: number[] = [];
  const ePhase: number[] = [];
  const eSpeed: number[] = [];
  const eHue: number[] = [];
  for (let k = 0; k < layers.length - 1; k++) {
    const next = layers[k + 1];
    for (const a of layers[k]) {
      const near = next
        .map((b) => ({ b, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 }))
        .sort((p, q) => p.d - q.d)
        .slice(0, 5);
      const picks = new Set<number>();
      while (picks.size < 2) picks.add(Math.floor(r() * near.length));
      for (const idx of picks) {
        const b = near[idx].b;
        const phase = r();
        const speed = 0.12 + r() * 0.3;
        const h = r() < 0.7 ? 1 : 0;
        ePos.push(a.x, a.y, a.z, b.x, b.y, b.z);
        eT.push(0, 1);
        ePhase.push(phase, phase);
        eSpeed.push(speed, speed);
        eHue.push(h, h);
      }
    }
  }
  const edges = new THREE.BufferGeometry();
  edges.setAttribute("position", new THREE.Float32BufferAttribute(ePos, 3));
  edges.setAttribute("aT", new THREE.Float32BufferAttribute(eT, 1));
  edges.setAttribute("aPhase", new THREE.Float32BufferAttribute(ePhase, 1));
  edges.setAttribute("aSpeed", new THREE.Float32BufferAttribute(eSpeed, 1));
  edges.setAttribute("aHue", new THREE.Float32BufferAttribute(eHue, 1));

  return { nodes, edges };
}

const FADE = /* glsl */ `
  float depthFade(float dist) {
    return smoothstep(0.6, 3.6, dist) * (1.0 - smoothstep(26.0, 62.0, dist));
  }
`;

function Network({ dense, motion, lastDepth }: { dense: boolean; motion: boolean; lastDepth: number }) {
  const { nodes, edges } = useMemo(() => buildNetwork(dense, endZ(lastDepth)), [dense, lastDepth]);
  const gl = useThree((s) => s.gl);

  const nodeMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uFocusZ: { value: 0 },
          uPixel: { value: 1 },
          uBoost: { value: 1 },
          uSignal: { value: SIGNAL },
          uCool: { value: COOL },
        },
        vertexShader: /* glsl */ `
          attribute float aSeed; attribute float aSize; attribute float aHue;
          uniform float uTime; uniform float uFocusZ; uniform float uPixel; uniform float uBoost;
          uniform vec3 uSignal; uniform vec3 uCool;
          varying vec3 vColor; varying float vAlpha;
          ${FADE}
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float dist = -mv.z;
            float focus = exp(-abs(position.z - uFocusZ) / 4.5);
            float breathe = 0.65 + 0.35 * sin(uTime * 1.3 + aSeed * 6.2831);
            gl_PointSize = clamp(aSize * uPixel * (1.0 + focus) * 26.0 / dist, 1.0, 30.0 * uPixel);
            vColor = mix(mix(uCool, vec3(0.92), 0.35), uSignal, aHue);
            vAlpha = (0.22 + 0.5 * focus) * breathe * depthFade(dist) * uBoost;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          varying vec3 vColor; varying float vAlpha;
          void main() {
            float d = length(gl_PointCoord - 0.5);
            float core = smoothstep(0.5, 0.0, d);
            gl_FragColor = vec4(vColor * (0.55 + core * 0.9), pow(core, 1.6) * vAlpha);
          }
        `,
      }),
    [],
  );

  const edgeMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uFocusZ: { value: 0 },
          uMotion: { value: 1 },
          uBoost: { value: 1 },
          uSignal: { value: SIGNAL },
          uCool: { value: COOL },
        },
        vertexShader: /* glsl */ `
          attribute float aT; attribute float aPhase; attribute float aSpeed; attribute float aHue;
          uniform float uFocusZ; uniform float uBoost;
          varying float vT; varying float vPhase; varying float vSpeed; varying float vHue; varying float vAlpha;
          ${FADE}
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            float focus = exp(-abs(position.z - uFocusZ) / 6.0);
            vT = aT; vPhase = aPhase; vSpeed = aSpeed; vHue = aHue;
            vAlpha = (0.25 + 0.45 * focus) * depthFade(-mv.z) * uBoost;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime; uniform float uMotion; uniform vec3 uSignal; uniform vec3 uCool;
          varying float vT; varying float vPhase; varying float vSpeed; varying float vHue; varying float vAlpha;
          void main() {
            float p = fract(uTime * vSpeed * uMotion + vPhase);
            float pulse = smoothstep(0.07, 0.0, abs(vT - p));
            vec3 base = mix(uCool, uSignal, vHue);
            float a = vAlpha * (0.06 + pulse * 0.7);
            gl_FragColor = vec4(base * (0.5 + pulse), a);
          }
        `,
      }),
    [],
  );

  useEffect(
    () => () => {
      nodes.dispose();
      edges.dispose();
      nodeMat.dispose();
      edgeMat.dispose();
    },
    [nodes, edges, nodeMat, edgeMat],
  );

  useFrame((state) => {
    const t = motion ? state.clock.elapsedTime : 0;
    const focusZ = state.camera.position.z - CAM_OFFSET;
    nodeMat.uniforms.uTime.value = t;
    nodeMat.uniforms.uFocusZ.value = focusZ;
    nodeMat.uniforms.uPixel.value = gl.getPixelRatio();
    // Phones show less of the network between cards, so it glows a little brighter there.
    nodeMat.uniforms.uBoost.value = dense ? 1 : 1.45;
    edgeMat.uniforms.uBoost.value = dense ? 1 : 1.45;
    edgeMat.uniforms.uTime.value = state.clock.elapsedTime;
    edgeMat.uniforms.uMotion.value = motion ? 1 : 0;
    edgeMat.uniforms.uFocusZ.value = focusZ;
  });

  return (
    <>
      <lineSegments geometry={edges} material={edgeMat} frustumCulled={false} />
      <points geometry={nodes} material={nodeMat} frustumCulled={false} />
    </>
  );
}

/* ------------------------------------------------------------------ screens */

const INTERACTIVE = "a,button,input,textarea,select,label,[data-solid]";
const blockedByPage = (e: ThreeEvent<PointerEvent | MouseEvent>) =>
  !!(e.nativeEvent.target as Element | null)?.closest?.(INTERACTIVE);

function makeGlowMaterial(color: string) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uIntensity: { value: 0.4 },
      uOuter: { value: new THREE.Vector2(1, 1) },
      uInner: { value: new THREE.Vector2(1, 1) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor; uniform float uIntensity; uniform vec2 uOuter; uniform vec2 uInner;
      varying vec2 vUv;
      float sdBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
      void main() {
        vec2 p = (vUv - 0.5) * uOuter;
        float d = sdBox(p, uInner * 0.5, 0.025);
        float glow = exp(-max(d, 0.0) * 42.0) * step(0.0, d);
        float rim = smoothstep(0.004, 0.0, abs(d));
        gl_FragColor = vec4(uColor, (glow * 0.45 + rim * 0.8) * uIntensity);
      }
    `,
  });
}

function Screen({ p, motion }: { p: Project; motion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const hovered = useRef(false);
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);
  const accent = p.accent === "founder" ? FOUNDER : p.accent === "freelance" ? "#6ad7ff" : "#c4f25b";
  const anisotropy = useThree((s) => s.gl.capabilities.getMaxAnisotropy());

  const H = 1 / SHOT_ASPECT;
  const M = 0.12;
  const screenMat = useMemo(() => new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }), []);
  const glowMat = useMemo(() => {
    const m = makeGlowMaterial(accent);
    m.uniforms.uOuter.value.set(1 + M, H + M);
    m.uniforms.uInner.value.set(1, H);
    return m;
  }, [accent, H]);

  useEffect(() => {
    let alive = true;
    let tex: THREE.CanvasTexture | null = null;
    loadImage(p.shot.src)
      .then((img) => {
        if (!alive) return;
        tex = new THREE.CanvasTexture(composeShot(img, { url: p.url, accent, crop: p.shot.crop }));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, anisotropy);
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        screenMat.map = tex;
        screenMat.needsUpdate = true;
        setTexture(tex);
      })
      .catch(() => {});
    return () => {
      alive = false;
      tex?.dispose();
    };
  }, [p, accent, anisotropy, screenMat]);

  useEffect(
    () => () => {
      screenMat.dispose();
      glowMat.dispose();
      document.body.style.cursor = "";
    },
    [screenMat, glowMat],
  );

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const { camera, size } = state;
    const wide = size.width >= 1024;
    g.visible = wide && !!texture;
    if (!g.visible) {
      if (hovered.current) {
        hovered.current = false;
        document.body.style.cursor = "";
      }
      return;
    }

    const cam = camera as THREE.PerspectiveCamera;
    const visH = 2 * CAM_OFFSET * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const visW = visH * (size.width / size.height);
    const width = Math.min(visW * 0.43, visH * 0.66 * SHOT_ASPECT);
    const z = -p.depth * GAP;
    const t = state.clock.elapsedTime;

    g.position.set(p.side * visW * 0.245, motion ? Math.sin(t * 0.7 + p.depth) * 0.05 : 0, z);
    const target = width * (hovered.current ? 1.035 : 1);
    const s = g.scale.x + (target - g.scale.x) * (1 - Math.exp(-dt * 10));
    g.scale.setScalar(s || target);
    g.rotation.y = -p.side * 0.17 + journey.pointerX * 0.04;
    g.rotation.x = -journey.pointerY * 0.03;

    const dist = cam.position.z - z;
    // Only the screen of the layer you're in (or flying into) is shown.
    const fade = dist < 0.5 ? 0 : 1 - THREE.MathUtils.smoothstep(dist, 8.5, 13);
    screenMat.opacity = fade;
    glowMat.uniforms.uIntensity.value = fade * (hovered.current ? 1 : 0.45);
  });

  const setHover = (on: boolean) => {
    if (hovered.current === on) return;
    hovered.current = on;
    document.body.style.cursor = on ? "pointer" : "";
  };

  return (
    <group ref={group} visible={false}>
      <mesh material={glowMat} position={[0, 0, -0.01]}>
        <planeGeometry args={[1 + M, H + M]} />
      </mesh>
      <mesh
        material={screenMat}
        onPointerMove={(e) => setHover(!blockedByPage(e) && screenMat.opacity > 0.6)}
        onPointerOut={() => setHover(false)}
        onClick={(e) => {
          if (blockedByPage(e) || screenMat.opacity < 0.6) return;
          window.open(p.url, "_blank", "noopener,noreferrer");
        }}
      >
        <planeGeometry args={[1, H]} />
      </mesh>
    </group>
  );
}

/* --------------------------------------------------------------- output node */

function Core({ motion, lastDepth }: { motion: boolean; lastDepth: number }) {
  const CORE_Z = coreZ(lastDepth);
  const group = useRef<THREE.Group>(null);
  const { geometry, material, halo } = useMemo(() => {
    const r = mulberry32(99);
    const n = 1600;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = r() * 2 - 1;
      const a = r() * Math.PI * 2;
      const rad = 1.6 + (r() - 0.5) * 0.25;
      const s = Math.sqrt(1 - u * u);
      pos.set([Math.cos(a) * s * rad, u * rad, Math.sin(a) * s * rad], i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const material = new THREE.PointsMaterial({
      color: SIGNAL,
      size: 0.05,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d")!;
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, "rgba(196,242,91,0.9)");
    grad.addColorStop(0.25, "rgba(196,242,91,0.25)");
    grad.addColorStop(1, "rgba(196,242,91,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    const halo = new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry, material, halo };
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      halo.map?.dispose();
      halo.dispose();
    },
    [geometry, material, halo],
  );

  useFrame((state, dt) => {
    // The output node only appears as you approach the last layer.
    const dist = state.camera.position.z - CORE_Z;
    const fade = 1 - THREE.MathUtils.smoothstep(dist, 18, 30);
    material.opacity = 0.85 * fade;
    halo.opacity = fade;
    if (group.current) group.current.visible = fade > 0.001;
    if (!group.current || !motion) return;
    group.current.rotation.y += dt * 0.15;
    group.current.rotation.x += dt * 0.05;
  });

  return (
    <group position={[0, 0, CORE_Z]}>
      <group ref={group}>
        <points geometry={geometry} material={material} />
      </group>
      <sprite material={halo} scale={[9, 9, 1]} />
    </group>
  );
}

/* -------------------------------------------------------------------- camera */

function Rig({ motion }: { motion: boolean }) {
  const camera = useThree((s) => s.camera);
  const cur = useRef<{ x: number; y: number; z: number } | null>(null);

  useFrame((state, dt) => {
    const tz = -journey.depth * GAP + CAM_OFFSET;
    // A slow drift keeps the scene alive on touch screens, where there is no mouse to follow.
    const t = state.clock.elapsedTime;
    const driftX = Math.sin(t * 0.21) * 0.32;
    const driftY = Math.sin(t * 0.17 + 1.3) * 0.18;
    const tx = motion ? journey.pointerX * 0.45 + driftX : 0;
    const ty = motion ? -journey.pointerY * 0.28 + driftY : 0;
    if (!cur.current) cur.current = { x: tx, y: ty, z: tz };
    const c = cur.current;
    const kz = motion ? 1 - Math.exp(-dt * 3.4) : 1;
    const kp = 1 - Math.exp(-dt * 2.2);
    c.z += (tz - c.z) * kz;
    c.x += (tx - c.x) * kp;
    c.y += (ty - c.y) * kp;
    camera.position.set(c.x, c.y, c.z);
    camera.lookAt(c.x * 0.25, c.y * 0.25, c.z - 10);
  });
  return null;
}

/* --------------------------------------------------------------------- shell */

class WebGLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function NeuralScene({
  eventSource,
  motion,
  dense,
  screens,
  lastDepth,
}: {
  eventSource: RefObject<HTMLElement | null>;
  motion: boolean;
  dense: boolean;
  /** Projects that get a clickable 3D screen at their layer. */
  screens: Project[];
  lastDepth: number;
}) {
  return (
    <WebGLBoundary>
      <Canvas
        eventSource={eventSource as RefObject<HTMLElement>}
        eventPrefix="client"
        dpr={[1, dense ? 1.75 : 1.5]}
        camera={{ position: [0, 0, CAM_OFFSET], fov: 50, near: 0.1, far: 140 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#05070a"]} />
        <Rig motion={motion} />
        <Network dense={dense} motion={motion} lastDepth={lastDepth} />
        {screens.map((p) => (
          <Screen key={p.id} p={p} motion={motion} />
        ))}
        <Core motion={motion} lastDepth={lastDepth} />
      </Canvas>
    </WebGLBoundary>
  );
}
