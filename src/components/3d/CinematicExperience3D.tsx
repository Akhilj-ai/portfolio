"use client";

import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";

interface CinematicExperience3DProps {
  phase: "space" | "pulse" | "storm" | "name_reveal" | "flythrough" | "studio";
  onTriggerADClick: () => void;
  onTriggerNameClick: () => void;
  scrollProgress: number;
}

export function CinematicExperience3D({
  phase,
  onTriggerADClick,
  onTriggerNameClick,
  scrollProgress,
}: CinematicExperience3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Store refs to 3D scene elements
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const adGroupRef = useRef<THREE.Group | null>(null);
  const lightningGroupRef = useRef<THREE.Group | null>(null);
  const studioGroupRef = useRef<THREE.Group | null>(null);
  const characterGroupRef = useRef<THREE.Group | null>(null);
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const spacePointLightRef = useRef<THREE.PointLight | null>(null);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const phaseRef = useRef(phase);
  const scrollRef = useRef(scrollProgress);
  const hoveredRef = useRef(hovered);

  phaseRef.current = phase;
  scrollRef.current = scrollProgress;
  hoveredRef.current = hovered;

  // Initialize Native Three.js Scene
  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 4.3);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    rendererRef.current = renderer;

    containerRef.current.appendChild(renderer.domElement);

    // 4. Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xe6f0ff, 0.65);
    scene.add(ambientLight);
    ambientLightRef.current = ambientLight;

    const spacePointLight = new THREE.PointLight(0xfff6e0, 1.4, 15);
    spacePointLight.position.set(2.5, 3.2, 3.6);
    scene.add(spacePointLight);
    spacePointLightRef.current = spacePointLight;

    const blueLight = new THREE.PointLight(0x3b82f6, 1.6, 12);
    blueLight.position.set(-3.5, 2.0, -1.8);
    scene.add(blueLight);

    const goldLight = new THREE.PointLight(0xd4af37, 1.2, 10);
    goldLight.position.set(3.0, 1.4, -2.0);
    scene.add(goldLight);

    // Studio Diffusers
    const studioKeyLight = new THREE.PointLight(0xffffff, 1.85, 14);
    studioKeyLight.position.set(0, 4.5, 2.5);
    scene.add(studioKeyLight);

    const studioLeftFill = new THREE.PointLight(0xe0ecff, 1.45, 12);
    studioLeftFill.position.set(-4.5, 2.2, 2.0);
    scene.add(studioLeftFill);

    const studioRightRim = new THREE.PointLight(0xfff1db, 1.35, 12);
    studioRightRim.position.set(4.5, 2.2, 1.5);
    scene.add(studioRightRim);

    // 5. Build 3D AD Monogram (A & D real letter geometry)
    const adGroup = new THREE.Group();
    adGroupRef.current = adGroup;
    scene.add(adGroup);

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x0e1526,
      roughness: 0.2,
      metalness: 0.92,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.14,
      metalness: 0.96,
      emissive: 0x4a3b10,
      emissiveIntensity: 0.3,
    });

    const blueCoreMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.9,
    });

    // Letter A
    const aGroup = new THREE.Group();
    aGroup.position.set(-0.48, 0, 0);

    const leftStalk = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.2), darkMetalMat);
    leftStalk.position.set(-0.24, 0, 0);
    leftStalk.rotation.z = 0.28;
    aGroup.add(leftStalk);

    const rightStalk = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.2), darkMetalMat);
    rightStalk.position.set(0.24, 0, 0);
    rightStalk.rotation.z = -0.28;
    aGroup.add(rightStalk);

    const crossbar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.2), goldMat);
    crossbar.position.set(0, -0.14, 0.02);
    aGroup.add(crossbar);

    const apex = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.2), goldMat);
    apex.position.set(0, 0.56, 0.02);
    aGroup.add(apex);

    adGroup.add(aGroup);

    // Letter D
    const dGroup = new THREE.Group();
    dGroup.position.set(0.48, 0, 0);

    const dSpine = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.25, 0.2), darkMetalMat);
    dSpine.position.set(-0.26, 0, 0);
    dGroup.add(dSpine);

    const dLoop = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.11, 24, 32, Math.PI), goldMat);
    dLoop.position.set(0.04, 0, 0);
    dLoop.rotation.y = Math.PI / 2;
    dGroup.add(dLoop);

    adGroup.add(dGroup);

    // Center Blue Core Dot
    const blueCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), blueCoreMat);
    blueCore.position.set(0, 0, 0.12);
    adGroup.add(blueCore);

    // 6. Branching Lightning Storm Group
    const lightningGroup = new THREE.Group();
    lightningGroupRef.current = lightningGroup;
    scene.add(lightningGroup);

    for (let l = 0; l < 4; l++) {
      const pts: THREE.Vector3[] = [];
      let cur = new THREE.Vector3(0, 0.35, 0);
      pts.push(cur.clone());
      for (let i = 0; i < 8; i++) {
        cur.x += (Math.random() - 0.5) * 0.7;
        cur.y += (Math.random() - 0.5) * 0.6;
        cur.z += (Math.random() - 0.5) * 0.4;
        pts.push(cur.clone());
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: l % 2 === 0 ? 0x93c5fd : 0xfef08a,
        transparent: true,
        opacity: 0.9,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      lightningGroup.add(line);
    }
    lightningGroup.visible = false;

    // 7. Luxury White Studio Cyclorama
    const studioGroup = new THREE.Group();
    studioGroupRef.current = studioGroup;
    studioGroup.position.set(0, 0, -2.5);
    scene.add(studioGroup);

    const cycloMat = new THREE.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 0.75, metalness: 0.03 });
    const cycloWall = new THREE.Mesh(new THREE.PlaneGeometry(22, 16, 16, 16), cycloMat);
    studioGroup.add(cycloWall);

    const floorMat = new THREE.MeshStandardMaterial({ color: 0xeaedf5, roughness: 0.55, metalness: 0.06 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 12), floorMat);
    floor.position.set(0, -1.8, 1.2);
    floor.rotation.x = -Math.PI / 2;
    studioGroup.add(floor);

    studioGroup.visible = false;

    // 8. Centered Full-Body 3D Akhil Model
    const characterGroup = new THREE.Group();
    characterGroupRef.current = characterGroup;
    characterGroup.position.set(0, -0.05, 0);
    scene.add(characterGroup);

    // Floor Contact Shadow
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x0c1220, transparent: true, opacity: 0.42 });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), shadowMat);
    shadow.position.set(0, -1.35, 0);
    shadow.rotation.x = -Math.PI / 2;
    characterGroup.add(shadow);

    // Character Cutout Texture
    const texLoader = new THREE.TextureLoader();
    texLoader.load("/images/akhil-3d-body.png", (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;

      texLoader.load(
        "/images/akhil-3d-depth.png",
        (depthTex) => {
          const charMat = new THREE.MeshStandardMaterial({
            map: tex,
            bumpMap: depthTex,
            bumpScale: 0.12,
            transparent: true,
            roughness: 0.36,
            metalness: 0.2,
            side: THREE.DoubleSide,
            alphaTest: 0.03,
          });
          const charPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 3.75, 48, 48), charMat);
          charPlane.position.set(0, 0.52, 0);
          characterGroup.add(charPlane);
        },
        undefined,
        () => {
          const fallbackMat = new THREE.MeshStandardMaterial({
            map: tex,
            transparent: true,
            roughness: 0.36,
            metalness: 0.2,
            side: THREE.DoubleSide,
            alphaTest: 0.03,
          });
          const charPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 3.75), fallbackMat);
          charPlane.position.set(0, 0.52, 0);
          characterGroup.add(charPlane);
        }
      );
    });
    characterGroup.visible = false;

    // Atmospheric Dust Particles
    const dustCount = 80;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount * 3; i += 3) {
      dustPos[i] = (Math.random() - 0.5) * 8;
      dustPos[i + 1] = (Math.random() - 0.5) * 6;
      dustPos[i + 2] = (Math.random() - 0.5) * 4;
    }
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({ color: 0xd4af37, size: 0.04, transparent: true, opacity: 0.45 });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // 9. 60 FPS Native RAF Animation Loop
    let clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();
      const currentPhase = phaseRef.current;
      const currentScroll = scrollRef.current;
      const isHovered = hoveredRef.current;
      const mouse = mousePosRef.current;

      dust.rotation.y += delta * 0.04;

      // Phase-Specific Transitions
      const isStudio = currentPhase === "studio" || currentPhase === "flythrough";

      if (studioGroupRef.current) studioGroupRef.current.visible = isStudio;
      if (characterGroupRef.current) characterGroupRef.current.visible = isStudio;
      if (lightningGroupRef.current) {
        lightningGroupRef.current.visible = currentPhase === "storm" || currentPhase === "flythrough";
        if (lightningGroupRef.current.visible) {
          lightningGroupRef.current.rotation.z += delta * 3.5;
        }
      }

      // AD Monogram Animation
      if (adGroupRef.current) {
        if (currentPhase === "space") {
          adGroupRef.current.visible = true;
          adGroupRef.current.rotation.y = Math.sin(elapsed * 0.6) * 0.06;
          adGroupRef.current.rotation.x = Math.sin(elapsed * 0.4) * 0.03;
          adGroupRef.current.position.y = Math.sin(elapsed * 0.8) * 0.04;

          const targetScale = isHovered ? 1.1 : 1.0;
          adGroupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
        } else if (currentPhase === "pulse") {
          adGroupRef.current.visible = true;
          adGroupRef.current.position.x = (Math.random() - 0.5) * 0.03;
          adGroupRef.current.position.y = (Math.random() - 0.5) * 0.03;
        } else if (currentPhase === "storm") {
          adGroupRef.current.visible = true;
          adGroupRef.current.rotation.y += delta * 14.0;
          adGroupRef.current.scale.lerp(new THREE.Vector3(1.45, 1.45, 1.45), 0.15);
        } else {
          adGroupRef.current.scale.lerp(new THREE.Vector3(0.001, 0.001, 0.001), 0.15);
          if (adGroupRef.current.scale.x < 0.01) adGroupRef.current.visible = false;
        }
      }

      // 3D Character World Object Animation
      if (characterGroupRef.current && isStudio) {
        const breathingY = Math.sin(elapsed * 1.6) * 0.02;
        characterGroupRef.current.position.y = -0.05 + breathingY;

        // Phase 12: Scroll-proportional rotation (0° to 160°)
        let targetRotY = 0;
        if (currentScroll <= 0.88) {
          targetRotY = (currentScroll / 0.88) * (Math.PI * 0.78);
        } else {
          const returnRatio = (currentScroll - 0.88) / 0.12;
          targetRotY = (Math.PI * 0.78) * (1 - returnRatio * 0.8);
        }

        const cursorX = mouse.x * 0.08;
        const cursorY = -mouse.y * 0.04;

        characterGroupRef.current.rotation.y = THREE.MathUtils.lerp(
          characterGroupRef.current.rotation.y,
          targetRotY + cursorX,
          0.06
        );

        characterGroupRef.current.rotation.x = THREE.MathUtils.lerp(
          characterGroupRef.current.rotation.x,
          cursorY,
          0.06
        );
      }

      // Camera Rig Travel (Space -> Flythrough -> Studio Scroll)
      if (cameraRef.current) {
        if (currentPhase === "space" || currentPhase === "pulse" || currentPhase === "storm") {
          cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, 0, 0.1);
          cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, 0, 0.1);
          cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, 4.3, 0.1);
        } else if (currentPhase === "name_reveal") {
          cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, 4.1, 0.08);
          cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, 0.05, 0.08);
        } else if (currentPhase === "flythrough") {
          cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, 1.8, 0.08);
          cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, 0.6, 0.08);
        } else if (currentPhase === "studio") {
          let targetY = 0.54;
          let targetZ = 3.9;

          if (currentScroll < 0.25) {
            targetY = 0.54 - (currentScroll / 0.25) * 0.18;
            targetZ = 3.9;
          } else if (currentScroll < 0.55) {
            targetY = 0.36 - ((currentScroll - 0.25) / 0.3) * 0.28;
            targetZ = 4.0;
          } else if (currentScroll < 0.82) {
            targetY = 0.08 - ((currentScroll - 0.55) / 0.27) * 0.3;
            targetZ = 4.2;
          } else {
            targetY = THREE.MathUtils.lerp(-0.22, -0.05, (currentScroll - 0.82) / 0.18);
            targetZ = 4.35;
          }

          cameraRef.current.position.y = THREE.MathUtils.lerp(cameraRef.current.position.y, targetY, 0.06);
          cameraRef.current.position.z = THREE.MathUtils.lerp(cameraRef.current.position.z, targetZ, 0.06);
          cameraRef.current.position.x = THREE.MathUtils.lerp(cameraRef.current.position.x, 0, 0.06);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!cameraRef.current || !rendererRef.current) return;
      cameraRef.current.aspect = window.innerWidth / window.innerHeight;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(window.innerWidth, window.innerHeight);
    };

    // Mouse Move Handler
    const handleMouseMove = (e: MouseEvent) => {
      mousePosRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (renderer.domElement && containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const isStudio = phase === "studio" || phase === "flythrough";

  return (
    <div
      className={`fixed inset-0 z-0 pointer-events-none select-none overflow-hidden transition-colors duration-1000 ${
        isStudio ? "bg-[#070b14]" : "bg-[#02040a]"
      }`}
    >
      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 pointer-events-auto" />

      {/* PHASE 2: FIRST SCREEN COMPOSITION — ONLY AD AND "AKHIL LABS" */}
      {phase === "space" && (
        <div
          onClick={onTriggerADClick}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="absolute inset-0 pointer-events-auto cursor-pointer flex flex-col items-center justify-between py-20 z-20"
        >
          <div className="h-4" />

          {/* Small label directly below the center AD monogram */}
          <div className="pt-48 text-center space-y-1">
            <div className="font-serif text-xs tracking-[0.35em] text-slate-400 font-semibold">
              AKHIL LABS
            </div>
          </div>

          <div className="h-4" />
        </div>
      )}

      {/* PHASE 5, 6 & 7: NAME REVEAL FLOATING FREELY IN 3D SPACE WITH LIGHTNING "I" */}
      {phase === "name_reveal" && (
        <div
          onClick={onTriggerNameClick}
          className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-auto cursor-pointer animate-in fade-in zoom-in-95 duration-500"
        >
          <div className="text-center space-y-3 p-4">
            {/* AKH⚡L DONDAPATI — 3D Typography floating freely in space without boxes or rectangles */}
            <div className="font-serif text-5xl sm:text-7xl lg:text-8xl font-black text-slate-100 tracking-wider flex items-center justify-center gap-2 drop-shadow-[0_0_40px_rgba(96,165,250,0.8)]">
              <span>AKH</span>
              <span className="inline-flex items-center text-[#fef08a] filter drop-shadow-[0_0_20px_#3b82f6] animate-pulse">
                <svg className="w-9 h-11 sm:w-14 sm:h-16 lg:w-16 lg:h-20 fill-current inline-block" viewBox="0 0 24 24">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </span>
              <span>L</span>
              <span className="ml-3 sm:ml-5 text-[#d4af37]">DONDAPATI</span>
            </div>

            <div className="text-xs sm:text-sm font-mono text-blue-300 tracking-[0.3em] uppercase opacity-80 pt-2">
              Click to Enter Studio
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
