"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import ThreeGlobe from "three-globe";
import { useTheme } from "@/components/providers/ThemeProvider";
import worldCountries from "@/data/world-countries-110m.json";
import continentNetwork from "@/data/continent-network.json";

interface ContinentHub {
  id: string;
  continent: string;
  iso?: string;
  lat: number;
  lng: number;
}

interface CountryFeature {
  type: string;
  properties: {
    name: string;
    continent: string;
    iso: string;
  };
  geometry: {
    type: string;
    coordinates: unknown[];
  };
}

interface ArcLink {
  index: number;
  fromId: string;
  toId: string;
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  progress: number;
}

const HUBS: ContinentHub[] = continentNetwork.hubs;
const HUB_BY_ID = new Map(HUBS.map((h) => [h.id, h]));

const ARCS: ArcLink[] = continentNetwork.connections
  .map((conn, idx) => {
    const from = HUB_BY_ID.get(conn.from);
    const to = HUB_BY_ID.get(conn.to);
    if (!from || !to) return null;
    return {
      index: idx,
      fromId: from.id,
      toId: to.id,
      startLat: from.lat,
      startLng: from.lng,
      endLat: to.lat,
      endLng: to.lng,
      progress: 0,
    };
  })
  .filter((item): item is ArcLink => item !== null);

const FEATURES = worldCountries.features as unknown as CountryFeature[];

// Sequential leg timing (ms): BD -> Europe -> Africa -> America -> Oceania
const LEG_TIMINGS = [
  { start: 700, end: 2200 },
  { start: 2550, end: 3900 },
  { start: 4250, end: 5850 },
  { start: 6200, end: 7850 },
];
const TOTAL_CYCLE_MS = 11500;
const BASE_DISTANCE = 385;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function slerpDirection(
  from: THREE.Vector3,
  to: THREE.Vector3,
  alpha: number
): THREE.Vector3 {
  const angle = from.angleTo(to);
  if (angle < 0.0001) return to.clone().normalize();
  const axis = new THREE.Vector3().crossVectors(from, to);
  if (axis.lengthSq() < 1e-8) {
    axis.set(0, 1, 0);
  } else {
    axis.normalize();
  }
  return from.clone().applyAxisAngle(axis, angle * alpha).normalize();
}

function isFeatureLit(feature: CountryFeature, arrivedStep: number): boolean {
  const iso = feature.properties?.iso;
  const continent = feature.properties?.continent;
  if (iso === "BD") return true;
  if (arrivedStep >= 1 && continent === "Europe") return true;
  if (arrivedStep >= 2 && continent === "Africa") return true;
  if (
    arrivedStep >= 3 &&
    (continent === "North America" || continent === "South America")
  ) {
    return true;
  }
  if (arrivedStep >= 4 && continent === "Oceania") return true;
  return false;
}

const FLAG_SVG_CLASS =
  "block h-7 w-[42px] sm:h-8 sm:w-12 shrink-0";

