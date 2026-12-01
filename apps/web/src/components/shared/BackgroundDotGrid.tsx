'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import '@/styles/shared/BackgroundDotGrid.css';

type BackgroundDotGridProps = {
  spacing?: number;
  dotSize?: number;
  color?: string;
  activeColor?: string;
  activeOpacity?: number;
  radius?: number;
  strength?: number;
};

type Dot = {
  rx: number;
  ry: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  alpha: number;
};

const STEP = 1000 / 60;
// Tuned to be overdamped: dots glide into place without overshooting
const STIFFNESS = 0.05;
const DAMPING = 0.65;
const BASE_ALPHA = 0.25;
const SCALE_BOOST = 1;
const EASE = 0.08;
const POINTER_EASE = 0.1;

// Canvas 2D resolves any CSS color (incl. oklch) to sRGB bytes
const toColor = (value: string) => {
  const context = document.createElement('canvas').getContext('2d');
  if (!context) {
    return new THREE.Color(1, 1, 1);
  }
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0] = context.getImageData(0, 0, 1, 1).data;
  return new THREE.Color(r / 255, g / 255, b / 255);
};

const vertexShader = `
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uScaleBoost;
  attribute float aScale;
  attribute float aAlpha;
  attribute vec2 aVelocity;
  varying float vAlpha;
  varying float vActive;
  varying vec2 vDirection;
  varying float vStretch;
  varying float vPointSize;

  void main() {
    float speed = length(aVelocity);
    vStretch = 1.0 + min(speed * 0.25, 1.5);
    vDirection = speed > 0.001 ? aVelocity / speed : vec2(1.0, 0.0);
    vAlpha = aAlpha;
    vActive = clamp((aScale - 1.0) / uScaleBoost, 0.0, 1.0);
    gl_PointSize = uSize * aScale * vStretch * uPixelRatio;
    vPointSize = gl_PointSize;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform vec3 uColor;
  uniform vec3 uActiveColor;
  uniform float uActiveOpacity;
  varying float vAlpha;
  varying float vActive;
  varying vec2 vDirection;
  varying float vStretch;
  varying float vPointSize;

  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float along = dot(p, vDirection);
    float across = dot(p, vec2(-vDirection.y, vDirection.x));
    // Volume-preserving ellipse: longer along velocity, thinner across it
    float d = length(vec2(along, across * vStretch * sqrt(vStretch)));
    float aa = 2.0 / vPointSize;
    float mask = 1.0 - smoothstep(1.0 - aa, 1.0, d);
    if (mask <= 0.0) discard;
    float opacity = vAlpha * mask * mix(1.0, uActiveOpacity, vActive);
    gl_FragColor = vec4(mix(uColor, uActiveColor, vActive), opacity);
  }
`;

