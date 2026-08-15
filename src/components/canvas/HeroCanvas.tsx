import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// 3D Flag Mesh with animated cloth wave shader material
function Flag3D() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Custom texture generation for tricolor flag with Ashoka Chakra
  const [flagTexture] = useState(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 341;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Saffron top
      ctx.fillStyle = '#FF9933';
      ctx.fillRect(0, 0, 512, 113.6);
      // White middle
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 113.6, 512, 113.6);
      // Green bottom
      ctx.fillStyle = '#138808';
      ctx.fillRect(0, 227.2, 512, 113.6);

      // Ashoka Chakra center
      const centerX = 256;
      const centerY = 170.6;
      const radius = 45;

      ctx.strokeStyle = '#000080';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(centerX, centerY, 5, 0, 2 * Math.PI);
      ctx.fillStyle = '#000080';
      ctx.fill();

      // 24 Spokes
      for (let i = 0; i < 24; i++) {
        const angle = (i * 15 * Math.PI) / 180;
        const x2 = centerX + radius * Math.cos(angle);
        const y2 = centerY + radius * Math.sin(angle);
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x2, y2);
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  });

  // Animate flag cloth wave vertices
  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const geom = meshRef.current.geometry as THREE.PlaneGeometry;
    const pos = geom.attributes.position;
    const time = clock.getElapsedTime() * 3;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Wave equation propagating along X axis
      const z = Math.sin(x * 1.5 + time) * 0.25 * (x + 2) + Math.cos(y * 2 + time * 0.8) * 0.1;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0.5, 0]} rotation={[0.1, -0.3, 0]}>
        <planeGeometry args={[4.5, 3, 32, 32]} />
        <meshStandardMaterial
          map={flagTexture}
          side={THREE.DoubleSide}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
    </Float>
  );
}

// Check WebGL availability
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch {
    return false;
  }
}

export default function HeroCanvas() {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {webglSupported ? (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} color="#FFF5EA" />
          <directionalLight position={[-5, -2, -2]} intensity={0.5} color="#FF9933" />
          
          <Flag3D />

          {/* Floating Tricolor Light Particles */}
          <Sparkles count={80} scale={[12, 12, 12]} size={4} speed={0.4} color="#FF9933" />
          <Sparkles count={80} scale={[12, 12, 12]} size={4} speed={0.4} color="#138808" />
          <Sparkles count={60} scale={[12, 12, 12]} size={5} speed={0.3} color="#FFFFFF" />
        </Canvas>
      ) : (
        /* CSS / SVG 2D Animated Flag Fallback */
        <div className="w-full h-full flex items-center justify-center relative">
          <div className="w-80 h-52 rounded-lg shadow-2xl overflow-hidden border-2 border-slate-700 animate-pulse relative bg-gradient-to-b from-[#FF9933] via-white to-[#138808] flex items-center justify-center">
            {/* SVG Ashoka Chakra */}
            <svg className="w-20 h-20 text-[#000080] animate-spin-slow" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" />
              <circle cx="50" cy="50" r="5" fill="currentColor" />
              {Array.from({ length: 24 }).map((_, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={50 + 45 * Math.cos((i * 15 * Math.PI) / 180)}
                  y2={50 + 45 * Math.sin((i * 15 * Math.PI) / 180)}
                  stroke="currentColor"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