function FlagSvg({ id }: { id: string }) {
  switch (id) {
    case "bd":
      return (
        <svg viewBox="0 0 24 16" className={FLAG_SVG_CLASS} aria-hidden="true">
          <rect width="24" height="16" fill="#006A4E" />
          <circle cx="10.5" cy="8" r="4.5" fill="#F42A41" />
        </svg>
      );
    case "europe":
      return (
        <svg viewBox="0 0 24 16" className={FLAG_SVG_CLASS} aria-hidden="true">
          <rect width="24" height="16" fill="#003399" />
          <circle cx="12" cy="8" r="4.6" fill="none" stroke="#FFCC00" strokeWidth="1.2" strokeDasharray="1 1.4" />
        </svg>
      );
    case "africa":
      return (
        <svg viewBox="0 0 24 16" className={FLAG_SVG_CLASS} aria-hidden="true">
          <rect width="24" height="16" fill="#008751" />
          <circle cx="12" cy="8" r="4.2" fill="#FFFFFF" opacity="0.92" />
          <path
            d="M10.4 4.8h3.4l1.2 1.8-.9 1.6.4 2.1-1.8 1.5-.8-2.2-1.3-.9-.5-2.1z"
            fill="#008751"
          />
          <circle cx="12" cy="8" r="5.3" fill="none" stroke="#FCD116" strokeWidth="0.9" strokeDasharray="0.9 1.1" />
        </svg>
      );
    case "america":
      return (
        <svg viewBox="0 0 24 16" className={FLAG_SVG_CLASS} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="2.3" fill="#B22234" />
          <rect y="4.6" width="24" height="2.3" fill="#B22234" />
          <rect y="9.2" width="24" height="2.3" fill="#B22234" />
          <rect y="13.7" width="24" height="2.3" fill="#B22234" />
          <rect width="10.5" height="8.5" fill="#3C3B6E" />
          <circle cx="3" cy="2.5" r="0.65" fill="#FFFFFF" />
          <circle cx="5.5" cy="2.5" r="0.65" fill="#FFFFFF" />
          <circle cx="8" cy="2.5" r="0.65" fill="#FFFFFF" />
          <circle cx="4.2" cy="4.4" r="0.65" fill="#FFFFFF" />
          <circle cx="6.8" cy="4.4" r="0.65" fill="#FFFFFF" />
          <circle cx="3" cy="6.2" r="0.65" fill="#FFFFFF" />
          <circle cx="5.5" cy="6.2" r="0.65" fill="#FFFFFF" />
          <circle cx="8" cy="6.2" r="0.65" fill="#FFFFFF" />
        </svg>
      );
    case "oceania":
    default:
      return (
        <svg viewBox="0 0 24 16" className={FLAG_SVG_CLASS} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <rect width="11" height="8" fill="#012169" />
          <path d="M0 0L11 8M11 0L0 8" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M0 0L11 8M11 0L0 8" stroke="#C8102E" strokeWidth="0.7" />
          <path d="M5.5 0V8M0 4H11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M5.5 0V8M0 4H11" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="17.5" cy="4" r="0.9" fill="#FFFFFF" />
          <circle cx="20" cy="7" r="0.8" fill="#FFFFFF" />
          <circle cx="15" cy="7.5" r="0.8" fill="#FFFFFF" />
          <circle cx="17.5" cy="11.5" r="0.9" fill="#FFFFFF" />
          <circle cx="5.5" cy="12" r="1.2" fill="#FFFFFF" />
        </svg>
      );
  }
}