export default function BackgroundDotGrid({
  spacing = 8,
  dotSize = 2,
  color = '#a1a1aa',
  activeColor,
  activeOpacity = 0.5,
  radius = 160,
  strength = 4
}: BackgroundDotGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Pixel-space camera with y pointing down to match pointer coordinates
    const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -1, 1);

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSize: { value: dotSize },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uScaleBoost: { value: SCALE_BOOST },
        uColor: { value: toColor(color) },
        uActiveColor: {
          value: toColor(
            activeColor ??
              getComputedStyle(container).getPropertyValue('--primary').trim()
          )
        },
        uActiveOpacity: { value: activeOpacity }
      }
    });

    const points = new THREE.Points(new THREE.BufferGeometry(), material);
    points.frustumCulled = false;
    scene.add(points);

    let dots: Dot[] = [];
    let positions = new Float32Array(0);
    let velocities = new Float32Array(0);
    let scales = new Float32Array(0);
    let alphas = new Float32Array(0);
    let dirty = true;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0, inside: false, influence: 0 };

    const build = (width: number, height: number) => {
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      dots = [];
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const x = offsetX + col * spacing;
          const y = offsetY + row * spacing;
          dots.push({
            rx: x,
            ry: y,
            x,
            y,
            vx: 0,
            vy: 0,
            scale: 1,
            alpha: BASE_ALPHA
          });
        }
      }

      positions = new Float32Array(dots.length * 3);
      velocities = new Float32Array(dots.length * 2);
      scales = new Float32Array(dots.length);
      alphas = new Float32Array(dots.length);

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        'position',
        new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage)
      );
      geometry.setAttribute(
        'aVelocity',
        new THREE.BufferAttribute(velocities, 2).setUsage(
          THREE.DynamicDrawUsage
        )
      );
      geometry.setAttribute(
        'aScale',
        new THREE.BufferAttribute(scales, 1).setUsage(THREE.DynamicDrawUsage)
      );
      geometry.setAttribute(
        'aAlpha',
        new THREE.BufferAttribute(alphas, 1).setUsage(THREE.DynamicDrawUsage)
      );

      points.geometry.dispose();
      points.geometry = geometry;
      dirty = true;
    };

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      renderer.setSize(width, height, false);
      camera.right = width;
      camera.bottom = height;
      camera.updateProjectionMatrix();
      build(width, height);
    };

    const step = () => {
      pointer.x += (pointer.tx - pointer.x) * POINTER_EASE;
      pointer.y += (pointer.ty - pointer.y) * POINTER_EASE;
      pointer.influence +=
        ((pointer.inside ? 1 : 0) - pointer.influence) * EASE;

      let energy = 0;
      for (const dot of dots) {
        let targetX = dot.rx;
        let targetY = dot.ry;
        let targetScale = 1;
        let targetAlpha = BASE_ALPHA;

        const dx = dot.rx - pointer.x;
        const dy = dot.ry - pointer.y;
        const dist = Math.hypot(dx, dy);

        if (dist < radius && dist > 0 && pointer.influence > 0.001) {
          const t = 1 - dist / radius;
          const falloff = t * t * (3 - 2 * t) * pointer.influence;
          // Zero at center and edge, peaks in between: a lens-like bulge
          const push = Math.sin(Math.PI * t) * strength * pointer.influence;
          targetX += (dx / dist) * push;
          targetY += (dy / dist) * push;
          targetScale = 1 + falloff * SCALE_BOOST;
          targetAlpha = BASE_ALPHA + falloff * (1 - BASE_ALPHA);
        }

        dot.vx = (dot.vx + (targetX - dot.x) * STIFFNESS) * DAMPING;
        dot.vy = (dot.vy + (targetY - dot.y) * STIFFNESS) * DAMPING;
        dot.x += dot.vx;
        dot.y += dot.vy;
        dot.scale += (targetScale - dot.scale) * EASE;
        dot.alpha += (targetAlpha - dot.alpha) * EASE;

        energy +=
          Math.abs(dot.vx) +
          Math.abs(dot.vy) +
          Math.abs(targetScale - dot.scale) +
          Math.abs(targetAlpha - dot.alpha);
      }
      return energy;
    };

    const draw = () => {
      dots.forEach((dot, i) => {
        positions[i * 3] = dot.x;
        positions[i * 3 + 1] = dot.y;
        velocities[i * 2] = dot.vx;
        velocities[i * 2 + 1] = dot.vy;
        scales[i] = dot.scale;
        alphas[i] = dot.alpha;
      });

      const { attributes } = points.geometry;
      for (const name of ['position', 'aVelocity', 'aScale', 'aAlpha']) {
        const attribute = attributes[name];
        if (attribute) {
          attribute.needsUpdate = true;
        }
      }
      renderer.render(scene, camera);
    };

    let frame = 0;
    let last = performance.now();
    let accumulator = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      accumulator = Math.min(accumulator + now - last, STEP * 4);
      last = now;

      // Fixed timestep keeps the spring feel identical on 60/120Hz displays
      let energy = 0;
      while (accumulator >= STEP) {
        energy = step();
        accumulator -= STEP;
      }

      if (energy > 0.01 || dirty) {
        draw();
        dirty = false;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      if (!pointer.inside) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        pointer.inside = true;
      }
    };

    const handlePointerLeave = () => {
      pointer.inside = false;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        pointer.inside = false;
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true
    });
    window.addEventListener('pointerup', handlePointerUp);
    document.documentElement.addEventListener(
      'pointerleave',
      handlePointerLeave
    );

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener(
        'pointerleave',
        handlePointerLeave
      );
      points.geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [spacing, dotSize, color, activeColor, activeOpacity, radius, strength]);

  return (
    <div
      ref={containerRef}
      id="background-dot-grid"
      className="background-dot-grid"
      aria-hidden="true"
    />
  );
}
