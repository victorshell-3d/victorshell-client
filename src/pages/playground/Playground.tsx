import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

interface LogEntry {
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
  details?: any;
}

export const Playground = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Playground Config State
  const [configInput, setConfigInput] = useState<string>(
    `window.trikomi_config = {\n    apiKey: '', // Paste public API key from dashboard\n    fallbackJwt: '' // Optional offline JWT fallback\n};`
  );
  const [domainInput, setDomainInput] = useState<string>(window.location.hostname || 'localhost');
  const [extractedApiKey, setExtractedApiKey] = useState<string>('');
  const [extractedJwt, setExtractedJwt] = useState<string>('');

  const [loading, setLoading] = useState<boolean>(false);
  const [syncResult, setSyncResult] = useState<any>(null);
  const [validateResult, setValidateResult] = useState<any>(null);
  const [jwtClaims, setJwtClaims] = useState<any>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  // Parse config input whenever user changes text
  useEffect(() => {
    try {
      const keyMatch = configInput.match(/apiKey\s*:\s*['"]([^'"]+)['"]/);
      const jwtMatch = configInput.match(/fallbackJwt\s*:\s*['"]([^'"]+)['"]/);

      const apiKey = keyMatch ? keyMatch[1] : '';
      const jwt = jwtMatch ? jwtMatch[1] : '';

      setExtractedApiKey(apiKey);
      setExtractedJwt(jwt);

      if (jwt) {
        decodeJwtPayload(jwt);
      }
    } catch (e) {
      // ignore partial typing errors
    }
  }, [configInput]);

  const addLog = (type: 'info' | 'success' | 'warning' | 'error', message: string, details?: any) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [{ timestamp: time, type, message, details }, ...prev]);
  };

  const decodeJwtPayload = (tokenString: string) => {
    try {
      const parts = tokenString.split('.');
      if (parts.length === 3) {
        const payloadStr = atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'));
        const parsed = JSON.parse(payloadStr);
        setJwtClaims(parsed);
        return parsed;
      }
    } catch (e) {
      setJwtClaims(null);
    }
    return null;
  };

  // Test 1: Sync License (API Key -> ES256 Token)
  const handleSyncLicense = async () => {
    if (!extractedApiKey) {
      addLog('error', 'Sync Failed: No API Key found in configuration snippet.');
      return;
    }

    setLoading(true);
    addLog('info', `Initiating POST /api/public/sync-license for Domain [${domainInput}]...`);

    try {
      const res = await fetch('/api/public/sync-license', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: extractedApiKey, domain: domainInput })
      });

      const data = await res.json();
      setSyncResult(data);

      if (res.ok) {
        addLog('success', 'Sync Successful! Received ES256 Signed License JWT.', data);
        if (data.token) {
          decodeJwtPayload(data.token);
        }
      } else {
        addLog('error', `Sync Rejected (HTTP ${res.status}): ${data.message || 'Unauthorized'}`, data);
      }
    } catch (err: any) {
      addLog('error', `Network Error during Sync: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Test 2: Validate License Token
  const handleValidateLicense = async () => {
    const tokenToValidate = syncResult?.token || extractedJwt;
    if (!tokenToValidate) {
      addLog('error', 'Validate Failed: No JWT token available (Sync first or provide fallbackJwt).');
      return;
    }

    setLoading(true);
    addLog('info', `Initiating POST /api/public/validate-license for Domain [${domainInput}]...`);

    try {
      const res = await fetch('/api/public/validate-license', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tokenToValidate, domain: domainInput })
      });

      const data = await res.json();
      setValidateResult(data);

      if (data.revoked) {
        addLog('warning', `License Validation Status: REVOKED! Reason: ${data.reason}`, data);
      } else {
        addLog('success', 'License Validation Status: ACTIVE & VALID!', data);
      }
    } catch (err: any) {
      addLog('error', `Network Error during Validation: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Test 3: Run Full SDK Lifecycle
  const handleRunFullTest = async () => {
    addLog('info', '--- Starting Full Trikomi SDK Initialization Test ---');
    await handleSyncLicense();
    await handleValidateLicense();
  };

  useEffect(() => {
    if (!containerRef.current) return;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#010206');

    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.5, 4.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);

    // --- ORBIT CONTROLS ---
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 2.5;
    controls.maxDistance = 10;

    // --- POST PROCESSING (BLOOM) ---
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.8,  // Bloom strength
      0.35, // Bloom radius
      0.25  // Bloom threshold
    );
    composer.addPass(bloomPass);

    // --- ENVIRONMENT MAP (HDRI) ---
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();

    new RGBELoader().load('/studio_small_09_1k.hdr', (texture) => {
      texture.wrapS = THREE.RepeatWrapping;
      texture.offset.set(0.5, 0);
      const envMap = pmremGenerator.fromEquirectangular(texture).texture;
      scene.environment = envMap;
      scene.environmentRotation.set(0, Math.PI, 0);
      texture.dispose();
      pmremGenerator.dispose();
    });

    // --- LIGHTING ---
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.1);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight('#00f2fe', 10, 15);
    blueLight.position.set(-3, 2, 3);
    scene.add(blueLight);

    const magentaLight = new THREE.PointLight('#ff0844', 10, 15);
    magentaLight.position.set(3, 2, 3);
    scene.add(magentaLight);

    // --- SHARED GLOW TEXTURE ---
    const dotCanvas = document.createElement('canvas');
    dotCanvas.width = 32; dotCanvas.height = 32;
    const dCtx = dotCanvas.getContext('2d')!;
    const gradient = dCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)'); 
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)'); 
    dCtx.fillStyle = gradient;
    dCtx.fillRect(0, 0, 32, 32);
    const swarmTexture = new THREE.CanvasTexture(dotCanvas);

    // --- 3D ROUNDED CUBE TILES (INSTANCED MESH) ---
    const envGeometries: THREE.BufferGeometry[] = [];
    const envMaterials: THREE.Material[] = [];
    const envGroup = new THREE.Group();
    scene.add(envGroup);

    const tileGeo = new RoundedBoxGeometry(0.95, 0.15, 0.95, 4, 0.06);
    tileGeo.computeBoundingBox();
    tileGeo.computeBoundingSphere();
    tileGeo.boundingSphere!.radius = 25.0; 
    envGeometries.push(tileGeo);

    const tileMat = new THREE.MeshPhysicalMaterial({
      color: 0x050811,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.9,
      ior: 1.5,
      thickness: 0.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.85
    });
    envMaterials.push(tileMat);

    const floorSize = 30;
    const totalTiles = floorSize * floorSize;
    const floorInstancedMesh = new THREE.InstancedMesh(tileGeo, tileMat, totalTiles);
    floorInstancedMesh.raycast = () => {};

    const dummy = new THREE.Object3D();
    let index = 0;
    const halfSize = floorSize / 2;

    for (let x = 0; x < floorSize; x++) {
      for (let z = 0; z < floorSize; z++) {
        const posX = (x - halfSize) * 1.05;
        const posZ = (z - halfSize) * 1.05;
        const posY = -0.075;

        dummy.position.set(posX, posY, posZ);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();

        floorInstancedMesh.setMatrixAt(index++, dummy.matrix);
      }
    }
    floorInstancedMesh.instanceMatrix.needsUpdate = true;
    envGroup.add(floorInstancedMesh);

    // Underlying Glow Plane
    const glowPlaneGeo = new THREE.PlaneGeometry(floorSize * 1.05, floorSize * 1.05);
    envGeometries.push(glowPlaneGeo);
    const glowPlaneMat = new THREE.MeshBasicMaterial({
      color: 0x00f2fe,
      transparent: true,
      opacity: 0.04,
      side: THREE.DoubleSide
    });
    envMaterials.push(glowPlaneMat);
    const glowPlane = new THREE.Mesh(glowPlaneGeo, glowPlaneMat);
    glowPlane.rotation.x = -Math.PI / 2;
    glowPlane.position.y = -0.16;
    envGroup.add(glowPlane);

    // --- PARTICLE SWARM ---
    const particleCount = 800;
    const swarmGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = Math.random() * 5 + 0.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      velocities[i * 3] = (Math.random() - 0.5) * 0.005;
      velocities[i * 3 + 1] = Math.random() * 0.003 + 0.001;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.005;
    }

    swarmGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const swarmMat = new THREE.PointsMaterial({
      size: 0.15,
      map: swarmTexture,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0x00f2fe
    });

    const swarm = new THREE.Points(swarmGeo, swarmMat);
    scene.add(swarm);

    // Spark Particles
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPositions = new Float32Array(20 * 3);
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: 0.08,
      map: swarmTexture,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xffffff
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    scene.add(sparkPoints);

    // --- RAYCASTER MOUSE INTERACTION ---
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);

    const onPointerMove = (event: PointerEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove);

    // --- ANIMATION LOOP ---
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();

      controls.update();

      // Mouse Raycasting against invisible plane
      const planeIntersection = new THREE.Vector3();
      const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(floorPlane, planeIntersection);

      // Animate Particles
      const posAttr = swarmGeo.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      for (let i = 0; i < particleCount; i++) {
        posArray[i * 3] += velocities[i * 3];
        posArray[i * 3 + 1] += velocities[i * 3 + 1];
        posArray[i * 3 + 2] += velocities[i * 3 + 2];

        if (posArray[i * 3 + 1] > 6) {
          posArray[i * 3 + 1] = 0.2;
          posArray[i * 3] = (Math.random() - 0.5) * 20;
          posArray[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }
      }
      posAttr.needsUpdate = true;

      // Animate Lights
      blueLight.position.x = Math.sin(time * 0.5) * 4;
      blueLight.position.z = Math.cos(time * 0.5) * 4;

      magentaLight.position.x = Math.cos(time * 0.3) * 4;
      magentaLight.position.z = Math.sin(time * 0.3) * 4;

      composer.render();
    };

    renderer.setAnimationLoop(animate);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
      composer.dispose();
      swarmGeo.dispose();
      swarmMat.dispose();
      swarmTexture.dispose();
      controls.dispose();
      envGeometries.forEach(g => g.dispose());
      envMaterials.forEach(m => m.dispose());
      sparkGeo.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#010206', fontFamily: "'Inter', sans-serif" }}>
      {/* 3D Canvas Background Container */}
      <div ref={containerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }} />

      {/* Trikomi SDK Testing Interface Glass Overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 2,
        pointerEvents: 'none',
        display: 'flex',
        padding: '2rem',
        boxSizing: 'border-box',
        gap: '2rem'
      }}>
        {/* Left Control Panel: Config Input & Controls */}
        <div style={{
          width: '460px',
          maxWidth: '100%',
          background: 'rgba(5, 8, 17, 0.85)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          pointerEvents: 'auto',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          overflowY: 'auto'
        }}>
          <div>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#00f2fe', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
              SDK LICENSE PLAYGROUND
            </span>
            <h2 style={{ margin: '0.3rem 0 0', fontSize: '1.4rem', fontWeight: 800, color: '#ffffff' }}>
              Trikomi License Tester
            </h2>
            <p style={{ margin: '0.3rem 0 0', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
              Paste JS snippet from dashboard to test live domain normalization, JWT validation & offline fallbacks.
            </p>
          </div>

          {/* JS Config Snippet Textarea */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#c084fc' }}>
              Paste JS Config Snippet:
            </label>
            <textarea
              rows={5}
              value={configInput}
              onChange={(e) => setConfigInput(e.target.value)}
              style={{
                width: '100%',
                background: '#010206',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '8px',
                color: '#00f2fe',
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem',
                padding: '0.75rem',
                boxSizing: 'border-box',
                resize: 'vertical',
                outline: 'none'
              }}
            />
          </div>

          {/* Extracted Key Badges */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Extracted API Key:</span>
              <strong style={{ color: extractedApiKey ? '#10b981' : '#ef4444' }}>
                {extractedApiKey ? `${extractedApiKey.slice(0, 16)}...` : 'Not Found'}
              </strong>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)', display: 'flex', justifyContent: 'space-between' }}>
              <span>Offline JWT Fallback:</span>
              <strong style={{ color: extractedJwt ? '#10b981' : '#6b7280' }}>
                {extractedJwt ? 'Detected' : 'None'}
              </strong>
            </div>
          </div>

          {/* Domain Hostname Override Input */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff' }}>
              Simulate Hostname / Domain:
            </label>
            <input
              type="text"
              value={domainInput}
              onChange={(e) => setDomainInput(e.target.value)}
              placeholder="e.g. localhost, mybrand.co.uk, test.com"
              style={{
                width: '100%',
                background: '#010206',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: '8px',
                color: '#ffffff',
                fontSize: '0.8rem',
                padding: '0.6rem 0.8rem',
                boxSizing: 'border-box',
                outline: 'none'
              }}
            />
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.4rem' }}>
            <button
              onClick={handleRunFullTest}
              disabled={loading}
              style={{
                background: 'linear-gradient(135deg, #0071e3, #00f0ff)',
                border: 'none',
                color: '#000',
                fontWeight: 800,
                padding: '0.75rem',
                borderRadius: '8px',
                cursor: loading ? 'wait' : 'pointer',
                fontSize: '0.85rem'
              }}
            >
              {loading ? 'Running SDK Diagnostics...' : '🚀 Run Full SDK Test (Sync + Validate)'}
            </button>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={handleSyncLicense}
                disabled={loading}
                style={{
                  flex: 1,
                  background: 'rgba(192, 132, 252, 0.1)',
                  border: '1px solid rgba(192, 132, 252, 0.3)',
                  color: '#c084fc',
                  fontWeight: 700,
                  padding: '0.6rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '0.75rem'
                }}
              >
                1. Sync License
              </button>
              <button
                onClick={handleValidateLicense}
                disabled={loading}
                style={{
                  flex: 1,
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#10b981',
                  fontWeight: 700,
                  padding: '0.6rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '0.75rem'
                }}
              >
                2. Validate Token
              </button>
            </div>
          </div>
        </div>

        {/* Right Output Panel: Decoded Claims & Real-time Console Logs */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
          pointerEvents: 'auto',
          maxWidth: '700px'
        }}>
          {/* JWT Claims Breakdown Card */}
          {jwtClaims && (
            <div style={{
              background: 'rgba(5, 8, 17, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(0, 242, 254, 0.3)',
              borderRadius: '16px',
              padding: '1.2rem',
              color: '#ffffff'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#00f2fe', letterSpacing: '0.1em', marginBottom: '0.8rem' }}>
                🔑 DECODED ES256 TOKEN CLAIMS
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.8rem', fontSize: '0.75rem' }}>
                <div style={{ background: '#010206', padding: '0.5rem 0.8rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem' }}>Key ID (kid):</div>
                  <strong style={{ color: '#c084fc' }}>{jwtClaims.kid || 'N/A'}</strong>
                </div>
                <div style={{ background: '#010206', padding: '0.5rem 0.8rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem' }}>Trial Account (b):</div>
                  <strong style={{ color: jwtClaims.b ? '#f59e0b' : '#10b981' }}>{jwtClaims.b ? 'YES (Trial)' : 'NO (Paid)'}</strong>
                </div>
                <div style={{ background: '#010206', padding: '0.5rem 0.8rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem' }}>Expires (e):</div>
                  <strong style={{ color: '#00f2fe' }}>{jwtClaims.e ? new Date(jwtClaims.e * 1000).toLocaleDateString() : 'N/A'}</strong>
                </div>
              </div>

              <div style={{ marginTop: '0.8rem', fontSize: '0.75rem' }}>
                <div style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem' }}>Allowed Domains (d):</div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {jwtClaims.d?.map((dom: string, i: number) => (
                    <span key={i} style={{ background: 'rgba(0, 242, 254, 0.1)', color: '#00f2fe', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(0, 242, 254, 0.2)', fontSize: '0.7rem' }}>
                      {dom}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '0.8rem', fontSize: '0.75rem' }}>
                <div style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '0.3rem' }}>Granted Feature Codes (vst):</div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {jwtClaims.features?.map((code: string, i: number) => (
                    <span key={i} style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899', padding: '0.2rem 0.5rem', borderRadius: '4px', border: '1px solid rgba(236, 72, 153, 0.2)', fontSize: '0.7rem' }}>
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Terminal Console Output */}
          <div style={{
            flex: 1,
            background: 'rgba(1, 2, 6, 0.9)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '1.2rem',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: "'Space Mono', monospace",
            overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'rgba(255,255,255,0.5)' }}>
                DIAGNOSTICS LOG CONSOLE
              </span>
              <button
                onClick={() => setLogs([])}
                style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '0.65rem', cursor: 'pointer' }}
              >
                Clear Log
              </button>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.75rem' }}>
              {logs.length === 0 && (
                <div style={{ color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>
                  Ready. Paste JS config snippet and click "Run Full SDK Test" to initiate live diagnostics.
                </div>
              )}
              {logs.map((log, idx) => (
                <div key={idx} style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: '6px',
                  background: log.type === 'error' ? 'rgba(239, 68, 68, 0.1)' : log.type === 'warning' ? 'rgba(245, 158, 11, 0.1)' : log.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                  borderLeft: `3px solid ${log.type === 'error' ? '#ef4444' : log.type === 'warning' ? '#f59e0b' : log.type === 'success' ? '#10b981' : '#00f2fe'}`
                }}>
                  <div style={{ display: 'flex', gap: '0.5rem', color: log.type === 'error' ? '#f87171' : log.type === 'warning' ? '#fbbf24' : log.type === 'success' ? '#34d399' : '#38bdf8' }}>
                    <span>[{log.timestamp}]</span>
                    <span>{log.message}</span>
                  </div>
                  {log.details && (
                    <pre style={{ margin: '0.4rem 0 0', fontSize: '0.65rem', color: 'rgba(255,255,255,0.7)', overflowX: 'auto' }}>
                      {JSON.stringify(log.details, null, 2)}
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
