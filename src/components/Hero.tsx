import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  ThreeViewer,
  OrbitControlsPlugin,
  EnvironmentPlugin,
  DiamondPlugin,
  GLTFPlugin,
  AnimationPlugin,
  FloorPlugin,
  BloomPlugin,
  viewerStore
} from '@trikomi/core';

/**
 * Minimal interface covering both standard Three.js color objects and
 * diamond shader color-uniform values that expose a `set`, `setStyle`, or `setHex` method.
 */
interface ThreeColorTarget {
  set?: (value: string) => void;
  setStyle?: (style: string) => void;
  setHex?: (hex: number) => void;
}

/**
 * Minimal interface covering standard Three.js materials (MeshStandardMaterial, etc.)
 * and custom diamond shader materials that may expose a `color.value` uniform or direct
 * `color` property alongside `uniforms`.
 */
interface HeroMaterialLike {
  name?: string;
  isDiamondMaterial?: boolean;
  needsUpdate?: boolean;
  metalness?: number;
  roughness?: number;
  color?: ThreeColorTarget & { value?: ThreeColorTarget };
  uniforms?: {
    color?: { value?: ThreeColorTarget };
  };
}

export const Hero = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ThreeViewer | null>(null);
  const onDemandDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Temporarily disable on-demand rendering so the color change is visible,
  // then re-enable after a short idle period.
  const flashRender = useCallback(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.enableOnDemandRendering = false;
    if (onDemandDebounceRef.current) clearTimeout(onDemandDebounceRef.current);
    onDemandDebounceRef.current = setTimeout(() => {
      viewer.enableOnDemandRendering = true;
    }, 300);
  }, []);
  const [isLidOpen, setIsLidOpen] = useState(true);
  const [ringMetalColor, setRingMetalColor] = useState('#9e5400');
  const [boxVelvetColor, setBoxVelvetColor] = useState('#4b0b0b');
  const [diamondColor, setDiamondColor] = useState('#988181');
  const [showControls, setShowControls] = useState(true);

  const setThreeColor = useCallback((colorObj: ThreeColorTarget, colorHex: string) => {
    if (!colorObj) return;
    if (typeof colorObj.set === 'function') {
      colorObj.set(colorHex);
    } else if (typeof colorObj.setStyle === 'function') {
      colorObj.setStyle(colorHex);
    } else if (typeof colorObj.setHex === 'function') {
      colorObj.setHex(parseInt(colorHex.replace('#', '0x')));
    }
  }, []);

  const updateDiamondColor = useCallback((colorHex: string) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.scene.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const nameLower = (child.name || '').toLowerCase();
        const isDiamondMesh = nameLower.includes('diamond') || nameLower.includes('stone') || nameLower.includes('gem');

        let hasDiamondMaterial = false;
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const mats: HeroMaterialLike[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const mat of mats) {
            const matName = (mat.name || '').toLowerCase();
            if (matName.includes('diamond') || matName.includes('stone') || mat.isDiamondMaterial || isDiamondMesh) {
              hasDiamondMaterial = true;
              break;
            }
          }
        }

        if (isDiamondMesh || hasDiamondMaterial) {
          if (mesh.material) {
            const mats: HeroMaterialLike[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            mats.forEach((mat: HeroMaterialLike) => {
              if (mat.color && mat.color.value && (typeof mat.color.value.set === 'function' || typeof mat.color.value.setStyle === 'function')) {
                setThreeColor(mat.color.value, colorHex);
              } else if (mat.color && (typeof mat.color.set === 'function' || typeof mat.color.setStyle === 'function')) {
                setThreeColor(mat.color, colorHex);
              } else if (mat.uniforms && mat.uniforms.color && mat.uniforms.color.value) {
                setThreeColor(mat.uniforms.color.value, colorHex);
              }
              mat.needsUpdate = true;
            });
          }
        }
      }
    });

    flashRender();
  }, [setThreeColor, flashRender]);

  const updateMetalColor = useCallback((colorHex: string) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.scene.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh && (child as THREE.Mesh).material) {
        const mesh = child as THREE.Mesh;
        const mats: HeroMaterialLike[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((mat: HeroMaterialLike) => {
          if (
            (child.name && child.name.toLowerCase().includes('metal_ring')) ||
            (mat.name && mat.name.toLowerCase().includes('gold_white'))
          ) {
            if (mat.color) setThreeColor(mat.color, colorHex);
            mat.metalness = 1.0;
            mat.roughness = 0.1;
            mat.needsUpdate = true;
          }
        });
      }
    });

    flashRender();
  }, [setThreeColor, flashRender]);

  const updateBoxVelvetColor = useCallback((colorHex: string) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.scene.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh && (child as THREE.Mesh).material) {
        const mesh = child as THREE.Mesh;
        const mats: HeroMaterialLike[] = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((mat: HeroMaterialLike) => {
          if (mat.name && mat.name.toLowerCase().includes('rouge')) {
            if (mat.color) setThreeColor(mat.color, colorHex);
            mat.roughness = 0.6;
            mat.needsUpdate = true;
          }
        });
      }
    });

    flashRender();
  }, [setThreeColor, flashRender]);

  const toggleLid = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const animPlugin = viewer.getPlugin(AnimationPlugin);
    if (!animPlugin) return;
    const controlsPlugin = viewer.getPlugin(OrbitControlsPlugin);
    if (!controlsPlugin || !controlsPlugin.controls) return;

    const controls = controlsPlugin.controls;

    // Capture current camera state in spherical coordinates
    const startAlpha = controls.getAzimuthalAngle();
    const startTheta = controls.getPolarAngle();
    const startRadius = viewer.camera.position.distanceTo(controls.target);

    viewer.scene.userData.startAlpha = startAlpha;
    viewer.scene.userData.startTheta = startTheta;
    viewer.scene.userData.startRadius = startRadius;
    viewer.scene.userData.animTime = 0.0;
    viewer.scene.userData.isAnimatingCamera = true;
    viewer.enableOnDemandRendering = false; // Disable on-demand rendering while animating
    if (onDemandDebounceRef.current) clearTimeout(onDemandDebounceRef.current);

    let targetAlpha: number;
    let targetTheta: number;
    let targetRadius: number;

    if (isLidOpen) {
      animPlugin.playAnimationInReverse(0, false);
      viewerStore.setIsAnimationPlaying(true);
      setIsLidOpen(false);

      // Starting Closed state
      targetAlpha = -0.028;
      targetTheta = 0.000;
      targetRadius = 9.186;
    } else {
      animPlugin.playAnimation(0, false);
      viewerStore.setIsAnimationPlaying(true);
      setIsLidOpen(true);

      // Ending Open state
      targetAlpha = 0.741;
      targetTheta = 0.831;
      targetRadius = 4.711;
    }

    // Apply shortest path wrapping for azimuthal angle interpolation
    let diff = targetAlpha - startAlpha;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    viewer.scene.userData.endAlpha = startAlpha + diff;

    viewer.scene.userData.endTheta = targetTheta;
    viewer.scene.userData.endRadius = targetRadius;
  };

  const handleMetalColorChange = (color: string) => {
    setRingMetalColor(color);
    updateMetalColor(color);
  };

  const handleBoxVelvetColorChange = (color: string) => {
    setBoxVelvetColor(color);
    updateBoxVelvetColor(color);
  };

  const handleDiamondColorChange = (color: string) => {
    setDiamondColor(color);
    updateDiamondColor(color);
  };

  useEffect(() => {
    // Skip 3D viewer initialization during SEO prerendering to prevent Puppeteer WebGL crashes
    if (window.__PRERENDER_INJECTED) {
      return;
    }

    const canvasEl = canvasRef.current;
    if (!canvasEl) return;

    const viewer = new ThreeViewer(canvasEl, viewerStore, {
      assetBaseUrl: '/assets/',
      enableOnDemandRendering: true,
      onAuthorized: () => { viewer.addPlugin(new DiamondPlugin()); }
    });

    // Hard cap pixel ratio to 1.0 for the hero section to prevent extreme lag on 5K iMacs
    if (viewer.renderer) {
      viewer.renderer.setPixelRatio(1.0);
    }

    viewerStore.setFloorTransparent(true);
    viewerStore.viewer = viewer;

    viewerRef.current = viewer;
    viewerStore.setBackgroundColor('transparent');
    viewerStore.setUseEnvAsBackground(false);
    viewerStore.setEnvRotation(Math.PI);

    const originalResize = viewer.handleResize;
    viewer.handleResize = () => {
      originalResize();
      const width = viewer.renderer.domElement.clientWidth || window.innerWidth;
      const height = viewer.renderer.domElement.clientHeight || window.innerHeight;

      // Adjust camera focus target based on aspect ratio
      if (width > height) {
        // Landscape: Use camera viewport offset to push the cube right, keeping orbit target centered on the cube
        viewer.camera.setViewOffset(width, height, -width * 0.22, 0, width, height);
      } else {
        // Portrait: Center the viewport
        viewer.camera.clearViewOffset();
      }

      viewer.camera.updateProjectionMatrix();
    };

    // Execute once initially to apply the offset
    viewer.handleResize();

    // Initialize camera animation variables
    viewer.scene.userData.isAnimatingCamera = false;
    viewer.scene.userData.animTime = 0.0;
    viewer.scene.userData.startRadius = 4.711;
    viewer.scene.userData.startAlpha = 0.741;
    viewer.scene.userData.startTheta = 0.831;
    viewer.scene.userData.endRadius = 4.711;
    viewer.scene.userData.endAlpha = 0.741;
    viewer.scene.userData.endTheta = 0.831;

    viewer.scene.onBeforeRender = () => {
      const ud = viewer.scene.userData;
      if (ud.isAnimatingCamera && viewer.camera) {
        ud.animTime += 0.015; // smooth speed: ~1.1s
        if (ud.animTime >= 1.0) {
          ud.animTime = 1.0;
          ud.isAnimatingCamera = false;
          // Re-enable on-demand rendering after animation finishes (2s buffer covers full skeletal animation)
          if (onDemandDebounceRef.current) clearTimeout(onDemandDebounceRef.current);
          onDemandDebounceRef.current = setTimeout(() => {
            if (viewer) viewer.enableOnDemandRendering = true;
          }, 2000);
        }

        // Cosine easing (ease-in-out)
        const ease = (1.0 - Math.cos(ud.animTime * Math.PI)) / 2.0;

        // Interpolate polar / spherical coordinates
        const currentAlpha = ud.startAlpha + (ud.endAlpha - ud.startAlpha) * ease;
        const currentTheta = ud.startTheta + (ud.endTheta - ud.startTheta) * ease;
        const currentRadius = ud.startRadius + (ud.endRadius - ud.startRadius) * ease;

        // Set camera position using Three's Spherical class helper
        const spherical = new THREE.Spherical(currentRadius, currentTheta, currentAlpha);
        const controlsPlugin = viewer.getPlugin(OrbitControlsPlugin);
        if (controlsPlugin && controlsPlugin.controls) {
          const target = controlsPlugin.controls.target;
          viewer.camera.position.setFromSpherical(spherical).add(target);
          viewer.camera.lookAt(target);
          controlsPlugin.controls.update();
        } else {
          viewer.camera.lookAt(0, 0, 0);
        }
      }
    };

    viewer.addPlugin(new OrbitControlsPlugin());
    viewer.addPlugin(new EnvironmentPlugin());
    viewer.addPlugin(new GLTFPlugin());
    viewer.addPlugin(new AnimationPlugin());
    viewer.addPlugin(new FloorPlugin());
    viewer.addPlugin(new BloomPlugin());

    // Enable bloom in viewer store configuration
    viewerStore.setBloomEnabled(true);
    viewerStore.setBloomStrength(0.1);
    viewerStore.setBloomRadius(0.2);
    viewerStore.setBloomThreshold(0.85);



    const gltfPlugin = viewer.getPlugin(GLTFPlugin) as GLTFPlugin;
    if (gltfPlugin && gltfPlugin.loadModel) {
      gltfPlugin.loadModel('/assets/ring.glb', 'ring.glb').then(() => {
        const controlsPlugin = viewer.getPlugin(OrbitControlsPlugin);
        if (controlsPlugin && controlsPlugin.controls) {
          controlsPlugin.resetView();

          // Disable zoom to allow standard page scrolling
          controlsPlugin.controls.enableZoom = false;

          // Set the initial view coordinates (the open view coordinates specified by the user)
          const startSpherical = new THREE.Spherical(4.711, 0.831, 0.741);
          const target = controlsPlugin.controls.target;
          viewer.camera.position.setFromSpherical(startSpherical).add(target);
          viewer.camera.lookAt(target);
          controlsPlugin.controls.update();
        }

        ['Object_14', 'Object_10', 'Object_8'].forEach((name) => {
          const mesh = viewer.scene.getObjectByName(name) as THREE.Mesh;
          if (!mesh) return;
          switch (name) {
            case 'Object_14': {
              const mat = mesh.material as THREE.MeshStandardMaterial;
              if (mat && mat.color) {
                mat.color.set('black');
                mat.transparent = true;
                mat.opacity = 0.5;
                mat.normalMap = null;
              }
              break;
            }
            case 'Object_10': {
              const mat10 = mesh.material as THREE.MeshStandardMaterial;
              if (mat10 && mat10.color) {
                mat10.color.set('black');
              }
              break;
            }
            case 'Object_8': {
              const mat8 = mesh.material as THREE.MeshStandardMaterial;
              if (mat8 && mat8.color) {
                mat8.color.set('black');
              }
              break;
            }

            default:
              break;
          }
        });

        // Apply initial materials
        updateMetalColor('#9e5400');
        updateBoxVelvetColor('#140202');
        updateDiamondColor('#988181');

        // Play model animation once on load using the plugin directly
        const animPlugin = viewer.getPlugin(AnimationPlugin) as AnimationPlugin;
        if (animPlugin && viewerStore.animations && viewerStore.animations.length > 0) {
          setTimeout(() => {
            if (viewer.isDisposed) return;
            viewer.enableOnDemandRendering = false;
            animPlugin.playAnimation(0, false);
            viewerStore.setIsAnimationPlaying(true);
            if (onDemandDebounceRef.current) clearTimeout(onDemandDebounceRef.current);
            onDemandDebounceRef.current = setTimeout(() => {
              if (viewer && !viewer.isDisposed) viewer.enableOnDemandRendering = true;
            }, 2000);
          }, 1555);
        }
      });
    }

    const preventDefaults = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };

    const handleDrop = (event: DragEvent) => {
      preventDefaults(event);
      if (event.dataTransfer?.files && event.dataTransfer.files.length > 0) {
        const file = event.dataTransfer.files[0];
        if (file.name.endsWith('.glb') || file.name.endsWith('.gltf')) {
          const url = URL.createObjectURL(file);
          const gltfPlugin = viewer.getPlugin(GLTFPlugin);
          if (gltfPlugin && gltfPlugin.loadModel) {
            gltfPlugin.loadModel(url, `${file.name}_${Date.now()}`);
          } else {
            viewer.loadModelFromUrl(url);
          }
        }
      }
    };

    canvasEl.addEventListener('dragenter', preventDefaults);
    canvasEl.addEventListener('dragover', preventDefaults);
    canvasEl.addEventListener('dragleave', preventDefaults);
    canvasEl.addEventListener('drop', handleDrop);

    return () => {
      canvasEl.removeEventListener('dragenter', preventDefaults);
      canvasEl.removeEventListener('dragover', preventDefaults);
      canvasEl.removeEventListener('dragleave', preventDefaults);
      canvasEl.removeEventListener('drop', handleDrop);
      viewerStore.setActiveModelName('');
      viewerStore.viewer = null;
      viewer.dispose();
      viewerRef.current = null;
    };
  }, [updateDiamondColor, updateMetalColor, updateBoxVelvetColor]);

  return (
    <section className="hero-section" id="home">
      {/* Background/Full-Width canvas container */}
      <div ref={canvasRef} id="Renderer" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, outline: 'none', cursor: 'grab', pointerEvents: 'auto', touchAction: 'none' }} />

      {/* Mobile Scroll Safe Zone (bottom 30%) */}
      <div className="mobile-scroll-zone" />

      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Immersive <span className="gradient-text" style={{ background: 'linear-gradient(to right, var(--accent-1), var(--accent-2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>3D Commerce</span><br /> Infrastructure for Next-Generation Retail.
          </h1>
          <p className="hero-desc">
            Reduce product return rates by up to 30% and accelerate conversions with interactive 3D &amp; AR. Powered by the proprietary Trikomi SDK, our engine runs natively in mobile browsers—no apps, no plugins, just instant immersion.
          </p>
          <div className="hero-actions">
            <a href="https://victorshell-3d.github.io/trikomi-react-demo/" target="_blank" rel="noopener noreferrer" className="cta-button primary large">Launch Live 3D Demo</a>
            <a href="#pricing" className="cta-button secondary large">Explore the Cloud Platform</a>
          </div>
          <div className="hero-integrations">
            <span className="hero-integrations__label">Seamless Integration:</span>
            <div className="hero-integrations__list">
              <span>Shopify</span>
              <span>•</span>
              <span>WooCommerce</span>
              <span>•</span>
              <span>Custom APIs</span>
            </div>
          </div>
        </div>

        {/* Product preview column spacer for desktop 3D framing */}
        <div className="hero-visual" aria-hidden="true" />
      </div>

      {/* Material Color Controls — vertically docked to the right side of the hero product preview */}
      <div className={`configurator-controls ${showControls ? '' : 'collapsed'}`}>
        {/* Collapse/Expand Toggle Tab on Left Edge */}
        <button
          type="button"
          className="configurator-toggle"
          onClick={() => setShowControls(!showControls)}
          title={showControls ? "Hide Controls" : "Show Controls"}
          aria-expanded={showControls}
          aria-label={showControls ? "Hide Material Controls" : "Show Material Controls"}
        >
          {showControls ? '❯' : '❮'}
        </button>

        <div className="configurator-controls__items">
          {/* Ring Metal Color Picker */}
          <div className="hero-dock-item">
            <span className="hero-dock-label">Metal</span>
            <label
              className="color-swatch-picker-label active"
              style={{ background: ringMetalColor }}
              title="Ring Metal Color"
            >
              <input
                type="color"
                value={ringMetalColor}
                onChange={(e) => handleMetalColorChange(e.target.value)}
                className="hero-dock-input"
              />
            </label>
          </div>

          {/* Box Velvet Color Picker */}
          <div className="hero-dock-item">
            <span className="hero-dock-label">Velvet</span>
            <label
              className="color-swatch-picker-label active"
              style={{ background: boxVelvetColor }}
              title="Box Velvet Color"
            >
              <input
                type="color"
                value={boxVelvetColor}
                onChange={(e) => handleBoxVelvetColorChange(e.target.value)}
                className="hero-dock-input"
              />
            </label>
          </div>

          {/* Diamond Color Picker */}
          <div className="hero-dock-item">
            <span className="hero-dock-label">Stone</span>
            <label
              className="color-swatch-picker-label active"
              style={{
                background: diamondColor === '#ffffff'
                  ? 'radial-gradient(circle, #ffffff 0%, #e0e0e0 70%, #b0b0b0 100%)'
                  : diamondColor
              }}
              title="Diamond Color"
            >
              <input
                type="color"
                value={diamondColor}
                onChange={(e) => handleDiamondColorChange(e.target.value)}
                className="hero-dock-input"
              />
            </label>
          </div>

          {/* Action Buttons */}
          <div className="hero-dock-divider">
            <button
              type="button"
              className="configurator-tab active"
              onClick={toggleLid}
              title={isLidOpen ? "Close Box" : "Open Box"}
            >
              {isLidOpen ? "C" : "O"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
