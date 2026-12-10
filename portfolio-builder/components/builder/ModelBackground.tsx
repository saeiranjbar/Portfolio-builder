'use client';
import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';

/** Transparent background renderer. The canvas is deliberately non-interactive so page controls remain usable. */
export default function ModelBackground({ url, autoRotate = true, demo = false }: { url?: string; autoRotate?: boolean; demo?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || (!url && !demo)) return;
    setError(false);
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { setError(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
    camera.position.set(0, 0, 4.5);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x555d77, 2));
    const light = new THREE.DirectionalLight(0xffffff, 2.5); light.position.set(3, 4, 5); scene.add(light);
    const pivot = new THREE.Group(); scene.add(pivot);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let active = true, frame = 0, model: THREE.Object3D | null = null;
    const dispose = (object: THREE.Object3D) => object.traverse(child => {
      const mesh = child as THREE.Mesh;
      mesh.geometry?.dispose();
      const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
      materials.forEach(material => { for (const value of Object.values(material)) if (value instanceof THREE.Texture) value.dispose(); material.dispose(); });
    });
    const resize = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    const observer = new ResizeObserver(resize); observer.observe(el); resize();
    const load = async () => {
      if (demo) return new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshStandardMaterial({ color: '#9fcdf5', metalness: 0.65, roughness: 0.25 }));
      const suffix = (url || '').split(/[?#]/)[0].toLowerCase();
      if (suffix.endsWith('.glb') || suffix.endsWith('.gltf')) return (await new GLTFLoader().loadAsync(url!)).scene;
      if (suffix.endsWith('.fbx')) return await new FBXLoader().loadAsync(url!);
      if (suffix.endsWith('.obj')) return await new OBJLoader().loadAsync(url!);
      throw new Error('Unsupported model format');
    };
    load().then(object => {
      if (!active) { dispose(object); return; }
      model = object;
      const box = new THREE.Box3().setFromObject(object), center = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
      const largest = Math.max(size.x, size.y, size.z, 0.0001);
      object.position.sub(center); pivot.scale.setScalar(2 / largest); pivot.add(object); renderer.render(scene, camera);
    }).catch(() => { if (active) setError(true); });
    let last = 0;
    const animate = (time: number) => { if (!active) return; if (autoRotate && !reduced) pivot.rotation.y += Math.min((time - (last || time)) / 1000, 0.05) * 0.4; last = time; renderer.render(scene, camera); if (!reduced) frame = requestAnimationFrame(animate); };
    frame = requestAnimationFrame(animate);
    return () => { active = false; cancelAnimationFrame(frame); observer.disconnect(); if (model) dispose(model); renderer.dispose(); renderer.domElement.remove(); };
  }, [url, autoRotate, demo]);
  return <div ref={root} style={{ position: 'relative', width: '100%', height: '100%' }}>{error && <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 12 }}>Unable to load 3D model.</span>}</div>;
}
