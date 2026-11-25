import React, { useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';
import {
  ThreeViewer,
  OrbitControlsPlugin,
  EnvironmentPlugin,
  GLTFPlugin,
  BloomPlugin,
  FloorPlugin,
  DiamondPlugin,
  viewerStore
} from '@trikomi/core';

export const TestJewelryRoute = observer(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ThreeViewer | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Set global viewerStore defaults
    viewerStore.setFloorTransparent(true);
    viewerStore.setBloomEnabled(true);
    viewerStore.setBloomStrength(0.1);
    viewerStore.setBloomRadius(0.2);
    viewerStore.setBloomThreshold(0.85);

    // 2. Instantiate ThreeViewer with plugins registered in onAuthorized
    const viewer = new ThreeViewer(containerRef.current, viewerStore, {
      assetBaseUrl: '/assets/',
      onAuthorized: () => {
        console.log('🔐 [TestJewelryRoute] License Authorized -> Attaching Plugins');
        viewer.addPlugin(new EnvironmentPlugin());
        viewer.addPlugin(new FloorPlugin());
        viewer.addPlugin(new BloomPlugin());
        viewer.addPlugin(new DiamondPlugin());
      }
    });

    viewerStore.viewer = viewer;
    viewerRef.current = viewer;

    viewer.addPlugin(new OrbitControlsPlugin());
    viewer.addPlugin(new GLTFPlugin());

    // 3. Load model
    const gltfPlugin = viewer.getPlugin(GLTFPlugin) as GLTFPlugin;
    if (gltfPlugin && gltfPlugin.loadModel) {
      console.log('💎 [TestJewelryRoute] Loading /assets/engagementring_configurator_7e501e7261.glb...');
      gltfPlugin.loadModel('/assets/engagementring_configurator_7e501e7261.glb', 'jewelry_model').then(() => {
        viewerStore.setActiveModelName('jewelry_model');
        console.log('✅ [TestJewelryRoute] Model loaded and activeModelName set');
      }).catch(err => {
        console.error('❌ [TestJewelryRoute] Failed to load engagementring_configurator_7e501e7261.glb', err);
      });
    }

    return () => {
      console.log('🧹 [TestJewelryRoute] Teardown & Unmount');
      viewerStore.setActiveModelName('');
      viewerStore.viewer = null;
      viewer.dispose();
      viewerRef.current = null;
    };
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#0a0c1c' }}>
      {/* Test Navigation Bar */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 1000,
        display: 'flex',
        gap: '12px',
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(16px)',
        padding: '8px 16px',
        borderRadius: '30px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
      }}>
        <button
          onClick={() => navigate('/test-jewelry')}
          style={{
            padding: '8px 18px',
            borderRadius: '20px',
            border: 'none',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer'
          }}
        >
          💎 3D Jewelry Test Route (/test-jewelry)
        </button>
        <button
          onClick={() => navigate('/login')}
          style={{
            padding: '8px 18px',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.2)',
            background: 'transparent',
            color: '#94a3b8',
            fontWeight: 600,
            fontSize: '0.85rem',
            cursor: 'pointer'
          }}
        >
          🔐 Switch to Login Route (/login)
        </button>
      </div>

      {/* 3D Viewport Canvas */}
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
});
