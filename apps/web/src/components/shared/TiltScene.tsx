'use client';

import { type ReactNode, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { cn } from '@healthkoins/design/lib/utils';
import '@/styles/shared/TiltScene.css';

const EASE = 0.08;
const FOV = 30;
const DEPTH_STEP = 24;
const MAX_TILT_X = THREE.MathUtils.degToRad(6);
const MAX_TILT_Y = THREE.MathUtils.degToRad(8);

type Layer = {
  image: HTMLImageElement;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  depth: number;
};

const clamp = (value: number) => Math.min(1, Math.max(-1, value));

const createRenderer = () => {
  try {
    return new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    return null;
  }
};

// Renders descendant img[data-tilt-depth] as tilting Three.js planes
export default function TiltScene({
  className,
  children
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const renderer = createRenderer();
    if (!renderer) {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.classList.add('tilt-canvas');
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 10000);
    const tiltGroup = new THREE.Group();
    scene.add(tiltGroup);

    const loader = new THREE.TextureLoader();
    const images = Array.from(
      element.querySelectorAll<HTMLImageElement>('img[data-tilt-depth]')
    );

    const layers: Layer[] = images.map((image, index) => {
      const depth = Number(image.dataset.tiltDepth) || 0;
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({
          transparent: true,
          depthTest: false,
          depthWrite: false
        })
      );
      mesh.renderOrder = depth * 100 + index;
      (image.dataset.tiltStatic === undefined ? tiltGroup : scene).add(mesh);
      return { image, mesh, depth };
    });

    let ready = false;
    let loaded = 0;
    const current = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let frame = 0;

    const layout = () => {
      const canvasRect = renderer.domElement.getBoundingClientRect();
      const { width, height } = canvasRect;
      if (!width || !height) {
        return;
      }

      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // Place the camera so the z = 0 plane maps 1:1 to CSS pixels
      const distance = height / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
      camera.position.set(0, 0, distance);
      camera.updateProjectionMatrix();

      for (const { image, mesh, depth } of layers) {
        const rect = image.getBoundingClientRect();
        const z = depth * DEPTH_STEP;
        // Shrink closer layers so they still line up with their DOM box
        const scale = (distance - z) / distance;
        mesh.position.set(
          (rect.left + rect.width / 2 - canvasRect.left - width / 2) * scale,
          -(rect.top + rect.height / 2 - canvasRect.top - height / 2) * scale,
          z
        );
        mesh.scale.set(rect.width * scale, rect.height * scale, 1);
      }
    };

    const render = () => {
      if (ready) {
        renderer.render(scene, camera);
      }
    };

    const textures: THREE.Texture[] = [];
    const loadTexture = (layer: Layer) => {
      loader.load(layer.image.currentSrc || layer.image.src, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        textures.push(texture);
        layer.mesh.material.map = texture;
        layer.mesh.material.needsUpdate = true;
        loaded += 1;
        // Swap DOM images for the canvas only once every layer is ready
        if (loaded === layers.length) {
          ready = true;
          element.classList.add('tilt-ready');
          layout();
          render();
        }
      });
    };

    const pendingImages: [HTMLImageElement, () => void][] = [];
    for (const layer of layers) {
      if (layer.image.complete && layer.image.naturalWidth) {
        loadTexture(layer);
      } else {
        const handleLoad = () => loadTexture(layer);
        layer.image.addEventListener('load', handleLoad, { once: true });
        pendingImages.push([layer.image, handleLoad]);
      }
    }

    const tick = () => {
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      tiltGroup.rotation.x = current.y * MAX_TILT_X;
      tiltGroup.rotation.y = current.x * MAX_TILT_Y;
      render();

      const settled =
        Math.abs(target.x - current.x) < 0.0005 &&
        Math.abs(target.y - current.y) < 0.0005;
      frame = settled ? 0 : requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        return;
      }
      target.x = clamp(
        (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)
      );
      target.y = clamp(
        (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)
      );
      start();
    };

    const handlePointerLeave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    const observer = new ResizeObserver(() => {
      layout();
      render();
    });
    observer.observe(element);

    window.addEventListener('pointermove', handlePointerMove, {
      passive: true
    });
    document.documentElement.addEventListener(
      'pointerleave',
      handlePointerLeave
    );

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener(
        'pointerleave',
        handlePointerLeave
      );
      for (const [image, handleLoad] of pendingImages) {
        image.removeEventListener('load', handleLoad);
      }
      for (const { mesh } of layers) {
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      for (const texture of textures) {
        texture.dispose();
      }
      element.classList.remove('tilt-ready');
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={ref} className={cn('tilt-scene', className)}>
      {children}
    </div>
  );
}
