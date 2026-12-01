import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroBackground = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'hero-canvas';
    canvas.className = 'hero-canvas';
    mountEl.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x03050c, 0.015);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particleCount = 1800;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const initialPositions = new Float32Array(particleCount * 3);
    const colorArray = new Float32Array(particleCount * 3);

    const cyanColor = new THREE.Color('#00f2fe');
    const violetColor = new THREE.Color('#7000ff');

    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const radius = 10 + Math.random() * 25;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.7; 
      const z = radius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      initialPositions[i * 3] = x;
      initialPositions[i * 3 + 1] = y;
      initialPositions[i * 3 + 2] = z;

      const mixedColor = cyanColor.clone().lerp(violetColor, (x + 25) / 50);
      colorArray[i * 3] = mixedColor.r;
      colorArray[i * 3 + 1] = mixedColor.g;
      colorArray[i * 3 + 2] = mixedColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext('2d');
    if (pCtx) {
      const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 16, 16);
    }
    const pTexture = new THREE.CanvasTexture(pCanvas);

    const material = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      map: pTexture,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    const mouseCoords = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouseCoords.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseCoords.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove);

    let time = 0;
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      time += 0.003;

      mouseCoords.x += (mouseCoords.targetX - mouseCoords.x) * 0.05;
      mouseCoords.y += (mouseCoords.targetY - mouseCoords.y) * 0.05;

      particleSystem.rotation.y = time * 0.2;
      particleSystem.rotation.x = time * 0.08;

      const posAttr = geometry.attributes.position;
      const posArr = posAttr.array as Float32Array;

      const mouseProjX = mouseCoords.x * 20;
      const mouseProjY = mouseCoords.y * 15;

      for (let i = 0; i < particleCount; i++) {
        const idx = i * 3;
        const oX = initialPositions[idx];
        const oY = initialPositions[idx + 1];
        const oZ = initialPositions[idx + 2];

        const wave = Math.sin(time * 2 + oX * 0.1) * 0.6;
        let currX = oX;
        let currY = oY + wave;
        const currZ = oZ + Math.cos(time * 2 + oY * 0.1) * 0.6;

        const dx = currX - mouseProjX;
        const dy = currY - mouseProjY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 8) {
          const force = (8 - dist) * 0.25;
          currX += (dx / dist) * force;
          currY += (dy / dist) * force;
        }

        posArr[idx] += (currX - posArr[idx]) * 0.1;
        posArr[idx + 1] += (currY - posArr[idx + 1]) * 0.1;
        posArr[idx + 2] += (currZ - posArr[idx + 2]) * 0.1;
      }

      posAttr.needsUpdate = true;
      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
      
      geometry.dispose();
      material.dispose();
      pTexture.dispose();
      renderer.dispose();
      
      if (mountEl && canvas.parentNode === mountEl) {
        mountEl.removeChild(canvas);
      }
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, zIndex: 0 }} />;
};
