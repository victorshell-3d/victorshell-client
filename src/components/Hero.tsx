import { useEffect, useRef, useState } from 'react';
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
  CinematicPlugin,
  viewerStore
} from '@trikomi/core';

export const Hero = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ThreeViewer | null>(null);
  const onDemandDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Temporarily disable on-demand rendering so the color change is visible,
  // then re-enable after a short idle period.
  const flashRender = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.enableOnDemandRendering = false;
    if (onDemandDebounceRef.current) clearTimeout(onDemandDebounceRef.current);
    onDemandDebounceRef.current = setTimeout(() => {
      viewer.enableOnDemandRendering = true;
    }, 300);
  };
  const [isLidOpen, setIsLidOpen] = useState(true);
  const [ringMetalColor, setRingMetalColor] = useState('#9e5400');
  const [boxVelvetColor, setBoxVelvetColor] = useState('#4b0b0b');
  const [diamondColor, setDiamondColor] = useState('#988181');
  const [showControls, setShowControls] = useState(true);

  const setThreeColor = (colorObj: any, colorHex: string) => {
    if (!colorObj) return;
    if (typeof colorObj.set === 'function') {
      colorObj.set(colorHex);
    } else if (typeof colorObj.setStyle === 'function') {
      colorObj.setStyle(colorHex);
    } else if (typeof colorObj.setHex === 'function') {
      colorObj.setHex(parseInt(colorHex.replace('#', '0x')));
    }
  };

  const updateDiamondColor = (colorHex: string) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.scene.traverse((child: any) => {
      if (child.isMesh) {
        const nameLower = (child.name || '').toLowerCase();
        const isDiamondMesh = nameLower.includes('diamond') || nameLower.includes('stone') || nameLower.includes('gem');

        let hasDiamondMaterial = false;
        if (child.material) {
          const mats = Array.isArray(child.material) ? child.material : [child.material];
          for (const mat of mats) {
            const matName = (mat.name || '').toLowerCase();
            if (matName.includes('diamond') || matName.includes('stone') || mat.isDiamondMaterial || isDiamondMesh) {
              hasDiamondMaterial = true;
              break;
            }
          }
        }

        if (isDiamondMesh || hasDiamondMaterial) {
          if (child.material) {
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((mat: any) => {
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
  };

  const updateMetalColor = (colorHex: string) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.scene.traverse((child: any) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat: any) => {
          if (
            (child.name && child.name.toLowerCase().includes('metal_ring')) ||
            (mat.name && mat.name.toLowerCase().includes('gold_white'))
          ) {
            setThreeColor(mat.color, colorHex);
            mat.metalness = 1.0;
            mat.roughness = 0.1;
            mat.needsUpdate = true;
          }
        });
      }
    });

    flashRender();
  };

  const updateBoxVelvetColor = (colorHex: string) => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.scene.traverse((child: any) => {
      if (child.isMesh && child.material) {
        const mats = Array.isArray(child.material) ? child.material : [child.material];
        mats.forEach((mat: any) => {
          if (mat.name && mat.name.toLowerCase().includes('rouge')) {
            setThreeColor(mat.color, colorHex);
            mat.roughness = 0.6;
            mat.needsUpdate = true;
          }
        });
      }
    });

    flashRender();
  };

  const toggleLid = () => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const animPlugin = viewer.getPlugin(AnimationPlugin) as any;
    if (!animPlugin) return;
    const controlsPlugin = viewer.getPlugin(OrbitControlsPlugin) as any;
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

    let targetAlpha = 0;
    let targetTheta = 0;
    let targetRadius = 0;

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
    if ((window as any).__PRERENDER_INJECTED) {
      return;
    }

    if (!canvasRef.current) return;

    const viewer = new ThreeViewer(canvasRef.current, viewerStore, {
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
        const controlsPlugin = viewer.getPlugin(OrbitControlsPlugin) as any;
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
        const controlsPlugin = viewer.getPlugin(OrbitControlsPlugin) as any;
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
            case 'Object_14':
              const mat = mesh.material as THREE.MeshStandardMaterial;
              if (mat && mat.color) {
                mat.color.set('black');
                mat.transparent = true;
                mat.opacity = 0.5;
                mat.normalMap = null;
              }
              break;
            case 'Object_10':
              if (mesh.material && (mesh.material as any).color) {
                (mesh.material as any).color.set('black');
              }
              break;
            case 'Object_8':
              if (mesh.material && (mesh.material as any).color) {
                (mesh.material as any).color.set('black');
              }
              break;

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
          const gltfPlugin = viewer.getPlugin(GLTFPlugin) as any;
          if (gltfPlugin && gltfPlugin.loadModel) {
            gltfPlugin.loadModel(url, `${file.name}_${Date.now()}`);
          } else {
            viewer.loadModelFromUrl(url);
          }
        }
      }
    };

    if (canvasRef.current) {
      canvasRef.current.addEventListener('dragenter', preventDefaults);
      canvasRef.current.addEventListener('dragover', preventDefaults);
      canvasRef.current.addEventListener('dragleave', preventDefaults);
      canvasRef.current.addEventListener('drop', handleDrop);
    }

    return () => {
      if (canvasRef.current) {
        canvasRef.current.removeEventListener('dragenter', preventDefaults);
        canvasRef.current.removeEventListener('dragover', preventDefaults);
        canvasRef.current.removeEventListener('dragleave', preventDefaults);
        canvasRef.current.removeEventListener('drop', handleDrop);
      }
      viewerStore.setActiveModelName('');
      viewerStore.viewer = null;
      viewer.dispose();
      viewerRef.current = null;
    };
  }, []);

  return (
    <section className="hero-section" id="home" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      {/* Background/Full-Width canvas container */}
      <div ref={canvasRef} id="Renderer" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, outline: 'none', cursor: 'grab', pointerEvents: 'auto', touchAction: 'none' }} />

      {/* Mobile Scroll Safe Zone (bottom 30%) */}
      <div className="mobile-scroll-zone" />

      <div
        className={`configurator-controls ${showControls ? '' : 'collapsed'}`}
        style={{
          pointerEvents: 'auto',
          zIndex: 15,
          position: 'absolute',
          top: '50%',
          right: 0,
          transform: showControls ? 'translateY(-50%)' : 'translateY(-50%) translateX(100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          padding: '16px 8px',
          borderRadius: '16px 0 0 16px',
          border: '1px solid var(--glass-border)',
          borderRight: 'none',
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Collapse/Expand Toggle Button */}
        <button
          className="configurator-toggle"
          onClick={() => setShowControls(!showControls)}
          title={showControls ? "Hide Controls" : "Show Controls"}
          style={{
            position: 'absolute',
            top: '50%',
            left: '-20px',
            transform: 'translateY(-50%)',
            width: '20px',
            height: '50px',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid var(--glass-border)',
            borderRight: 'none',
            borderRadius: '8px 0 0 8px',
            color: 'var(--text-main)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.65rem',
            outline: 'none'
          }}
        >
          {showControls ? '❯' : '❮'}
        </button>

        {/* Ring Metal Color Picker */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
          <span style={{ fontSize: '0.45rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-secondary)', textAlign: 'center', fontWeight: 600 }}>Metal</span>
          <label
            className="color-swatch-picker-label active"
            style={{
              background: ringMetalColor,
              display: 'block',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              cursor: 'pointer',
              border: '1.5px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 2px 5px rgba(0, 0, 0, 0.3)',
              position: 'relative'
            }}
            title="Ring Metal Color"
          >
            <input
              type="color"
              value={ringMetalColor}
              onChange={(e) => handleMetalColorChange(e.target.value)}
              style={{ position: 'absolute', top: 0, right: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer', border: 'none', padding: 0 }}
            />
          </label>
        </div>

        {/* Box Velvet Color Picker */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
          <span style={{ fontSize: '0.45rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-secondary)', textAlign: 'center', fontWeight: 600 }}>Velvet</span>
          <label
            className="color-swatch-picker-label active"
            style={{
              background: boxVelvetColor,
              display: 'block',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              cursor: 'pointer',
              border: '1.5px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 2px 5px rgba(0, 0, 0, 0.3)',
              position: 'relative'
            }}
            title="Box Velvet Color"
          >
            <input
              type="color"
              value={boxVelvetColor}
              onChange={(e) => handleBoxVelvetColorChange(e.target.value)}
              style={{ position: 'absolute', top: 0, right: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer', border: 'none', padding: 0 }}
            />
          </label>
        </div>

        {/* Diamond Color Picker */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
          <span style={{ fontSize: '0.45rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--text-secondary)', textAlign: 'center', fontWeight: 600 }}>Stone</span>
          <label
            className="color-swatch-picker-label active"
            style={{
              background: diamondColor === '#ffffff'
                ? 'radial-gradient(circle, #ffffff 0%, #e0e0e0 70%, #b0b0b0 100%)'
                : diamondColor,
              display: 'block',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              cursor: 'pointer',
              border: '1.5px solid rgba(255, 255, 255, 0.4)',
              boxShadow: '0 2px 5px rgba(0, 0, 0, 0.3)',
              position: 'relative'
            }}
            title="Diamond Color"
          >
            <input
              type="color"
              value={diamondColor}
              onChange={(e) => handleDiamondColorChange(e.target.value)}
              style={{ position: 'absolute', top: 0, right: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer', border: 'none', padding: 0 }}
            />
          </label>
        </div>

        {/* Action Buttons */}
        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '8px', width: '100%', display: 'flex', justifyContent: 'center' }}>
          <button
            className="configurator-tab active"
            style={{
              background: 'var(--color-primary, #6366f1)',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              fontWeight: 700,
              fontSize: '0.38rem',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 0,
              boxShadow: '0 2px 5px rgba(99, 102, 241, 0.4)'
            }}
            onClick={toggleLid}
            title={isLidOpen ? "Close Box" : "Open Box"}
          >
            {isLidOpen ? "C" : "O"}
          </button>
        </div>
      </div>

      <div className="hero-container" style={{ position: 'relative', zIndex: 10, maxWidth: '1280px', margin: '0 auto', width: '100%', padding: '0 5%', pointerEvents: 'none' }}>
        <div className="hero-content" style={{ pointerEvents: 'none', marginTop: '100px' }}>
          <h1 className="hero-title">
            Immersive <span className="gradient-text" style={{ background: 'linear-gradient(to right, var(--accent-1), var(--accent-2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>3D Commerce</span><br /> Infrastructure for Next-Generation Retail.
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2.5rem', maxWidth: '500px' }}>
            Reduce product return rates by up to 30% and accelerate conversions with interactive 3D & AR. Powered by the proprietary Trikomi SDK, our engine runs natively in mobile browsers—no apps, no plugins, just instant immersion.
          </p>
          <div className="hero-actions" style={{ display: 'flex', gap: '1rem', pointerEvents: 'auto', marginBottom: '2rem' }}>
            <a href="https://victorshell-3d.github.io/trikomi-react-demo/" target="_blank" rel="noopener noreferrer" className="cta-button primary large" style={{ display: 'inline-flex', textDecoration: 'none', alignItems: 'center', justifyContent: 'center' }}>Launch Live 3D Demo</a>
            <a href="#pricing" className="cta-button secondary large" style={{ display: 'inline-flex', textDecoration: 'none', alignItems: 'center', justifyContent: 'center' }}>Explore the Cloud Platform</a>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', opacity: 0.8 }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Seamless Integration:</span>
            <div style={{ display: 'flex', gap: '1rem', fontWeight: 600, color: 'var(--text-main)', fontSize: '0.9rem' }}>
              <span>Shopify</span>
              <span>•</span>
              <span>WooCommerce</span>
              <span>•</span>
              <span>Custom APIs</span>
            </div>
          </div>
        </div>

        {/* Transparent visual area overlay matching grid layout column */}
        <div className="hero-visual" style={{ pointerEvents: 'none', height: '500px' }} />
      </div>
    </section>
  );
};
