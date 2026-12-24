import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Headphones, Users, Radio, Music, Mic2 } from 'lucide-react';


import XRScene from '@/components/dreamspaces/XRScene';
import AudioControls from '@/components/dreamspaces/AudioControls';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const DreamSpaces = () => {
  const [activeSpace, setActiveSpace] = useState<string | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const spaces = [
    {
      id: 'concert',
      title: 'Concierto Sensorial',
      description: 'Experiencia musical inmersiva con audio binaural',
      icon: Music,
      gradient: 'from-purple-500 to-pink-500',
      participants: 247,
    },
    {
      id: 'meditation',
      title: 'Sala de Meditación',
      description: 'Espacio de relajación con frecuencias curativas',
      icon: Sparkles,
      gradient: 'from-blue-500 to-cyan-500',
      participants: 89,
    },
    {
      id: 'social',
      title: 'Plaza Social',
      description: 'Encuentro virtual con avatares emocionales',
      icon: Users,
      gradient: 'from-green-500 to-emerald-500',
      participants: 432,
    },
    {
      id: 'podcast',
      title: 'Studio Podcast',
      description: 'Grabación y streaming en vivo',
      icon: Mic2,
      gradient: 'from-orange-500 to-red-500',
      participants: 156,
    },
  ];

  const features = [
    'Audio Binaural 8D',
    'Avatares Emocionales',
    'Streaming en Tiempo Real',
    'Efectos Visuales Reactivos',
    'Multi-presencia XR',
    'Monetización Integrada',
  ];

  return (
    <div className="min-h-screen bg-background">
      
      
      <main className="container mx-auto px-4 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 text-5xl font-bold md:text-7xl">
            <span className="text-gradient">DreamSpaces XR</span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Espacios Inmersivos 3D con Audio Binaural y Avatares Emocionales
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {features.map((feature) => (
              <Badge key={feature} variant="secondary" className="text-sm">
                {feature}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Main XR Scene */}
        <Card className="glass-card mb-8 overflow-hidden">
          <XRScene activeSpace={activeSpace} />
        </Card>

        {/* Audio Controls */}
        {activeSpace && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <AudioControls
              enabled={audioEnabled}
              onToggle={setAudioEnabled}
              spaceId={activeSpace}
            />
          </motion.div>
        )}

        {/* Spaces Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {spaces.map((space, index) => (
            <motion.div
              key={space.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`glass-card cursor-pointer p-6 transition-all hover-glow ${
                  activeSpace === space.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setActiveSpace(space.id)}
              >
                <div className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${space.gradient}`}>
                  <space.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{space.title}</h3>
                <p className="mb-4 text-sm text-muted-foreground">{space.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{space.participants} online</span>
                  </div>
                  <Button
                    size="sm"
                    variant={activeSpace === space.id ? 'default' : 'outline'}
                  >
                    {activeSpace === space.id ? 'Activo' : 'Entrar'}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Technical Specs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16"
        >
          <Card className="glass-card p-8">
            <h2 className="mb-6 text-3xl font-bold">Especificaciones Técnicas</h2>
            <Tabs defaultValue="audio">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="audio">Audio</TabsTrigger>
                <TabsTrigger value="visual">Visual</TabsTrigger>
                <TabsTrigger value="interaction">Interacción</TabsTrigger>
              </TabsList>

              <TabsContent value="audio" className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Headphones className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">Audio Binaural 8D</h4>
                    <p className="text-sm text-muted-foreground">
                      Sistema de audio espacial con HRTF, reverb contextual y efectos sensoriales
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Radio className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">Streaming WebRTC</h4>
                    <p className="text-sm text-muted-foreground">
                      Transmisión en tiempo real de audio multicanal con latencia ultra-baja
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="visual" className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">Renderizado WebGL</h4>
                    <p className="text-sm text-muted-foreground">
                      Three.js + Babylon.js para efectos visuales reactivos y partículas
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="interaction" className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Users className="mt-1 h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">Avatares Emocionales</h4>
                    <p className="text-sm text-muted-foreground">
                      IA que analiza emociones y gestos en tiempo real usando TensorFlow.js
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </motion.div>
      </main>

      
    </div>
  );
};



export const Route = createFileRoute('/dreamspaces')({ ssr: false, component: DreamSpaces, head: () => ({ meta: [{title: 'DreamSpaces · TAMV'}, {name: 'description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:title', content: 'DreamSpaces · TAMV'}, {property: 'og:description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:type', content: 'website'}, {name: 'twitter:card', content: 'summary_large_image'}] }) });
