'use client';

import { useEffect, useRef, useState } from 'react';
import Image, { getImageProps, type StaticImageData } from 'next/image';
import * as THREE from 'three';
import {
  type Type_UserStage,
  UserStages
} from '@healthkoins/config/UserStages';
import { Badge } from '@healthkoins/design/components/badge';
import { Button } from '@healthkoins/design/components/button';
import { Progress } from '@healthkoins/design/components/progress';
import {
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Sparkles
} from '@healthkoins/design/icons';
import {
  ImageAvatarLevel1,
  ImageAvatarLevel2,
  ImageAvatarLevel3,
  ImageAvatarLevel4,
  ImageAvatarLevel5,
  ImageAvatarLevel6,
  ImageAvatarLevel7,
  ImageAvatarLevel8,
  ImageAvatarLevel9,
  ImageAvatarLevel10,
  ImageAvatarLevel11,
  ImageAvatarLevel12,
  ImageAvatarLevel13,
  ImageAvatarLevel14,
  ImageAvatarLevel15,
  ImageAvatarLevel16,
  ImageAvatarLevel17,
  ImageAvatarLevel18,
  ImageAvatarLevel19,
  ImageAvatarLevel20,
  ImageBrandCoin
} from '@healthkoins/design/images';
import { cn } from '@healthkoins/design/lib/utils';
import '@/styles/pages/home/HomeLevelCarousel.css';

type Level = Type_UserStage & { avatar: StaticImageData };

type CarouselApi = { goTo: (index: number) => void };

type Card = {
  level: Level;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  reflection: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  avatar: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
};

const AVATARS: readonly StaticImageData[] = [
  ImageAvatarLevel1,
  ImageAvatarLevel2,
  ImageAvatarLevel3,
  ImageAvatarLevel4,
  ImageAvatarLevel5,
  ImageAvatarLevel6,
  ImageAvatarLevel7,
  ImageAvatarLevel8,
  ImageAvatarLevel9,
  ImageAvatarLevel10,
  ImageAvatarLevel11,
  ImageAvatarLevel12,
  ImageAvatarLevel13,
  ImageAvatarLevel14,
  ImageAvatarLevel15,
  ImageAvatarLevel16,
  ImageAvatarLevel17,
  ImageAvatarLevel18,
  ImageAvatarLevel19,
  ImageAvatarLevel20
];

const LEVELS: readonly Level[] = UserStages.flatMap((stage, index) => {
  const avatar = AVATARS[index];
  return avatar ? [{ ...stage, avatar }] : [];
});

const COUNT = LEVELS.length;
const MAX_COINS = LEVELS.at(-1)?.minCoins ?? 1;
const FINAL_LEVEL_NAME = LEVELS.at(-1)?.name ?? '';
const COSMIC_LEVEL = 11;
const AUTOPLAY_MS = 4500;

const ACCENT_EARTH = '#e5c77c';
const ACCENT_COSMIC = '#b8a9ff';
const SERIF = 'Merriweather, Georgia, serif';
const SANS = 'Mulish, system-ui, sans-serif';

// Card texture is drawn on a 512x704 logical canvas at 1.25x resolution
const CARD_LOGICAL_W = 512;
const CARD_LOGICAL_H = 704;
const CARD_RESOLUTION = 1.25;

const FOV = 35;
// Cards span only part of the ring so the last level never sits beside the first
const STEP = (Math.PI * 2) / 28;
const RADIUS = 11.5;
const CARD_WIDTH = 2;
const CARD_HEIGHT = (CARD_WIDTH * CARD_LOGICAL_H) / CARD_LOGICAL_W;
const CARD_Y = 0.35;
const FLOOR_Y = CARD_Y - CARD_HEIGHT / 2 - 0.08;
const CAMERA_LIFT = CARD_Y + 0.15;
const EASE = 0.09;

// Avatar window inside the card artwork, in logical canvas pixels
const WINDOW_INSET = 24;
const WINDOW_SIZE = 464;
const AVATAR_SIZE = (WINDOW_SIZE / CARD_LOGICAL_W) * CARD_WIDTH;
const AVATAR_Y =
  CARD_HEIGHT / 2 -
  ((WINDOW_INSET + WINDOW_SIZE / 2) / CARD_LOGICAL_H) * CARD_HEIGHT;
