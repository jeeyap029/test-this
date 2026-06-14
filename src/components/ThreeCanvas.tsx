'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export const ThreeCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();
    // Add atmospheric deep fog to blend the scene with the dark background
    scene.fog = new THREE.FogExp2('#0a0503', 0.08);

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 3.5, 8);
    camera.lookAt(0, 0.3, 0);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 4. Create Latte Art Texture dynamically using a HTML5 Canvas
    const latteCanvas = document.createElement('canvas');
    latteCanvas.width = 512;
    latteCanvas.height = 512;
    const ctx = latteCanvas.getContext('2d');
    if (ctx) {
      // Background Coffee (Espresso)
      ctx.fillStyle = '#2d140a';
      ctx.fillRect(0, 0, 512, 512);

      // Crema Ring
      const grad = ctx.createRadialGradient(256, 256, 100, 256, 256, 250);
      grad.addColorStop(0, '#2d140a');
      grad.addColorStop(0.6, '#462312');
      grad.addColorStop(0.85, '#6a3c1e');
      grad.addColorStop(1, '#8e5831');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(256, 256, 256, 0, Math.PI * 2);
      ctx.fill();

      // Rosetta / Leaf Latte Art (Cream White)
      ctx.strokeStyle = '#f5ebd0';
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.shadowColor = '#4a2711';
      ctx.shadowBlur = 8;

      // Draw the central stem
      ctx.beginPath();
      ctx.moveTo(256, 420);
      ctx.bezierCurveTo(256, 320, 256, 180, 256, 120);
      ctx.stroke();

      // Draw the side leaves
      for (let i = 0; i < 6; i++) {
        const y = 350 - i * 40;
        const width = 80 - i * 8;
        
        // Left leaf
        ctx.beginPath();
        ctx.moveTo(256, y);
        ctx.quadraticCurveTo(256 - width, y - 20, 256 - width * 0.7, y - 50);
        ctx.quadraticCurveTo(256, y - 30, 256, y - 10);
        ctx.fillStyle = '#f5ebd0';
        ctx.fill();
        ctx.stroke();

        // Right leaf
        ctx.beginPath();
        ctx.moveTo(256, y);
        ctx.quadraticCurveTo(256 + width, y - 20, 256 + width * 0.7, y - 50);
        ctx.quadraticCurveTo(256, y - 30, 256, y - 10);
        ctx.fillStyle = '#f5ebd0';
        ctx.fill();
        ctx.stroke();
      }

      // Heart at the top
      ctx.beginPath();
      ctx.moveTo(256, 125);
      ctx.bezierCurveTo(236, 105, 226, 135, 256, 155);
      ctx.bezierCurveTo(286, 135, 276, 105, 256, 125);
      ctx.fillStyle = '#f5ebd0';
      ctx.fill();
      ctx.stroke();
    }
    const latteTexture = new THREE.CanvasTexture(latteCanvas);

    // 5. Cup Model construction
    const cupGroup = new THREE.Group();

    // Materials
    const luxuryCeramicMat = new THREE.MeshStandardMaterial({
      color: '#160d0a', // Deep espresso brown
      roughness: 0.12,
      metalness: 0.08,
      bumpScale: 0.05,
    });

    const goldTrimMat = new THREE.MeshStandardMaterial({
      color: '#cfa87b', // Luxury Gold
      roughness: 0.15,
      metalness: 0.95,
    });

    const coffeeLiquidMat = new THREE.MeshStandardMaterial({
      map: latteTexture,
      roughness: 0.2,
      metalness: 0.1,
    });

    // Saucer (Plate)
    const saucerGeo = new THREE.CylinderGeometry(2.4, 1.6, 0.15, 64);
    const saucer = new THREE.Mesh(saucerGeo, luxuryCeramicMat);
    saucer.position.y = -0.5;
    saucer.receiveShadow = true;
    saucer.castShadow = true;
    cupGroup.add(saucer);

    // Saucer Gold Rim
    const saucerGoldGeo = new THREE.TorusGeometry(2.38, 0.04, 16, 100);
    const saucerGold = new THREE.Mesh(saucerGoldGeo, goldTrimMat);
    saucerGold.rotation.x = Math.PI / 2;
    saucerGold.position.y = -0.44;
    cupGroup.add(saucerGold);

    // Cup Body
    const cupGeo = new THREE.CylinderGeometry(1.6, 1.2, 1.8, 64);
    const cup = new THREE.Mesh(cupGeo, luxuryCeramicMat);
    cup.position.y = 0.4;
    cup.castShadow = true;
    cup.receiveShadow = true;
    cupGroup.add(cup);

    // Cup Handle
    const handleGeo = new THREE.TorusGeometry(0.55, 0.14, 32, 64, Math.PI * 1.2);
    const handle = new THREE.Mesh(handleGeo, luxuryCeramicMat);
    handle.position.set(1.4, 0.4, 0);
    handle.rotation.z = -Math.PI / 2.5;
    handle.castShadow = true;
    cupGroup.add(handle);

    // Cup Inner Rim Gold Line
    const cupRimGoldGeo = new THREE.TorusGeometry(1.59, 0.03, 16, 100);
    const cupRimGold = new THREE.Mesh(cupRimGoldGeo, goldTrimMat);
    cupRimGold.rotation.x = Math.PI / 2;
    cupRimGold.position.y = 1.31;
    cupGroup.add(cupRimGold);

    // Coffee Liquid
    const liquidGeo = new THREE.CylinderGeometry(1.54, 1.5, 0.08, 64);
    const liquid = new THREE.Mesh(liquidGeo, coffeeLiquidMat);
    liquid.position.y = 1.22;
    cupGroup.add(liquid);

    scene.add(cupGroup);

    // 6. Floating Coffee Beans
    const beanGroup = new THREE.Group();
    const beans: {
      mesh: THREE.Mesh;
      speedX: number;
      speedY: number;
      speedZ: number;
      bobSpeed: number;
      bobOffset: number;
      orbitSpeed: number;
      orbitRadius: number;
      orbitAngle: number;
      baseY: number;
    }[] = [];

    // Simple procedural bean texture
    const beanCanvas = document.createElement('canvas');
    beanCanvas.width = 128;
    beanCanvas.height = 128;
    const beanCtx = beanCanvas.getContext('2d');
    if (beanCtx) {
      beanCtx.fillStyle = '#422419';
      beanCtx.fillRect(0, 0, 128, 128);
      // Dark shadow center groove
      beanCtx.fillStyle = '#1e0d07';
      beanCtx.fillRect(60, 0, 8, 128);
    }
    const beanTexture = new THREE.CanvasTexture(beanCanvas);

    const beanMat = new THREE.MeshStandardMaterial({
      map: beanTexture,
      roughness: 0.4,
      metalness: 0.1,
    });

    const beanGeometry = new THREE.SphereGeometry(0.18, 16, 16);
    beanGeometry.scale(1.7, 1.0, 1.1); // Squish into coffee bean shape

    const numBeans = 14;
    for (let i = 0; i < numBeans; i++) {
      const bean = new THREE.Mesh(beanGeometry, beanMat);
      
      // Random position around the cup
      const angle = (i / numBeans) * Math.PI * 2 + Math.random() * 0.5;
      const radius = 2.4 + Math.random() * 1.5;
      const y = -0.2 + Math.random() * 2.2;
      
      bean.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      bean.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      bean.castShadow = true;
      beanGroup.add(bean);

      beans.push({
        mesh: bean,
        speedX: 0.005 + Math.random() * 0.01,
        speedY: 0.003 + Math.random() * 0.008,
        speedZ: 0.005 + Math.random() * 0.01,
        bobSpeed: 1 + Math.random() * 2,
        bobOffset: Math.random() * Math.PI * 2,
        orbitSpeed: 0.1 + Math.random() * 0.15,
        orbitRadius: radius,
        orbitAngle: angle,
        baseY: y,
      });
    }
    scene.add(beanGroup);

    // 7. Background Particles (Glowing Embers)
    const particleCount = 120;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);
    const particleSpeeds = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      // Spread across a cylinder-like volume
      const angle = Math.random() * Math.PI * 2;
      const radius = 1 + Math.random() * 8;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -3 + Math.random() * 10;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      
      particleScales[i] = 0.02 + Math.random() * 0.08;
      particleSpeeds[i] = 0.005 + Math.random() * 0.015;
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Tiny round glowing dots texture
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext('2d');
    if (pCtx) {
      const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(245, 230, 196, 1)');
      grad.addColorStop(0.4, 'rgba(207, 168, 123, 0.8)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      pCtx.fillStyle = grad;
      pCtx.beginPath();
      pCtx.arc(8, 8, 8, 0, Math.PI * 2);
      pCtx.fill();
    }
    const pTexture = new THREE.CanvasTexture(pCanvas);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.16,
      map: pTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: '#cfa87b',
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 8. Realistic Steam Particles
    const steamCount = 35;
    const steamGroup = new THREE.Group();
    const steamParticles: {
      mesh: THREE.Mesh;
      age: number;
      life: number;
      speedY: number;
      speedX: number;
      scaleSpeed: number;
      driftSeed: number;
    }[] = [];

    // Subtle fuzzy steam cloud texture
    const steamCanvas = document.createElement('canvas');
    steamCanvas.width = 64;
    steamCanvas.height = 64;
    const sCtx = steamCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
      grad.addColorStop(0.5, 'rgba(250, 240, 220, 0.06)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(32, 32, 32, 0, Math.PI * 2);
      sCtx.fill();
    }
    const steamTexture = new THREE.CanvasTexture(steamCanvas);

    const steamMat = new THREE.MeshBasicMaterial({
      map: steamTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const steamGeo = new THREE.PlaneGeometry(0.8, 0.8);

    for (let i = 0; i < steamCount; i++) {
      const mesh = new THREE.Mesh(steamGeo, steamMat.clone());
      mesh.rotation.y = Math.PI / 2;
      resetSteamParticle(mesh, i * (3 / steamCount)); // Stagger spawn times
      steamGroup.add(mesh);
      
      steamParticles.push({
        mesh,
        age: i * (3 / steamCount),
        life: 2.5 + Math.random() * 1.5,
        speedY: 0.012 + Math.random() * 0.01,
        speedX: -0.003 + Math.random() * 0.006,
        scaleSpeed: 0.008 + Math.random() * 0.008,
        driftSeed: Math.random() * 100,
      });
    }
    scene.add(steamGroup);

    function resetSteamParticle(mesh: THREE.Mesh, delay = 0) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 1.0; // Keep within coffee surface
      mesh.position.set(
        Math.cos(angle) * radius,
        1.22 + (delay * -0.5), // offset start height by staggered delay
        Math.sin(angle) * radius
      );
      mesh.scale.set(0.1, 0.1, 0.1);
      (mesh.material as THREE.MeshBasicMaterial).opacity = 0;
    }

    // 9. Cinematic Lighting
    // Warm key light from top-left
    const keyLight = new THREE.DirectionalLight('#f5e6c4', 3.5);
    keyLight.position.set(-5, 8, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    // Warm rim light from back-right
    const rimLight = new THREE.DirectionalLight('#cfa87b', 2.0);
    rimLight.position.set(5, 4, -4);
    scene.add(rimLight);

    // Floor fill light
    const fillLight = new THREE.DirectionalLight('#4a2c1b', 0.8);
    fillLight.position.set(0, -6, 0);
    scene.add(fillLight);

    // Warm soft glowing point light above the coffee cup
    const pointLight = new THREE.PointLight('#f5ebd0', 1.5, 6);
    pointLight.position.set(0, 2.5, 0.5);
    scene.add(pointLight);

    // Ambient light
    const ambientLight = new THREE.AmbientLight('#180f0c', 0.6);
    scene.add(ambientLight);

    // 10. Mouse Interaction / Parallax Setup
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse positions between -1 and 1
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 11. Handle Resizing
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 12. Animation loop
    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Slow rotation of the coffee cup group
      cupGroup.rotation.y = elapsedTime * 0.15;
      
      // Gentle bobbing up and down for the cup
      cupGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.08;

      // Rotate saucer slightly opposite
      saucer.rotation.y = -elapsedTime * 0.02;

      // Animate floating beans
      beans.forEach((b) => {
        // Orbit beans around the cup
        b.orbitAngle += b.orbitSpeed * 0.015;
        b.mesh.position.x = Math.cos(b.orbitAngle) * b.orbitRadius;
        b.mesh.position.z = Math.sin(b.orbitAngle) * b.orbitRadius;

        // Bob beans up and down
        b.mesh.position.y = b.baseY + Math.sin(elapsedTime * b.bobSpeed + b.bobOffset) * 0.15;

        // Rotate beans on their axes
        b.mesh.rotation.x += b.speedX;
        b.mesh.rotation.y += b.speedY;
        b.mesh.rotation.z += b.speedZ;
      });

      // Animate background particles (float slowly upward and drift)
      const posArr = particleGeometry.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        // Y goes up
        posArr[i * 3 + 1] += particleSpeeds[i];
        // X and Z drift slightly
        posArr[i * 3] += Math.sin(elapsedTime + i) * 0.001;
        
        // Reset if goes too high
        if (posArr[i * 3 + 1] > 6) {
          posArr[i * 3 + 1] = -3;
        }
      }
      particleGeometry.attributes.position.needsUpdate = true;

      // Animate steam particles
      steamParticles.forEach((sp, idx) => {
        sp.age += 0.016; // Approx. delta time at 60fps

        // Rise Y
        sp.mesh.position.y += sp.speedY;

        // Drift X/Z with sine wave
        sp.mesh.position.x += Math.sin(elapsedTime * 1.5 + sp.driftSeed) * 0.003 + sp.speedX;
        sp.mesh.position.z += Math.cos(elapsedTime * 1.2 + sp.driftSeed) * 0.002;

        // Fade in first, then fade out near death
        const lifeRatio = sp.age / sp.life;
        let opacity = 0;
        if (lifeRatio < 0.2) {
          opacity = (lifeRatio / 0.2) * 0.35; // Fades in to max 0.35 opacity
        } else if (lifeRatio < 1.0) {
          opacity = (1 - (lifeRatio - 0.2) / 0.8) * 0.35; // Fades out
        }
        (sp.mesh.material as THREE.MeshBasicMaterial).opacity = opacity;

        // Expand steam cloud
        const scaleVal = 0.2 + sp.age * 0.95;
        sp.mesh.scale.set(scaleVal, scaleVal, scaleVal);

        // Keep steam aligned to face the camera (billboard effect)
        sp.mesh.rotation.copy(camera.rotation);

        // Reset if dead
        if (sp.age >= sp.life) {
          sp.age = 0;
          sp.life = 2.5 + Math.random() * 1.5;
          resetSteamParticle(sp.mesh);
        }
      });

      // Mouse Parallax movement smoothing
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Apply subtle tilt to the main scene based on mouse
      scene.rotation.y = targetX * 0.15;
      scene.rotation.x = -targetY * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    // 13. Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full min-h-[350px] md:min-h-[500px] lg:min-h-[600px] cursor-grab active:cursor-grabbing relative overflow-hidden"
      style={{ touchAction: 'none' }}
    />
  );
};