export default function HeroGlobeCanvas({
  continentNames,
  fallbackLabels,
  onGlobeDiameterChange,
  onReadyChange,
}: {
  continentNames: Record<string, string>;
  fallbackLabels: {
    fallbackTitle: string;
    fallbackSubtitle: string;
  };
  onGlobeDiameterChange?: (diameterPx: number) => void;
  onReadyChange?: (ready: boolean) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const onDiameterRef = useRef(onGlobeDiameterChange);
  const onReadyRef = useRef(onReadyChange);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [webglError, setWebglError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [arrivedStep, setArrivedStep] = useState(0);

  const globeRef = useRef<ThreeGlobe | null>(null);
  const globeMaterialRef = useRef<THREE.MeshPhongMaterial | null>(null);
  const texturesRef = useRef<{
    day: THREE.Texture | null;
    night: THREE.Texture | null;
    bump: THREE.Texture | null;
    water: THREE.Texture | null;
  }>({ day: null, night: null, bump: null, water: null });
  const ambientLightRef = useRef<THREE.AmbientLight | null>(null);
  const arrivedStepRef = useRef(0);
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    onDiameterRef.current = onGlobeDiameterChange;
  }, [onGlobeDiameterChange]);

  useEffect(() => {
    onReadyRef.current = onReadyChange;
  }, [onReadyChange]);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const applyLayerColors = useCallback(
    (globe: ThreeGlobe, step: number, dark: boolean) => {
      globe
        .atmosphereColor(dark ? "#38bdf8" : "#60a5fa")
        .polygonStrokeColor((d: object) => {
          const feature = d as CountryFeature;
          if (isFeatureLit(feature, step)) {
            return dark
              ? "rgba(198, 244, 50, 0.75)"
              : "rgba(255, 255, 255, 0.55)";
          }
          return dark
            ? "rgba(255, 255, 255, 0.16)"
            : "rgba(255, 255, 255, 0.25)";
        })
        .arcColor(() =>
          dark ? ["#C6F432", "#38bdf8"] : ["#ea580c", "#dc2626"]
        )
        .pointColor(() => (dark ? "#C6F432" : "#dc2626"))
        .ringColor(() => (t: number) => {
          const alpha = Math.max(0, 1 - t);
          return dark
            ? `rgba(198, 244, 50, ${alpha})`
            : `rgba(220, 38, 38, ${alpha})`;
        });
    },
    []
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        setWebglError(true);
        onReadyRef.current?.(true);
      });
      return;
    }

    let width = Math.max(container.clientWidth, 300);
    let height = Math.max(container.clientHeight, 300);
    let aspect = width / height;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.cursor = "grab";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, aspect, 0.1, 2000);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    ambientLightRef.current = ambientLight;
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xf0f9ff, 0x334155, 1.0);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    sunLight.position.set(220, 140, 260);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xbfdbfe, 0.85);
    rimLight.position.set(-220, 80, -200);
    scene.add(rimLight);

    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      bumpScale: 3.2,
      specular: new THREE.Color(isDarkRef.current ? 0x38bdf8 : 0x93c5fd),
      shininess: isDarkRef.current ? 16 : 22,
      emissive: new THREE.Color(isDarkRef.current ? 0x0f172a : 0x1e293b),
      emissiveIntensity: isDarkRef.current ? 0.32 : 0.14,
    });
    globeMaterialRef.current = globeMaterial;

    ARCS.forEach((arc) => {
      arc.progress = 0;
    });

    const globe = new ThreeGlobe({ animateIn: false })
      .globeMaterial(globeMaterial)
      .showGlobe(true)
      .showGraticules(false)
      .showAtmosphere(true)
      .atmosphereAltitude(0.11)
      .polygonsData(FEATURES)
      .polygonCapColor(() => "rgba(0, 0, 0, 0)")
      .polygonSideColor(() => "rgba(0, 0, 0, 0)")
      .polygonAltitude(0.006)
      .polygonsTransitionDuration(0)
      .arcsData(ARCS)
      .arcStartLat((d) => (d as ArcLink).startLat)
      .arcStartLng((d) => (d as ArcLink).startLng)
      .arcEndLat((d) => (d as ArcLink).endLat)
      .arcEndLng((d) => (d as ArcLink).endLng)
      .arcAltitudeAutoScale(0.3)
      .arcCurveResolution(64)
      .arcStroke(1.25)
      .arcDashLength(1.05)
      .arcDashGap(100)
      .arcDashInitialGap((d) => 1.02 - (d as ArcLink).progress * 1.02)
      .arcDashAnimateTime(0)
      .arcsTransitionDuration(0)
      .pointsData(HUBS.slice(0, 1))
      .pointLat((d) => (d as ContinentHub).lat)
      .pointLng((d) => (d as ContinentHub).lng)
      .pointAltitude(0.025)
      .pointRadius(0.95)
      .pointsTransitionDuration(0)
      .ringsData(HUBS.slice(0, 1))
      .ringLat((d) => (d as ContinentHub).lat)
      .ringLng((d) => (d as ContinentHub).lng)
      .ringAltitude(0.015)
      .ringMaxRadius(5.8)
      .ringPropagationSpeed(2.2)
      .ringRepeatPeriod(1500);

    globeRef.current = globe;
    scene.add(globe);
    applyLayerColors(globe, 0, isDarkRef.current);

    const hubDirections = HUBS.map((hub) => {
      const c = globe.getCoords(hub.lat, hub.lng, 0.03);
      return {
        hub,
        surfaceVec: new THREE.Vector3(c.x, c.y, c.z),
        unitDir: new THREE.Vector3(c.x, c.y, c.z).normalize(),
      };
    });

    const getScaledDistance = (w: number, h: number) => {
      const currentAspect = w / h;
      if (w >= 768) {
        const minAspect = 1.65;
        const factor =
          currentAspect < minAspect
            ? minAspect / Math.max(currentAspect, 0.85)
            : 1;
        return BASE_DISTANCE * factor;
      }
      return currentAspect < 1
        ? BASE_DISTANCE / Math.max(currentAspect * 0.92, 0.58)
        : BASE_DISTANCE;
    };

    const reportDiameter = (w: number, h: number) => {
      const dist = getScaledDistance(w, h);
      const fovRad = (camera.fov * Math.PI) / 180;
      const visibleHeightWorld = 2 * dist * Math.tan(fovRad / 2);
      const diameterPx = Math.round((208 / visibleHeightWorld) * h);
      onDiameterRef.current?.(diameterPx);
    };

    camera.position.copy(
      hubDirections[0].unitDir
        .clone()
        .multiplyScalar(getScaledDistance(width, height))
    );
    camera.lookAt(0, 0, 0);
    reportDiameter(width, height);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = false;
    controls.autoRotateSpeed = 0.45;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.84;

    let userControlledUntil = 0;
    let isDragging = false;

    const handleControlStart = () => {
      isDragging = true;
      renderer.domElement.style.cursor = "grabbing";
      controls.autoRotate = false;
      userControlledUntil = performance.now() + 4500;
    };

    const handleControlEnd = () => {
      isDragging = false;
      renderer.domElement.style.cursor = "grab";
      userControlledUntil = performance.now() + 4500;
    };

    controls.addEventListener("start", handleControlStart);
    controls.addEventListener("end", handleControlEnd);

    let isVisible = true;
    let texturesReady = false;
    let rafId = 0;
    let elapsedMs = 0;
    let lastTimestamp = performance.now();

    const tempProj = new THREE.Vector3();
    const tempNormal = new THREE.Vector3();
    const tempToCamera = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(now - lastTimestamp, 100);
      lastTimestamp = now;

      if (!isVisible || !texturesReady) return;

      elapsedMs = (elapsedMs + dt) % TOTAL_CYCLE_MS;

      let nextArrived = 0;
      let anyProgressChanged = false;
      let targetDir = hubDirections[0].unitDir;

      for (let i = 0; i < LEG_TIMINGS.length; i++) {
        const { start, end } = LEG_TIMINGS[i];
        let nextProgress = 0;
        if (elapsedMs >= end) {
          nextProgress = 1;
          nextArrived = i + 1;
        } else if (elapsedMs > start) {
          const raw = (elapsedMs - start) / (end - start);
          nextProgress = easeInOutCubic(raw);
          targetDir = slerpDirection(
            hubDirections[i].unitDir,
            hubDirections[i + 1].unitDir,
            nextProgress
          );
        }
        if (Math.abs(ARCS[i].progress - nextProgress) > 0.0005) {
          ARCS[i].progress = nextProgress;
          anyProgressChanged = true;
        }
      }

      if (elapsedMs >= LEG_TIMINGS[3].end) {
        targetDir = hubDirections[4].unitDir;
      } else if (elapsedMs < LEG_TIMINGS[0].start) {
        targetDir = hubDirections[0].unitDir;
      } else {
        for (let i = 0; i < LEG_TIMINGS.length; i++) {
          const cur = LEG_TIMINGS[i];
          const next = LEG_TIMINGS[i + 1];
          if (next && elapsedMs >= cur.end && elapsedMs <= next.start) {
            targetDir = hubDirections[i + 1].unitDir;
            break;
          }
        }
      }

      if (anyProgressChanged) {
        globe.arcDashInitialGap((d) => 1.02 - (d as ArcLink).progress * 1.02);
      }

      if (nextArrived !== arrivedStepRef.current) {
        arrivedStepRef.current = nextArrived;
        setArrivedStep(nextArrived);
        const unlockedHubs = HUBS.slice(0, nextArrived + 1);
        globe.pointsData(unlockedHubs).ringsData(unlockedHubs);
        applyLayerColors(globe, nextArrived, isDarkRef.current);
      }

      if (!isDragging && now > userControlledUntil) {
        const dist = getScaledDistance(width, height);
        if (elapsedMs >= LEG_TIMINGS[3].end) {
          controls.autoRotate = true;
        } else {
          controls.autoRotate = false;
          const curDir = camera.position.clone().normalize();
          const blended = slerpDirection(curDir, targetDir, 0.045);
          camera.position.copy(blended.multiplyScalar(dist));
        }
      }

      controls.update();
      globe.setPointOfView(camera);
      renderer.render(scene, camera);

      for (const item of hubDirections) {
        const el = markerRefs.current[item.hub.id];
        if (!el) continue;

        tempNormal.copy(item.surfaceVec).normalize();
        tempToCamera.copy(camera.position).sub(item.surfaceVec).normalize();
        const facing = tempNormal.dot(tempToCamera);

        if (facing <= 0.1) {
          el.style.opacity = "0";
          continue;
        }

        tempProj.copy(item.surfaceVec).project(camera);
        const sx = (tempProj.x * 0.5 + 0.5) * width;
        const sy = (-tempProj.y * 0.5 + 0.5) * height;
        el.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -130%)`;
        el.style.opacity = "1";
      }
    };

    // Preload primary textures before revealing the globe so there is zero flash or jump
    const loader = new THREE.TextureLoader();
    const initialDark = isDarkRef.current;
    const primaryUrl = initialDark
      ? "/textures/earth-night.jpg"
      : "/textures/earth-day.jpg";
    const secondaryUrl = initialDark
      ? "/textures/earth-day.jpg"
      : "/textures/earth-night.jpg";

    Promise.all([
      loader.loadAsync(primaryUrl),
      loader.loadAsync("/textures/earth-topology.png"),
      loader.loadAsync("/textures/earth-water.png"),
    ])
      .then(([primaryTex, bumpTex, waterTex]) => {
        if (disposed) {
          primaryTex.dispose();
          bumpTex.dispose();
          waterTex.dispose();
          return;
        }

        primaryTex.colorSpace = THREE.SRGBColorSpace;
        if (initialDark) {
          texturesRef.current.night = primaryTex;
        } else {
          texturesRef.current.day = primaryTex;
        }
        texturesRef.current.bump = bumpTex;
        texturesRef.current.water = waterTex;

        globeMaterial.map = primaryTex;
        globeMaterial.bumpMap = bumpTex;
        globeMaterial.specularMap = waterTex;
        globeMaterial.needsUpdate = true;

        // Paint the first complete textured frame before fading in
        controls.update();
        globe.setPointOfView(camera);
        renderer.render(scene, camera);

        texturesReady = true;
        lastTimestamp = performance.now();
        elapsedMs = 0;
        setIsReady(true);
        onReadyRef.current?.(true);

        // Load alternate theme texture quietly in background
        loader
          .loadAsync(secondaryUrl)
          .then((altTex) => {
            if (disposed) {
              altTex.dispose();
              return;
            }
            altTex.colorSpace = THREE.SRGBColorSpace;
            if (initialDark) {
              texturesRef.current.day = altTex;
            } else {
              texturesRef.current.night = altTex;
            }
            if (isDarkRef.current !== initialDark) {
              globeMaterial.map = altTex;
              globeMaterial.needsUpdate = true;
            }
          })
          .catch(() => {
            // ignore optional alternate texture error
          });
      })
      .catch(() => {
        if (!disposed) {
          texturesReady = true;
          setIsReady(true);
          onReadyRef.current?.(true);
        }
      });

    rafId = requestAnimationFrame(animate);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = Math.max(entry.contentRect.width, 300);
        height = Math.max(entry.contentRect.height, 300);
        aspect = width / height;
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
        camera.position.setLength(getScaledDistance(width, height));
        renderer.setSize(width, height);
        reportDiameter(width, height);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        lastTimestamp = performance.now();
        if (isVisible) {
          globe.resumeAnimation();
        } else {
          globe.pauseAnimation();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      controls.removeEventListener("start", handleControlStart);
      controls.removeEventListener("end", handleControlEnd);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.dispose();
      texturesRef.current.day?.dispose();
      texturesRef.current.night?.dispose();
      texturesRef.current.bump?.dispose();
      texturesRef.current.water?.dispose();
      globeMaterial.dispose();
      globe._destructor();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      globeRef.current = null;
      globeMaterialRef.current = null;
      texturesRef.current = { day: null, night: null, bump: null, water: null };
      ambientLightRef.current = null;
    };
  }, [applyLayerColors]);

  useEffect(() => {
    const globe = globeRef.current;
    const material = globeMaterialRef.current;
    const textures = texturesRef.current;
    if (!globe || !material) return;

    if (ambientLightRef.current) {
      ambientLightRef.current.intensity = isDark ? 1.05 : 1.35;
    }

    const activeTex = isDark ? textures.night : textures.day;
    if (activeTex) {
      material.map = activeTex;
    }
    material.specular.setHex(isDark ? 0x38bdf8 : 0x93c5fd);
    material.shininess = isDark ? 16 : 22;
    material.emissive.setHex(isDark ? 0x0f172a : 0x1e293b);
    material.emissiveIntensity = isDark ? 0.32 : 0.14;
    material.needsUpdate = true;

    applyLayerColors(globe, arrivedStepRef.current, isDark);
  }, [isDark, applyLayerColors]);

  if (webglError) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
        <p className="font-display text-lg font-semibold text-foreground">
          {fallbackLabels.fallbackTitle}
        </p>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
          {fallbackLabels.fallbackSubtitle}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden transition-all duration-700 ease-out ${
        isReady ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"
      }`}
    >
      <div
        ref={containerRef}
        className="h-full w-full touch-pan-y select-none"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, #000 6%, #000 94%, transparent 100%), linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, #000 6%, #000 94%, transparent 100%), linear-gradient(to right, transparent 0%, #000 4%, #000 96%, transparent 100%)",
          maskComposite: "intersect",
        }}
        aria-label="Interactive 3D world network globe"
      />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {HUBS.map((hub, idx) => {
          const isUnlocked = isReady && arrivedStep >= idx;
          const label = continentNames[hub.id] || hub.continent;
          return (
            <div
              key={hub.id}
              ref={(el) => {
                markerRefs.current[hub.id] = el;
              }}
              style={{ opacity: 0, left: 0, top: 0 }}
              className="absolute transition-opacity duration-200 will-change-transform"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.25, y: 14 }}
                animate={
                  isUnlocked
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 0, scale: 0.25, y: 14 }
                }
                transition={
                  isUnlocked
                    ? { type: "spring", stiffness: 460, damping: 20, mass: 0.7 }
                    : { duration: 0.2, ease: "easeOut" }
                }
                className="relative inline-flex origin-bottom items-center justify-center overflow-hidden rounded-[4px] border border-white shadow-[0_4px_12px_rgba(0,0,0,0.32)]"
              >
                <FlagSvg id={hub.id} />
                <span className="sr-only">{label}</span>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