const PARALLAX_ZOOM = 0.8;
const PARALLAX_SHIFT = 0.065;

const PARTICLE_LAYERS = [
  {
    count: 600,
    width: 30,
    height: 12,
    nearZ: RADIUS - 3,
    farZ: RADIUS - 14,
    size: 0.24,
    opacity: 0.75,
    flow: 1.2
  },
  {
    count: 160,
    width: 14,
    height: 6,
    nearZ: RADIUS + 3,
    farZ: RADIUS - 2,
    size: 0.12,
    opacity: 0.9,
    flow: 2.4
  }
];
const WIND = 0.12;

const clampIndex = (value: number) => Math.min(COUNT - 1, Math.max(0, value));

const accentFor = (level: number) =>
  level >= COSMIC_LEVEL ? ACCENT_COSMIC : ACCENT_EARTH;

const createRenderer = () => {
  try {
    return new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    return null;
  }
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new window.Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

const optimizedSrc = (src: StaticImageData, width: number) =>
  getImageProps({ src, alt: '', width }).props.src;

const createGradientCanvas = (
  width: number,
  height: number,
  paint: (context: CanvasRenderingContext2D) => void
) => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (context) {
    paint(context);
  }
  return canvas;
};

const createGlowCanvas = () =>
  createGradientCanvas(128, 128, (context) => {
    const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.35, 'rgba(255,255,255,0.35)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 128, 128);
  });

