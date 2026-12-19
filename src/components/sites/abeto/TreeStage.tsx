"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLAZES, type GiftItem, type TreeConfig } from "./types";

interface TreeStageProps {
  config: TreeConfig;
  mode?: "home" | "creating" | "tree";
  nightMode?: boolean;
  gifts?: GiftItem[];
  onGiftClick?: (gift: GiftItem) => void;
}

const DEFAULT_GIFTS: {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  rot: number;
  color: string;
  ribbon: string;
  round?: boolean;
}[] = [
  { x: -1.18, z: 0.35, w: 0.42, h: 0.56, d: 0.38, rot: 0.3, color: "#f1efe9", ribbon: "#c88a8e" },
  { x: -0.78, z: 0.92, w: 0.62, h: 0.32, d: 0.46, rot: -0.25, color: "#a88635", ribbon: "#c78d93" },
  { x: -0.18, z: 1.05, w: 0.42, h: 0.68, d: 0.4, rot: 0.08, color: "#dcdcd3", ribbon: "#f5f5f0" },
  { x: 0.56, z: 0.98, w: 0.48, h: 0.42, d: 0.48, rot: -0.18, color: "#a63329", ribbon: "#b59656" },
  { x: 1.08, z: 0.66, w: 0.46, h: 0.36, d: 0.46, rot: 0.4, color: "#1d314d", ribbon: "#b59656", round: true },
  { x: 1.18, z: -0.08, w: 0.52, h: 0.48, d: 0.44, rot: -0.35, color: "#4a223b", ribbon: "#f3f1eb" },
];

function createSpeckledTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ecece7";
    ctx.fillRect(0, 0, 512, 512);
    const specks = ["#d5d6cf", "#c2c4bc", "#9fa39a", "#f5f5f1"];
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = specks[i % specks.length];
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const r = 0.6 + Math.random() * 1.8;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createBranchTierGeometry(
  topR: number,
  botR: number,
  height: number,
  lobes: number,
  twistOffset: number
): THREE.BufferGeometry {
  const radialSegs = 72;
  const heightSegs = 14;
  const geo = new THREE.CylinderGeometry(topR, botR, height, radialSegs, heightSegs, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 0.001) continue;

    // Normalized height from top (0) to bottom (1)
    const v = 0.5 - y / height;
    const angle = Math.atan2(z, x) + twistOffset;

    // Organic scalloped pine-bough lobes + gentle droop at the outer tips
    const lobeWave = Math.cos(angle * lobes);
    const subNeedle = Math.sin(angle * lobes * 3 + v * 6) * 0.014;
    const radialBoost = 1 + v * (0.14 * lobeWave + 0.04) + subNeedle;
    const droop = -Math.pow(v, 1.8) * (0.045 + 0.03 * Math.max(0, lobeWave));

    pos.setX(i, x * radialBoost);
    pos.setZ(i, z * radialBoost);
    pos.setY(i, y + droop);
  }

  geo.computeVertexNormals();
  return geo;
}

function buildTopperMesh(topper: TreeConfig["topper"], mat: THREE.Material): THREE.Object3D {
  const group = new THREE.Group();

  if (topper === "diamond") {
    const geo = new THREE.OctahedronGeometry(0.28, 0);
    geo.scale(0.68, 1.4, 0.52);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    group.add(mesh);
    return group;
  }

  if (topper === "star") {
    const shape = new THREE.Shape();
    const outer = 0.28;
    const inner = 0.12;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = -Math.sin(a) * r;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    geo.center();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    group.add(mesh);
    return group;
  }

  if (topper === "heart") {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.2);
    shape.bezierCurveTo(0.26, -0.02, 0.28, 0.22, 0.12, 0.24);
    shape.bezierCurveTo(0.04, 0.25, 0, 0.16, 0, 0.14);
    shape.bezierCurveTo(0, 0.16, -0.04, 0.25, -0.12, 0.24);
    shape.bezierCurveTo(-0.28, 0.22, -0.26, -0.02, 0, -0.2);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    geo.center();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    group.add(mesh);
    return group;
  }

  if (topper === "moon") {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, 0.24, 0.4, Math.PI * 2 - 0.4, false);
    shape.absarc(0.11, 0.04, 0.18, Math.PI * 2 - 0.65, 0.65, true);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    geo.center();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    group.add(mesh);
    return group;
  }

  // flower
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), mat);
  group.add(center);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 14), mat);
    petal.scale.set(1, 1, 0.55);
    petal.position.set(Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0);
    petal.castShadow = true;
    group.add(petal);
  }
  return group;
}

