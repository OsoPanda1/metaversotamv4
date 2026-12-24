import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, FileText, AlertCircle, CheckCircle, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

interface ConsentPanelProps {
  onConsent: () => void;
}

const ConsentPanel = ({ onConsent }: ConsentPanelProps) => {
  const [consents, setConsents] = useState({
    dataProcessing: false,
    biometric: false,
    piRights: false,
    termsConditions: false,
  });

  const allConsented = Object.values(consents).every(Boolean);

  const handleConsent = (key: keyof typeof consents) => {
    setConsents(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = () => {
    if (!allConsented) {
      toast.error('Debes aceptar todos los consentimientos para continuar');
      return;
    }
    
    toast.success('Consentimientos registrados correctamente');
    // Simulate BookPI registration
    const consentHash = 'sha3_' + Math.random().toString(36).substr(2, 16);
    console.log('Consent Hash:', consentHash);
    
    setTimeout(() => onConsent(), 500);
  };

  const consentItems = [
    {
      key: 'dataProcessing' as const,
      icon: Shield,
      title: 'Procesamiento de Datos Personales',
      description: 'Autorizo el procesamiento de mis datos personales conforme a GDPR, CCPA y normativas aplicables.',
      details: [
        'Tus datos se encriptan con algoritmos post-cuánticos',
        'Solo se almacenan hashes, no datos originales',
        'Puedes solicitar la eliminación en cualquier momento',
        'Cumplimiento con ISO/IEC 27001 y 27701',
      ],
    },
    {
      key: 'biometric' as const,
      icon: FileText,
      title: 'Captura de Datos Biométricos',
      description: 'Consiento la captura y procesamiento de datos biométricos cancelables.',
      details: [
        'Biometría cancelable y revocable',
        'Procesamiento local en tu dispositivo',
        'Protección contra ataques cuánticos',
        'Cumplimiento con normativas de biometría',
      ],
    },
    {
      key: 'piRights' as const,
      icon: AlertCircle,
      title: 'Derechos de Propiedad Intelectual',
      description: 'Reconozco mis derechos PI y acepto el registro en BookPI con trazabilidad inmutable.',
      details: [
        'Registro con DOI y hash SHA3-512',
        'Trazabilidad completa mediante BookPI',
        'Cumplimiento con Convenio de Berna y WIPO',
        'Derecho al retracto y recuperación PI',
      ],
    },
    {
      key: 'termsConditions' as const,
      icon: CheckCircle,
      title: 'Términos y Condiciones',
      description: 'He leído y acepto los términos y condiciones del servicio TAMV DM-X4.',
      details: [
        'Uso responsable de la plataforma',
        'Respeto a la comunidad y normativas',
        'Derecho a revocar el consentimiento',
        'Acceso a panel de gestión de privacidad',
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="mb-2 text-2xl font-bold">Consentimientos y Privacidad</h3>
        <p className="text-muted-foreground">
          Lee y acepta los siguientes consentimientos para continuar
        </p>
      </div>

      <ScrollArea className="h-[500px] pr-4">
        <div className="space-y-4">
          {consentItems.map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`glass-card p-6 transition-all ${
                consents[item.key] ? 'ring-2 ring-primary' : ''
              }`}>
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <item.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-2 text-lg font-semibold">{item.title}</h4>
                    <p className="mb-4 text-sm text-muted-foreground">{item.description}</p>
                    
                    <div className="mb-4 space-y-2 rounded-lg bg-muted/50 p-4">
                      {item.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span className="text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <Checkbox
                        id={item.key}
                        checked={consents[item.key]}
                        onCheckedChange={() => handleConsent(item.key)}
                      />
                      <label
                        htmlFor={item.key}
                        className="cursor-pointer text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        He leído y acepto este consentimiento
                      </label>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </ScrollArea>

      <Separator />

      <div className="space-y-4">
        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm">
          <h4 className="mb-2 flex items-center gap-2 font-semibold">
            <Shield className="h-4 w-4" />
            Registro en BookPI
          </h4>
          <p className="text-muted-foreground">
            Todos los consentimientos se registran de forma inmutable en BookPI con hash SHA3-512,
            DOI único y timestamp verificable. Puedes exportar tu evidencia legal en cualquier momento.
          </p>
        </div>

        <div className="flex gap-4">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => toast.info('Descargando documentos legales...')}
          >
            <Download className="mr-2 h-4 w-4" />
            Descargar Documentos
          </Button>
          <Button
            className="flex-1"
            onClick={handleSubmit}
            disabled={!allConsented}
          >
            {allConsented ? 'Confirmar y Continuar' : 'Acepta todos para continuar'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConsentPanel;
