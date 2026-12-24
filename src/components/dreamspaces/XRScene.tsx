import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Sphere, MeshDistortMaterial, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface XRSceneProps {
  activeSpace: string | null;
}

const AnimatedSphere = ({ position, color }: { position: [number, number, number]; color: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[0.5, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const XRScene = ({ activeSpace }: XRSceneProps) => {
  const getSceneConfig = () => {
    switch (activeSpace) {
      case 'concert':
        return {
          spheres: [
            { position: [-2, 0, 0] as [number, number, number], color: '#8b5cf6' },
            { position: [2, 0, 0] as [number, number, number], color: '#ec4899' },
            { position: [0, 2, -2] as [number, number, number], color: '#f59e0b' },
          ],
          stars: true,
        };
      case 'meditation':
        return {
          spheres: [
            { position: [0, 0, 0] as [number, number, number], color: '#3b82f6' },
            { position: [-3, 1, -2] as [number, number, number], color: '#06b6d4' },
          ],
          stars: true,
        };
      case 'social':
        return {
          spheres: [
            { position: [-1, 0, 0] as [number, number, number], color: '#10b981' },
            { position: [1, 0, 0] as [number, number, number], color: '#34d399' },
            { position: [0, 1.5, -1] as [number, number, number], color: '#6ee7b7' },
          ],
          stars: false,
        };
      case 'podcast':
        return {
          spheres: [
            { position: [0, 0, 0] as [number, number, number], color: '#f97316' },
            { position: [-2, 0.5, -1] as [number, number, number], color: '#ef4444' },
          ],
          stars: false,
        };
      default:
        return {
          spheres: [
            { position: [0, 0, 0] as [number, number, number], color: '#6366f1' },
          ],
          stars: true,
        };
    }
  };

  const config = getSceneConfig();

  return (
    <div className="h-[500px] w-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#6366f1" />
        
        {config.stars && <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />}
        
        {config.spheres.map((sphere, index) => (
          <AnimatedSphere key={index} position={sphere.position} color={sphere.color} />
        ))}
        
        <Environment preset="night" />
        <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default XRScene;