function buildGiftBox(
  w: number,
  h: number,
  d: number,
  color: string,
  ribbonColor: string,
  round = false
): THREE.Group {
  const g = new THREE.Group();
  const boxMat = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 });
  const ribMat = new THREE.MeshStandardMaterial({ color: ribbonColor, roughness: 0.4, metalness: 0.1 });

  if (round) {
    const body = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.5, w * 0.5, h, 24), boxMat);
    body.position.y = h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const lid = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.53, w * 0.53, h * 0.22, 24), boxMat);
    lid.position.y = h * 0.92;
    lid.castShadow = true;
    g.add(lid);

    const band1 = new THREE.Mesh(new THREE.BoxGeometry(w * 1.07, h * 1.04, 0.055), ribMat);
    band1.position.y = h * 0.52;
    g.add(band1);
    const band2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, h * 1.04, w * 1.07), ribMat);
    band2.position.y = h * 0.52;
    g.add(band2);
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), boxMat);
    body.position.y = h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const band1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, h + 0.02, 0.055), ribMat);
    band1.position.y = h * 0.5;
    g.add(band1);

    const band2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, h + 0.02, d + 0.02), ribMat);
    band2.position.y = h * 0.5;
    g.add(band2);
  }

  // Bow loops on top
  const loopGeo = new THREE.TorusGeometry(0.065, 0.018, 10, 18);
  const loopL = new THREE.Mesh(loopGeo, ribMat);
  loopL.position.set(-0.045, h + 0.04, 0);
  loopL.rotation.set(0.3, 0.4, 0.5);
  const loopR = new THREE.Mesh(loopGeo, ribMat);
  loopR.position.set(0.045, h + 0.04, 0);
  loopR.rotation.set(0.3, -0.4, -0.5);
  g.add(loopL, loopR);

  return g;
}

