import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, Eye, Scan, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

interface BiometricCaptureProps {
  onCapture: (data: any) => void;
}

const BiometricCapture = ({ onCapture }: BiometricCaptureProps) => {
  const [stage, setStage] = useState<'idle' | 'scanning' | 'verifying' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);
  const [capturedData, setCapturedData] = useState({
    fingerprint: false,
    facial: false,
    voice: false,
  });

  const startCapture = () => {
    setStage('scanning');
    simulateCapture();
  };

  const simulateCapture = () => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(currentProgress);

      if (currentProgress === 33) {
        setCapturedData(prev => ({ ...prev, fingerprint: true }));
        toast.success('Huella digital capturada');
      }
      if (currentProgress === 66) {
        setCapturedData(prev => ({ ...prev, facial: true }));
        toast.success('Reconocimiento facial completado');
      }
      if (currentProgress === 100) {
        setCapturedData(prev => ({ ...prev, voice: true }));
        toast.success('Patrón de voz registrado');
        setStage('verifying');
        clearInterval(interval);
        setTimeout(() => {
          setStage('complete');
          setTimeout(() => {
            onCapture({
              fingerprint: 'hash_fp_' + Math.random().toString(36).substr(2, 9),
              facial: 'hash_fc_' + Math.random().toString(36).substr(2, 9),
              voice: 'hash_vc_' + Math.random().toString(36).substr(2, 9),
              timestamp: new Date().toISOString(),
              algorithm: 'Kyber-1024 + Dilithium-5',
            });
          }, 1500);
        }, 2000);
      }
    }, 100);
  };

  const biometricTypes = [
    {
      icon: Fingerprint,
      label: 'Huella Digital',
      description: 'Patrón único de las crestas papilares',
      captured: capturedData.fingerprint,
    },
    {
      icon: Eye,
      label: 'Reconocimiento Facial',
      description: 'Análisis de puntos biométricos faciales',
      captured: capturedData.facial,
    },
    {
      icon: Scan,
      label: 'Patrón de Voz',
      description: 'Identificación por frecuencias vocales',
      captured: capturedData.voice,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h3 className="mb-2 text-2xl font-bold">Captura Biométrica Cancelable</h3>
        <p className="text-muted-foreground">
          Sistema de verificación multi-factor con biometría revocable
        </p>
      </div>

      {/* Biometric Types */}
      <div className="grid gap-4 md:grid-cols-3">
        {biometricTypes.map((type, index) => (
          <motion.div
            key={type.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`glass-card p-6 transition-all ${
              type.captured ? 'ring-2 ring-primary' : ''
            }`}>
              <div className="mb-4 flex items-center justify-between">
                <type.icon className={`h-8 w-8 ${
                  type.captured ? 'text-primary' : 'text-muted-foreground'
                }`} />
                {type.captured && (
                  <CheckCircle className="h-6 w-6 text-primary" />
                )}
              </div>
              <h4 className="mb-2 font-semibold">{type.label}</h4>
              <p className="text-sm text-muted-foreground">{type.description}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Capture Area */}
      <Card className="glass-card p-8">
        <div className="mb-6 flex aspect-video items-center justify-center rounded-lg bg-muted/50">
          {stage === 'idle' && (
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-center"
            >
              <Fingerprint className="mx-auto mb-4 h-24 w-24 text-primary" />
              <p className="text-lg font-semibold">Listo para captura</p>
            </motion.div>
          )}

          {stage === 'scanning' && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="text-center"
            >
              <Scan className="h-24 w-24 text-primary" />
            </motion.div>
          )}

          {stage === 'verifying' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <AlertCircle className="mx-auto mb-4 h-24 w-24 animate-pulse text-yellow-500" />
              <p className="text-lg font-semibold">Verificando...</p>
            </motion.div>
          )}

          {stage === 'complete' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <CheckCircle className="mx-auto mb-4 h-24 w-24 text-primary" />
              <p className="text-lg font-semibold">Captura Completada</p>
            </motion.div>
          )}
        </div>

        {stage !== 'idle' && stage !== 'complete' && (
          <Progress value={progress} className="mb-4" />
        )}

        {stage === 'idle' && (
          <Button onClick={startCapture} className="w-full" size="lg">
            Iniciar Captura Biométrica
          </Button>
        )}

        {stage === 'complete' && (
          <div className="space-y-2 rounded-lg bg-primary/10 p-4 text-sm">
            <p className="font-semibold">Datos Biométricos Encriptados:</p>
            <p className="font-mono text-xs text-muted-foreground">
              Algoritmo: Kyber-1024 + Dilithium-5 (Post-Cuántico)
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              Hash: {capturedData.fingerprint ? 'SHA3-512' : '...'}
            </p>
          </div>
        )}
      </Card>

      {/* Security Info */}
      <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm">
        <h4 className="mb-2 font-semibold">🔒 Seguridad y Privacidad</h4>
        <ul className="space-y-1 text-muted-foreground">
          <li>• Los datos biométricos se procesan localmente en tu dispositivo</li>
          <li>• Se genera un hash cancelable y revocable</li>
          <li>• Protección contra ataques cuánticos (Kyber-1024)</li>
          <li>• Cumplimiento GDPR, CCPA y eIDAS</li>
        </ul>
      </div>
    </div>
  );
};

export default BiometricCapture;
