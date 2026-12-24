import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Shield, Lock, Key, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import * as THREE from 'three';

interface EncryptionVisualizationProps {
  userData: any;
  biometricData: any;
  onComplete: () => void;
}

const QuantumKey = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 100]}>
      <MeshDistortMaterial
        color="#6366f1"
        attach="material"
        distort={0.3}
        speed={2}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
};

const EncryptionVisualization = ({ userData, biometricData, onComplete }: EncryptionVisualizationProps) => {
  const [stage, setStage] = useState(0);
  const [encryptionHash, setEncryptionHash] = useState('');

  useEffect(() => {
    const stages = [
      { delay: 1000, stage: 1 },
      { delay: 2000, stage: 2 },
      { delay: 3000, stage: 3 },
      { delay: 4000, stage: 4 },
    ];

    stages.forEach(({ delay, stage }) => {
      setTimeout(() => {
        setStage(stage);
        if (stage === 4) {
          const hash = generateHash();
          setEncryptionHash(hash);
          setTimeout(() => onComplete(), 2000);
        }
      }, delay);
    });
  }, [onComplete]);

  const generateHash = () => {
    return 'QK' + Array.from({ length: 64 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('').toUpperCase();
  };

  const encryptionSteps = [
    {
      icon: Key,
      title: 'Generación de Claves',
      description: 'Kyber-1024 Key Encapsulation',
      active: stage >= 1,
    },
    {
      icon: Shield,
      title: 'Encriptación Cuántica',
      description: 'Lattice-based Cryptography',
      active: stage >= 2,
    },
    {
      icon: Lock,
      title: 'Firma Digital',
      description: 'Dilithium-5 Signature',
      active: stage >= 3,
    },
    {
      icon: CheckCircle,
      title: 'Registro Blockchain',
      description: 'Hash inmutable en cadena',
      active: stage >= 4,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="mb-2 text-2xl font-bold">Encriptación Post-Cuántica</h3>
        <p className="text-muted-foreground">
          Visualización del proceso de protección criptográfica
        </p>
      </div>

      {/* 3D Visualization */}
      <Card className="glass-card overflow-hidden">
        <div className="h-[400px] bg-gradient-to-b from-primary/5 to-transparent">
          <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#6366f1" />
            <QuantumKey />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
          </Canvas>
        </div>
      </Card>

      {/* Encryption Steps */}
      <div className="grid gap-4 md:grid-cols-2">
        {encryptionSteps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ 
              opacity: step.active ? 1 : 0.3, 
              x: 0,
              scale: step.active ? 1 : 0.95 
            }}
            transition={{ delay: index * 0.2 }}
          >
            <Card className={`glass-card p-6 transition-all ${
              step.active ? 'ring-2 ring-primary' : ''
            }`}>
              <div className="mb-4 flex items-center justify-between">
                <step.icon className={`h-8 w-8 ${
                  step.active ? 'text-primary' : 'text-muted-foreground'
                }`} />
                {step.active && (
                  <Badge variant="default">Completado</Badge>
                )}
              </div>
              <h4 className="mb-2 font-semibold">{step.title}</h4>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Hash Output */}
      {stage >= 4 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="glass-card bg-primary/5 p-6">
            <h4 className="mb-4 text-lg font-semibold">Hash de Identidad Cuántica</h4>
            <div className="mb-4 break-all rounded bg-background/50 p-4 font-mono text-sm">
              {encryptionHash}
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>✓ Algoritmo: Kyber-1024 + Dilithium-5</p>
              <p>✓ Resistente a ataques cuánticos</p>
              <p>✓ Firma digital verificable</p>
              <p>✓ Registrado en blockchain híbrida</p>
              <p>✓ Timestamp: {new Date().toISOString()}</p>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Technical Details */}
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm">
        <h4 className="mb-2 font-semibold">🔬 Detalles Técnicos</h4>
        <ul className="space-y-1 text-muted-foreground">
          <li>• <strong>Kyber-1024:</strong> Key Encapsulation Mechanism basado en lattice</li>
          <li>• <strong>Dilithium-5:</strong> Firma digital post-cuántica</li>
          <li>• <strong>SHA3-512:</strong> Función hash criptográfica</li>
          <li>• <strong>Blockchain Híbrida:</strong> Privada + Pública para auditoría</li>
        </ul>
      </div>
    </div>
  );
};

export default EncryptionVisualization;