export function TreeStage({ config, mode = "home", nightMode = false, gifts, onGiftClick }: TreeStageProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const configRef = useRef(config);
  const modeRef = useRef(mode);
  const nightModeRef = useRef(nightMode);
  const onGiftClickRef = useRef(onGiftClick);

  useEffect(() => {
    configRef.current = config;
    modeRef.current = mode;
    nightModeRef.current = nightMode;
    onGiftClickRef.current = onGiftClick;
  }, [config, mode, nightMode, onGiftClick]);

  // References for live updates without rebuilding the WebGL context
  const treeMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const topperGroupRef = useRef<THREE.Group | null>(null);
  const topperMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const lightsGroupRef = useRef<THREE.Group | null>(null);
  const baublesGroupRef = useRef<THREE.Group | null>(null);
  const giftsGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 2.35, 7.6);
    camera.lookAt(0, 1.45, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = "stage";
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xfffdf8, 1.15);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0xf6f6f0, 0x9aa097, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.0);
    keyLight.position.set(4.5, 8.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    const d = 3.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0008;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe6dfd5, 1.05);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const warmGlowLight = new THREE.PointLight(0xffcf86, 1.1, 8, 1.6);
    warmGlowLight.position.set(0, 1.6, 1.4);
    scene.add(warmGlowLight);

    // Root Pivot for rotation & camera framing
    const rootPivot = new THREE.Group();
    scene.add(rootPivot);

    // Shadow catcher floor
    const shadowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 48),
      new THREE.ShadowMaterial({ opacity: 0.16 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.y = -0.02;
    shadowFloor.receiveShadow = true;
    rootPivot.add(shadowFloor);

    // Speckled Ceramic Plinth
    const plinthTex = createSpeckledTexture();
    const plinthMat = new THREE.MeshStandardMaterial({
      map: plinthTex,
      roughness: 0.72,
      metalness: 0.02,
    });
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.98, 2.02, 0.22, 64), plinthMat);
    plinth.position.y = 0.11;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    rootPivot.add(plinth);

    // Tree Group
    const treeGroup = new THREE.Group();
    treeGroup.position.y = 0.22;
    rootPivot.add(treeGroup);

    // Trunk + Ceramic Planter Collar
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.19, 0.5, 24),
      new THREE.MeshStandardMaterial({ color: 0x3b2419, roughness: 0.92, metalness: 0.02 })
    );
    trunk.position.y = 0.25;
    trunk.castShadow = true;
    treeGroup.add(trunk);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.24, 0.14, 32),
      new THREE.MeshStandardMaterial({ color: 0xd8d5cc, roughness: 0.45, metalness: 0.08 })
    );
    collar.position.y = 0.07;
    collar.castShadow = true;
    collar.receiveShadow = true;
    treeGroup.add(collar);

    // Realistic Sculpted Pine Tiers (6 staggered organic bough tiers)
    const initialGlaze = GLAZES.find((g) => g.id === configRef.current.glaze)?.hex ?? "#1f3a2e";
    const treeMat = new THREE.MeshPhysicalMaterial({
      color: initialGlaze,
      roughness: 0.28,
      metalness: 0.03,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
    });
    treeMaterialRef.current = treeMat;

    const tiers = [
      { topR: 0.56, botR: 1.18, h: 0.52, y: 0.62, lobes: 14, twist: 0 },
      { topR: 0.44, botR: 1.0, h: 0.48, y: 0.98, lobes: 13, twist: 0.24 },
      { topR: 0.34, botR: 0.82, h: 0.46, y: 1.33, lobes: 12, twist: 0.5 },
      { topR: 0.24, botR: 0.64, h: 0.44, y: 1.66, lobes: 10, twist: 0.15 },
      { topR: 0.15, botR: 0.46, h: 0.4, y: 1.98, lobes: 9, twist: 0.42 },
      { topR: 0.04, botR: 0.28, h: 0.36, y: 2.26, lobes: 7, twist: 0.1 },
    ];

    tiers.forEach((t) => {
      const bough = new THREE.Mesh(
        createBranchTierGeometry(t.topR, t.botR, t.h, t.lobes, t.twist),
        treeMat
      );
      bough.position.y = t.y;
      bough.castShadow = true;
      bough.receiveShadow = true;
      treeGroup.add(bough);
    });

    // Topper
    const topperMat = new THREE.MeshStandardMaterial({
      color: 0xa2824d,
      roughness: 0.34,
      metalness: 0.62,
    });
    topperMatRef.current = topperMat;
    const topperGroup = new THREE.Group();
    topperGroup.position.y = 2.62;
    topperGroup.add(buildTopperMesh(configRef.current.topper, topperMat));
    topperGroupRef.current = topperGroup;
    treeGroup.add(topperGroup);

    // Garland & Lights group
    const lightsGroup = new THREE.Group();
    lightsGroupRef.current = lightsGroup;
    treeGroup.add(lightsGroup);

    // Baubles group
    const baublesGroup = new THREE.Group();
    baublesGroupRef.current = baublesGroup;
    treeGroup.add(baublesGroup);

    // Gifts group
    const giftsGroup = new THREE.Group();
    giftsGroup.position.y = 0.22;
    giftsGroupRef.current = giftsGroup;
    rootPivot.add(giftsGroup);

    // Floating warm golden motes (romantic winter atmosphere)
    const moteCount = 72;
    const motePositions = new Float32Array(moteCount * 3);
    const motePhases = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      const radius = 1.4 + Math.random() * 2.8;
      const angle = Math.random() * Math.PI * 2;
      motePositions[i * 3] = Math.cos(angle) * radius;
      motePositions[i * 3 + 1] = 0.2 + Math.random() * 3.4;
      motePositions[i * 3 + 2] = Math.sin(angle) * radius;
      motePhases[i] = Math.random() * Math.PI * 2;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));

    const moteCanvas = document.createElement("canvas");
    moteCanvas.width = 32;
    moteCanvas.height = 32;
    const mctx = moteCanvas.getContext("2d");
    if (mctx) {
      const grad = mctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(255, 240, 200, 0.95)");
      grad.addColorStop(0.45, "rgba(245, 212, 140, 0.45)");
      grad.addColorStop(1, "rgba(245, 212, 140, 0)");
      mctx.fillStyle = grad;
      mctx.fillRect(0, 0, 32, 32);
    }
    const moteTex = new THREE.CanvasTexture(moteCanvas);
    const moteMat = new THREE.PointsMaterial({
      size: 0.14,
      map: moteTex,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    rootPivot.add(motes);

    // Gentle falling snow particles
    const snowCount = 90;
    const snowPositions = new Float32Array(snowCount * 3);
    const snowSpeeds = new Float32Array(snowCount);
    for (let i = 0; i < snowCount; i++) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 9;
      snowPositions[i * 3 + 1] = Math.random() * 6;
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 7;
      snowSpeeds[i] = 0.004 + Math.random() * 0.006;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));
    const snowMat = new THREE.PointsMaterial({
      size: 0.08,
      map: moteTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const snow = new THREE.Points(snowGeo, snowMat);
    scene.add(snow);

    // Pointer drag-to-orbit & gift hover
    let isDragging = false;
    let prevX = 0;
    let targetRotY = -0.18;
    let currentRotY = -0.18;
    let hoveredGift: THREE.Object3D | null = null;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        targetRotY += dx * 0.008;
        return;
      }
      if (onGiftClickRef.current && giftsGroupRef.current) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(giftsGroupRef.current.children, true);
        let hitGift: THREE.Object3D | null = null;
        if (hits.length > 0) {
          let obj: THREE.Object3D | null = hits[0].object;
          while (obj && !obj.userData?.gift) obj = obj.parent;
          if (obj?.userData?.gift) hitGift = obj;
        }
        hoveredGift = hitGift;
        renderer.domElement.style.cursor = hitGift ? "pointer" : "grab";
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist < 6 && onGiftClickRef.current && giftsGroupRef.current) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(giftsGroupRef.current.children, true);
        if (hits.length > 0) {
          let obj: THREE.Object3D | null = hits[0].object;
          while (obj && !obj.userData?.gift) {
            obj = obj.parent;
          }
          if (obj?.userData?.gift) {
            onGiftClickRef.current(obj.userData.gift as GiftItem);
          }
        }
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    // Resize
    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation loop
    let animId = 0;
    let firstFrame = true;
    const targetPivotPos = new THREE.Vector3(0, 0, 0);
    const targetCamPos = new THREE.Vector3(0, 2.35, 7.6);

    const animate = (time: number) => {
      animId = requestAnimationFrame(animate);
      const t = time * 0.001;

      if (!isDragging) {
        targetRotY += 0.0011;
      }
      currentRotY += (targetRotY - currentRotY) * 0.08;
      rootPivot.rotation.y = currentRotY;

      // Gentle topper breath & slow shimmer rotation
      topperGroup.position.y = 2.62 + Math.sin(t * 1.4) * 0.018;
      topperGroup.rotation.y = Math.sin(t * 0.7) * 0.22;

      // Warm candlelit glow pulse (brighter in night mode)
      const isNight = nightModeRef.current;
      ambient.intensity += ((isNight ? 0.48 : 1.15) - ambient.intensity) * 0.06;
      keyLight.intensity += ((isNight ? 1.15 : 2.0) - keyLight.intensity) * 0.06;
      const baseGlow = isNight ? 2.2 : 0.95;
      warmGlowLight.intensity =
        configRef.current.lights === "none"
          ? isNight ? 0.7 : 0.3
          : baseGlow + Math.sin(t * 1.6) * 0.25;
      moteMat.opacity += ((isNight ? 0.95 : 0.7) - moteMat.opacity) * 0.06;
      snowMat.opacity += ((isNight ? 0.78 : 0.45) - snowMat.opacity) * 0.06;

      // Gentle falling snow
      const snowAttr = snowGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < snowCount; i++) {
        let sy = snowAttr.getY(i) - snowSpeeds[i];
        if (sy < -0.2) sy = 5.8;
        snowAttr.setY(i, sy);
        snowAttr.setX(i, snowAttr.getX(i) + Math.sin(t * 0.7 + i) * 0.0015);
      }
      snowAttr.needsUpdate = true;

      // Dreamy wave twinkle on lights
      lightsGroup.children.forEach((child, idx) => {
        if (child instanceof THREE.Mesh && child.userData.isBulb) {
          const pulse = 0.76 + 0.26 * Math.sin(t * 1.8 + idx * 0.45);
          child.scale.setScalar(pulse);
        }
      });

      // Gentle floating motes
      const posAttr = moteGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < moteCount; i++) {
        let y = posAttr.getY(i) + 0.0022;
        if (y > 3.6) y = 0.2;
        posAttr.setY(i, y);
        const phase = motePhases[i];
        posAttr.setX(i, posAttr.getX(i) + Math.sin(t * 0.8 + phase) * 0.0008);
      }
      posAttr.needsUpdate = true;

      // Smooth hover lift on gift boxes
      giftsGroup.children.forEach((giftObj) => {
        const targetY = giftObj === hoveredGift ? 0.1 : 0;
        const targetScale = giftObj === hoveredGift ? 1.07 : 1;
        giftObj.position.y += (targetY - giftObj.position.y) * 0.14;
        giftObj.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
      });

      // Camera & framing based on mode + viewport width
      const isDesktop = window.innerWidth >= 900;
      const m = modeRef.current;
      if (m === "creating") {
        if (isDesktop) {
          targetPivotPos.set(-1.35, -0.15, 0);
          targetCamPos.set(0, 2.25, 7.2);
        } else {
          targetPivotPos.set(0, 0.85, 0);
          targetCamPos.set(0, 2.35, 7.6);
        }
      } else if (m === "tree") {
        if (isDesktop) {
          targetPivotPos.set(0.95, -0.1, 0);
          targetCamPos.set(0, 2.35, 7.6);
        } else {
          targetPivotPos.set(0, 0.45, 0);
          targetCamPos.set(0, 2.35, 8.2);
        }
      } else {
        targetPivotPos.set(0, -0.22, 0);
        targetCamPos.set(0, 2.55, isDesktop ? 8.8 : 11.4);
      }

      rootPivot.position.lerp(targetPivotPos, 0.08);
      camera.position.lerp(targetCamPos, 0.08);
      camera.lookAt(0, 1.5, 0);

      renderer.render(scene, camera);
      if (firstFrame) {
        firstFrame = false;
        setReady(true);
      }
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update Glaze
  useEffect(() => {
    if (!treeMaterialRef.current) return;
    const hex = GLAZES.find((g) => g.id === config.glaze)?.hex ?? "#1f3a2e";
    treeMaterialRef.current.color.set(hex);
  }, [config.glaze]);

  // Update Topper
  useEffect(() => {
    const group = topperGroupRef.current;
    const mat = topperMatRef.current;
    if (!group || !mat) return;
    group.clear();
    group.add(buildTopperMesh(config.topper, mat));
  }, [config.topper]);

  // Update Lights
  useEffect(() => {
    const group = lightsGroupRef.current;
    if (!group) return;
    group.clear();
    if (config.lights === "none") return;

    const points: THREE.Vector3[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const y = 0.48 + p * 1.88;
      const radius = 1.18 * (1 - p * 0.72) + 0.03;
      const angle = p * Math.PI * 8.5;
      points.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
    }

    const curve = new THREE.CatmullRomCurve3(points);
    const wire = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 100, 0.012, 6, false),
      new THREE.MeshStandardMaterial({ color: 0x222723, roughness: 0.7 })
    );
    group.add(wire);

    const warmColors = [0xf7d37e, 0xffe49c];
    const multiColors = [0xd64638, 0xf2bf49, 0x457cb8, 0x479e6b];
    const palette = config.lights === "warm" ? warmColors : multiColors;

    const bulbGeo = new THREE.SphereGeometry(0.038, 10, 10);
    for (let i = 0; i < 42; i++) {
      const pos = curve.getPointAt(i / 41);
      const col = palette[i % palette.length];
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 1.15,
        roughness: 0.25,
      });
      const bulb = new THREE.Mesh(bulbGeo, mat);
      bulb.position.copy(pos);
      bulb.userData.isBulb = true;
      group.add(bulb);
    }
  }, [config.lights]);

  // Update Baubles
  useEffect(() => {
    const group = baublesGroupRef.current;
    if (!group) return;
    group.clear();
    if (config.baubles === "none") return;

    const glassColors = [0x9e3326, 0x264873, 0xd4a94e, 0xeae7dd];
    const vintageColors = [0xb88f46, 0x8a3027, 0x5c7563, 0xc9b48a];
    const ceramicColors = [0xf2f0e8, 0xd9d6cb, 0xc5bfb0, 0xebe8df];

    const palette =
      config.baubles === "glass"
        ? glassColors
        : config.baubles === "vintage"
          ? vintageColors
          : ceramicColors;

    const placements = [
      { y: 0.62, r: 1.12, a: 0.2 },
      { y: 0.66, r: 1.1, a: 1.4 },
      { y: 0.62, r: 1.12, a: 2.6 },
      { y: 0.64, r: 1.11, a: 3.9 },
      { y: 0.65, r: 1.1, a: 5.1 },
      { y: 1.05, r: 0.91, a: 0.8 },
      { y: 1.08, r: 0.9, a: 2.1 },
      { y: 1.04, r: 0.92, a: 3.4 },
      { y: 1.07, r: 0.9, a: 4.8 },
      { y: 1.45, r: 0.72, a: 0.4 },
      { y: 1.48, r: 0.7, a: 1.9 },
      { y: 1.46, r: 0.71, a: 3.6 },
      { y: 1.47, r: 0.71, a: 5.3 },
      { y: 1.82, r: 0.52, a: 1.1 },
      { y: 1.84, r: 0.51, a: 2.9 },
      { y: 1.83, r: 0.51, a: 4.6 },
    ];

    const geo = new THREE.SphereGeometry(0.085, 16, 16);
    const capGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.035, 10);
    const capMat = new THREE.MeshStandardMaterial({ color: 0xc5a25d, metalness: 0.75, roughness: 0.28 });

    placements.forEach((p, idx) => {
      const col = palette[idx % palette.length];
      const mat =
        config.baubles === "glass"
          ? new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.1, clearcoat: 1, metalness: 0.1 })
          : config.baubles === "vintage"
            ? new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.55 })
            : new THREE.MeshStandardMaterial({ color: col, roughness: 0.6, metalness: 0.02 });
      const ornament = new THREE.Group();
      const b = new THREE.Mesh(geo, mat);
      if (config.baubles === "vintage") {
        b.scale.set(0.88, 1.25, 0.88);
      }
      b.castShadow = true;
      ornament.add(b);

      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = config.baubles === "vintage" ? 0.11 : 0.088;
      ornament.add(cap);

      ornament.position.set(Math.cos(p.a) * p.r, p.y, Math.sin(p.a) * p.r);
      group.add(ornament);
    });
  }, [config.baubles]);

  // Update Gifts
  useEffect(() => {
    const group = giftsGroupRef.current;
    if (!group) return;
    group.clear();

    if (!gifts) {
      DEFAULT_GIFTS.forEach((g) => {
        const box = buildGiftBox(g.w, g.h, g.d, g.color, g.ribbon, g.round);
        box.position.set(g.x, 0, g.z);
        box.rotation.y = g.rot;
        group.add(box);
      });
      return;
    }

    gifts.forEach((gift, idx) => {
      const angle = (idx / Math.max(gifts.length, 6)) * Math.PI * 2 + 0.35;
      const dist = 1.15 + (idx % 2) * 0.32;
      const box = buildGiftBox(0.42, 0.38 + (idx % 3) * 0.08, 0.42, gift.color, gift.ribbonColor, idx % 4 === 0);
      box.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
      box.rotation.y = -angle + 0.3;
      box.userData.gift = gift;
      group.add(box);
    });
  }, [gifts]);

  return (
    <div className="stage-wrap" aria-hidden="true">
      <div ref={mountRef} style={{ width: "100%", height: "100%" }} />
      <div className="stage-loading" data-done={ready ? "true" : undefined} aria-hidden="true">
        <span className="lg-tree">
          <i className="lg lg-base" />
          <i className="lg lg-t1" />
          <i className="lg lg-t2" />
          <i className="lg lg-t3" />
          <i className="lg lg-t4" />
          <i className="lg lg-star" />
        </span>
      </div>
    </div>
  );
}