// Opaque near the card's bottom edge once the reflection is flipped
const createFadeCanvas = () =>
  createGradientCanvas(4, 128, (context) => {
    const gradient = context.createLinearGradient(0, 0, 0, 128);
    gradient.addColorStop(0, 'rgb(0,0,0)');
    gradient.addColorStop(0.55, 'rgb(0,0,0)');
    gradient.addColorStop(1, 'rgb(150,150,150)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 4, 128);
  });

const drawCard = (
  level: Level,
  avatar: HTMLImageElement | null,
  coin: HTMLImageElement | null
) =>
  createGradientCanvas(
    CARD_LOGICAL_W * CARD_RESOLUTION,
    CARD_LOGICAL_H * CARD_RESOLUTION,
    (context) => {
      const accent = accentFor(level.level);
      const centerX = CARD_LOGICAL_W / 2;
      context.scale(CARD_RESOLUTION, CARD_RESOLUTION);

      const body = context.createLinearGradient(0, 0, 0, CARD_LOGICAL_H);
      body.addColorStop(0, '#1d3125');
      body.addColorStop(1, '#0b160f');
      context.beginPath();
      context.roundRect(4, 4, CARD_LOGICAL_W - 8, CARD_LOGICAL_H - 8, 44);
      context.fillStyle = body;
      context.fill();
      const border = context.createLinearGradient(
        0,
        0,
        CARD_LOGICAL_W,
        CARD_LOGICAL_H
      );
      border.addColorStop(0, accent);
      border.addColorStop(0.5, 'rgba(255,255,255,0.12)');
      border.addColorStop(1, accent);
      context.lineWidth = 6;
      context.strokeStyle = border;
      context.stroke();

      context.save();
      context.beginPath();
      context.roundRect(
        WINDOW_INSET,
        WINDOW_INSET,
        WINDOW_SIZE,
        WINDOW_SIZE,
        30
      );
      context.clip();
      if (avatar) {
        context.drawImage(
          avatar,
          WINDOW_INSET,
          WINDOW_INSET,
          WINDOW_SIZE,
          WINDOW_SIZE
        );
      } else {
        // Leave a hole so the separate parallax avatar layer shows through
        context.clearRect(WINDOW_INSET, WINDOW_INSET, WINDOW_SIZE, WINDOW_SIZE);
      }
      const shade = context.createLinearGradient(0, 330, 0, 488);
      shade.addColorStop(0, 'rgba(11,22,15,0)');
      shade.addColorStop(1, 'rgba(11,22,15,0.9)');
      context.fillStyle = shade;
      context.fillRect(24, 330, 464, 158);
      context.restore();

      const label = `Level ${level.level}`;
      context.font = `700 26px ${SANS}`;
      context.textBaseline = 'middle';
      const labelWidth = context.measureText(label).width + 40;
      context.beginPath();
      context.roundRect(44, 44, labelWidth, 50, 25);
      context.fillStyle = 'rgba(11,22,15,0.82)';
      context.fill();
      context.lineWidth = 2;
      context.strokeStyle = accent;
      context.stroke();
      context.fillStyle = accent;
      context.textAlign = 'left';
      context.fillText(label, 64, 70);

      let nameSize = 40;
      context.font = `700 ${nameSize}px ${SERIF}`;
      while (context.measureText(level.name).width > 450 && nameSize > 22) {
        nameSize -= 2;
        context.font = `700 ${nameSize}px ${SERIF}`;
      }
      context.textAlign = 'center';
      context.fillStyle = '#f6f1e3';
      context.fillText(level.name, centerX, 548);

      const coins = `${level.minCoins.toLocaleString('en-US')} HK`;
      context.font = `800 30px ${SANS}`;
      const coinSize = coin ? 34 : 0;
      const gap = coin ? 12 : 0;
      const rowWidth = coinSize + gap + context.measureText(coins).width;
      const rowX = centerX - rowWidth / 2;
      if (coin) {
        context.drawImage(coin, rowX, 610 - coinSize / 2, coinSize, coinSize);
      }
      context.textAlign = 'left';
      context.fillStyle = accent;
      context.fillText(coins, rowX + coinSize + gap, 612);

      context.font = `600 20px ${SANS}`;
      context.textAlign = 'center';
      context.fillStyle = 'rgba(246,241,227,0.55)';
      context.fillText(
        level.minCoins === 0 ? 'Starting level' : 'Coins required',
        centerX,
        656
      );
    }
  );

export default function HomeLevelCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<CarouselApi | null>(null);
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }
    const renderer = createRenderer();
    if (!renderer) {
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const canvas = renderer.domElement;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    canvas.classList.add('stage-canvas');
    canvas.setAttribute('aria-hidden', 'true');
    stage.appendChild(canvas);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T) => {
      disposables.push(item);
      return item;
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    const ring = new THREE.Group();
    scene.add(ring);

    const accent = new THREE.Color(ACCENT_EARTH);
    const accentTarget = new THREE.Color(ACCENT_EARTH);
    const glowTexture = track(new THREE.CanvasTexture(createGlowCanvas()));
    const fadeTexture = track(new THREE.CanvasTexture(createFadeCanvas()));
    const cardGeometry = track(
      new THREE.PlaneGeometry(CARD_WIDTH, CARD_HEIGHT)
    );
    const avatarGeometry = track(
      new THREE.PlaneGeometry(AVATAR_SIZE, AVATAR_SIZE)
    );

    const cards: Card[] = LEVELS.map((level, cardIndex) => {
      const angle = cardIndex * STEP;
      const holder = new THREE.Group();
      holder.position.set(
        Math.sin(angle) * RADIUS,
        0,
        Math.cos(angle) * RADIUS
      );
      holder.rotation.y = angle;
      const mesh = new THREE.Mesh(
        cardGeometry,
        track(
          new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0
          })
        )
      );
      mesh.userData.index = cardIndex;
      mesh.renderOrder = 1;
      const avatar = new THREE.Mesh(
        avatarGeometry,
        track(
          new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0
          })
        )
      );
      avatar.position.set(0, AVATAR_Y, -0.01);
      mesh.add(avatar);
      const reflection = new THREE.Mesh(
        cardGeometry,
        track(
          new THREE.MeshBasicMaterial({
            transparent: true,
            opacity: 0,
            alphaMap: fadeTexture,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        )
      );
      holder.add(mesh, reflection);
      ring.add(holder);
      return { level, mesh, avatar, reflection };
    });

    const additive = {
      map: glowTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    };

    const halo = new THREE.Sprite(
      track(new THREE.SpriteMaterial({ ...additive, opacity: 0.55 }))
    );
    halo.scale.set(7, 7, 1);
    halo.position.set(0, CARD_Y + 0.2, RADIUS - 0.8);
    scene.add(halo);

    const spotlight = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1, 1)),
      track(new THREE.MeshBasicMaterial({ ...additive, opacity: 0.7 }))
    );
    spotlight.rotation.x = -Math.PI / 2;
    spotlight.scale.set(5, 3, 1);
    spotlight.position.set(0, FLOOR_Y, RADIUS);
    scene.add(spotlight);

    const orbits = [
      { inner: RADIUS - 0.02, outer: RADIUS + 0.02, opacity: 0.45 },
      { inner: RADIUS + 1.2, outer: RADIUS + 1.23, opacity: 0.18 }
    ].map(({ inner, outer, opacity }) => {
      const orbit = new THREE.Mesh(
        track(new THREE.RingGeometry(inner, outer, 160)),
        track(
          new THREE.MeshBasicMaterial({
            transparent: true,
            opacity,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          })
        )
      );
      orbit.rotation.x = -Math.PI / 2;
      orbit.position.y = FLOOR_Y;
      scene.add(orbit);
      return orbit;
    });

    const particleFields = PARTICLE_LAYERS.map((layer) => {
      const geometry = track(new THREE.BufferGeometry());
      const positions = new THREE.BufferAttribute(
        new Float32Array(layer.count * 3),
        3
      );
      const speeds = Array.from(
        { length: layer.count },
        () => 0.1 + Math.random() * 0.35
      );
      for (let i = 0; i < layer.count; i += 1) {
        positions.setXYZ(
          i,
          (Math.random() - 0.5) * layer.width,
          CARD_Y + (Math.random() - 0.5) * layer.height,
          layer.farZ + Math.random() * (layer.nearZ - layer.farZ)
        );
      }
      geometry.setAttribute('position', positions);
      const material = track(
        new THREE.PointsMaterial({
          ...additive,
          size: layer.size,
          opacity: layer.opacity
        })
      );
      const points = new THREE.Points(geometry, material);
      // Drawn after the cards so depth testing hides specks behind them
      points.renderOrder = 2;
      scene.add(points);
      return { layer, positions, speeds, material };
    });

    const tinted = [
      halo.material,
      spotlight.material,
      ...particleFields.map((field) => field.material),
      ...orbits.map((orbit) => orbit.material)
    ];

    let target = 0;
    let current = 0;
    let frame = 0;
    let inView = false;
    let disposed = false;
    let last = performance.now();

    const layout = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) {
        return;
      }
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      const fitHeight = CARD_HEIGHT / (tan * 1.2);
      const fitWidth = (CARD_WIDTH * 0.85) / (tan * camera.aspect);
      camera.position.set(
        0,
        CAMERA_LIFT,
        RADIUS + Math.max(fitHeight, fitWidth)
      );
      camera.lookAt(0, CARD_Y - 0.15, RADIUS);
      camera.updateProjectionMatrix();
    };

    const tick = (now: number) => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      const time = reducedMotion ? 0 : now / 1000;
      const ease = reducedMotion ? 1 : 1 - (1 - EASE) ** (delta * 60);
      const previous = current;
      current += (target - current) * ease;
      const travel = current - previous;
      ring.rotation.y = -current * STEP;

      const nearest = LEVELS[clampIndex(Math.round(current))];
      accentTarget.set(accentFor(nearest?.level ?? 1));
      accent.lerp(accentTarget, reducedMotion ? 1 : 0.06);
      for (const material of tinted) {
        material.color.copy(accent);
      }

      for (const [cardIndex, card] of cards.entries()) {
        const angle = cardIndex * STEP - current * STEP;
        const relative = Math.atan2(Math.sin(angle), Math.cos(angle));
        const focus = Math.max(0, 1 - Math.abs(relative) / STEP);
        const opacity = THREE.MathUtils.smoothstep(Math.cos(relative), 0.7, 1);
        const scale = 1 + focus * 0.08;
        const y = CARD_Y + focus * (0.2 + Math.sin(time * 1.6) * 0.06);

        card.mesh.position.y = y;
        card.mesh.scale.set(scale, scale, 1);
        card.mesh.material.opacity = opacity;
        card.mesh.material.color.setScalar(0.45 + focus * 0.55);
        card.reflection.position.y = FLOOR_Y * 2 - y;
        card.reflection.scale.set(scale, -scale, 1);
        card.reflection.material.opacity = opacity * 0.3;
        card.reflection.material.color.setScalar(0.45 + focus * 0.55);
        card.avatar.material.opacity = opacity;
        card.avatar.material.color.setScalar(0.45 + focus * 0.55);
        const parallax = THREE.MathUtils.clamp(relative / STEP, -1.5, 1.5);
        card.avatar.material.map?.offset.setX(
          (1 - PARALLAX_ZOOM) / 2 - parallax * PARALLAX_SHIFT
        );
      }

      if (!reducedMotion) {
        for (const { layer, positions, speeds } of particleFields) {
          const halfWidth = layer.width / 2;
          const top = CARD_Y + layer.height / 2;
          const drift = WIND * delta - travel * layer.flow;
          for (let i = 0; i < layer.count; i += 1) {
            let x = positions.getX(i) + drift + Math.sin(time + i) * 0.002;
            let y = positions.getY(i) + (speeds[i] ?? 0) * delta;
            if (x > halfWidth) {
              x -= layer.width;
            } else if (x < -halfWidth) {
              x += layer.width;
            }
            if (y > top) {
              y -= layer.height;
            }
            positions.setXY(i, x, y);
          }
          positions.needsUpdate = true;
        }
        halo.material.opacity = 0.5 + Math.sin(time * 2) * 0.08;
      }

      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && inView && !disposed) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    apiRef.current = {
      goTo: (next) => {
        target = clampIndex(next);
        start();
      }
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const meshes = cards.map((card) => card.mesh);
    let pointerId: number | null = null;
    let startX = 0;
    let startTarget = 0;
    let moved = false;

    const handlePointerDown = (event: PointerEvent) => {
      pointerId = event.pointerId;
      startX = event.clientX;
      startTarget = target;
      moved = false;
      canvas.setPointerCapture(event.pointerId);
      stage.classList.add('is-dragging');
      setAutoplay(false);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) {
        return;
      }
      const distance = event.clientX - startX;
      if (Math.abs(distance) > 6) {
        moved = true;
      }
      const raw = startTarget - distance / Math.max(1, stage.clientWidth / 3);
      const limited = clampIndex(raw);
      // Rubber-band past the first and last level
      target = limited + (raw - limited) * 0.3;
      start();
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) {
        return;
      }
      pointerId = null;
      stage.classList.remove('is-dragging');
      if (moved) {
        target = clampIndex(Math.round(target));
        setIndex(target);
        return;
      }
      const rect = canvas.getBoundingClientRect();
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster
        .intersectObjects(meshes, false)
        .find(
          (intersection) =>
            intersection.object instanceof THREE.Mesh &&
            intersection.object.material.opacity > 0.3
        );
      const hitIndex = hit?.object.userData.index;
      if (typeof hitIndex === 'number') {
        setIndex(hitIndex);
      }
    };

    const handlePointerEnter = () => setHovered(true);
    const handlePointerLeave = () => setHovered(false);

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', handlePointerUp);
    canvas.addEventListener('pointercancel', handlePointerUp);
    stage.addEventListener('pointerenter', handlePointerEnter);
    stage.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(stage);
    layout();

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry?.isIntersecting ?? false;
      if (inView) {
        start();
      } else {
        stop();
      }
    });
    intersectionObserver.observe(stage);

    const build = async () => {
      await Promise.all([
        document.fonts.load(`700 40px ${SERIF}`),
        document.fonts.load(`800 30px ${SANS}`)
      ]).catch(() => undefined);
      const coin = await loadImage(optimizedSrc(ImageBrandCoin, 48)).catch(
        () => null
      );
      await Promise.all(
        cards.map(async (card) => {
          const avatar = await loadImage(optimizedSrc(card.level.avatar, 256));
          if (disposed) {
            return;
          }
          const anisotropy = renderer.capabilities.getMaxAnisotropy();
          const frameTexture = track(
            new THREE.CanvasTexture(drawCard(card.level, null, coin))
          );
          const fullTexture = track(
            new THREE.CanvasTexture(drawCard(card.level, avatar, coin))
          );
          const avatarTexture = track(new THREE.Texture(avatar));
          avatarTexture.repeat.set(PARALLAX_ZOOM, PARALLAX_ZOOM);
          avatarTexture.offset.set(
            (1 - PARALLAX_ZOOM) / 2,
            (1 - PARALLAX_ZOOM) / 2
          );
          for (const texture of [frameTexture, fullTexture, avatarTexture]) {
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.anisotropy = anisotropy;
            texture.needsUpdate = true;
          }
          card.mesh.material.map = frameTexture;
          card.mesh.material.needsUpdate = true;
          card.avatar.material.map = avatarTexture;
          card.avatar.material.needsUpdate = true;
          card.reflection.material.map = fullTexture;
          card.reflection.material.needsUpdate = true;
        })
      );
      if (!disposed) {
        setReady(true);
        start();
      }
    };
    build().catch(() => undefined);

    return () => {
      disposed = true;
      stop();
      apiRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', handlePointerUp);
      canvas.removeEventListener('pointercancel', handlePointerUp);
      stage.removeEventListener('pointerenter', handlePointerEnter);
      stage.removeEventListener('pointerleave', handlePointerLeave);
      stage.classList.remove('is-dragging');
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
      canvas.remove();
      setReady(false);
    };
  }, []);

  useEffect(() => {
    apiRef.current?.goTo(index);
  }, [index]);

  useEffect(() => {
    if (
      !autoplay ||
      hovered ||
      index >= COUNT - 1 ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timeout = window.setTimeout(() => {
      setIndex((value) => clampIndex(value + 1));
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timeout);
  }, [autoplay, hovered, index]);

  const select = (next: number) => {
    setAutoplay(false);
    setIndex(clampIndex(next));
  };

  const active = LEVELS[index];
  if (!active) {
    return null;
  }
  const next = LEVELS[index + 1];
  const journey = Math.round((active.minCoins / MAX_COINS) * 100);

  return (
    <section
      id="home-level-carousel"
      className="home-level-carousel"
      aria-roledescription="carousel"
      aria-label="HealthKoins avatar levels"
    >
      <div ref={stageRef} className={cn('level-stage', ready && 'is-ready')}>
        <Image
          src={active.avatar}
          alt=""
          aria-hidden={true}
          className="stage-fallback"
          sizes="320px"
        />
        <span className="stage-hint">
          <MoveHorizontal className="hint-icon" aria-hidden={true} />
          Drag or tap a card to explore
        </span>
      </div>

      <div
        className="level-panel"
        aria-live={autoplay ? 'off' : 'polite'}
        aria-atomic={true}
      >
        <div className="panel-header">
          <Image
            src={active.avatar}
            alt={`${active.name} avatar`}
            className="panel-avatar"
            sizes="80px"
          />
          <div className="panel-heading">
            <Badge variant="secondary">
              {active.level >= COSMIC_LEVEL ? 'Cosmic tier' : 'Earthbound tier'}
            </Badge>
            <h3 className="panel-title">{active.name}</h3>
          </div>
        </div>

        <p className="panel-description">{active.description}</p>

        <dl className="panel-stats">
          <div className="stat-item">
            <dt className="stat-label">Level</dt>
            <dd className="stat-value">
              {active.level} <span>/ {COUNT}</span>
            </dd>
          </div>
          <div className="stat-item">
            <dt className="stat-label">Coins required</dt>
            <dd className="stat-value">
              {active.minCoins.toLocaleString('en-US')} <span>HK</span>
            </dd>
          </div>
          <div className="stat-item">
            <dt className="stat-label">Next level at</dt>
            <dd className="stat-value">
              {next ? (
                <>
                  {next.minCoins.toLocaleString('en-US')} <span>HK</span>
                </>
              ) : (
                'Max'
              )}
            </dd>
          </div>
        </dl>

        <div className={cn('panel-perk', !active.perk && 'is-empty')}>
          <Sparkles className="perk-icon" aria-hidden={true} />
          <span>
            {active.perk ??
              'No bonus perk at this level. Keep stacking coins for the next unlock.'}
          </span>
        </div>

        <div className="panel-journey">
          <div className="journey-labels">
            <span>Journey to {FINAL_LEVEL_NAME}</span>
            <strong>{journey}%</strong>
          </div>
          <Progress
            value={journey}
            aria-label={`Progress toward ${FINAL_LEVEL_NAME}`}
          />
        </div>

        <div className="panel-controls">
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Previous level"
            disabled={index === 0}
            onClick={() => select(index - 1)}
          >
            <ChevronLeft aria-hidden={true} />
          </Button>
          <span className="controls-count">
            {active.level} of {COUNT}
          </span>
          <Button
            variant="outline"
            size="icon-lg"
            aria-label="Next level"
            disabled={index === COUNT - 1}
            onClick={() => select(index + 1)}
          >
            <ChevronRight aria-hidden={true} />
          </Button>
        </div>
      </div>
    </section>
  );
}
