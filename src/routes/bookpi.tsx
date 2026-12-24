import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, OrbitControls, Box } from '@react-three/drei';
import { 
  BookOpen, Shield, Search, Upload, FileCheck, Clock, Hash, 
  Eye, Download, ExternalLink, CheckCircle, AlertCircle, Lock,
  Fingerprint, Key, Globe, Users, ArrowRight, Sparkles
} from 'lucide-react';


import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const BookPIOrb = () => (
  <>
    <ambientLight intensity={0.3} />
    <pointLight position={[10, 10, 10]} intensity={1} color="#22c55e" />
    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#14b8a6" />
    <Stars radius={100} depth={50} count={2000} factor={3} fade speed={0.2} />
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#22c55e"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={0.8}
        />
      </Sphere>
    </Float>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
  </>
);

const BookPI = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const registrations = [
    {
      id: 'PI-2024-001847',
      title: 'DreamSpace Neon City',
      type: 'XR Experience',
      creator: 'Luna Digital',
      date: '2024-01-15',
      hash: '0x7a2F...9c3E',
      status: 'verified',
      views: 1234,
    },
    {
      id: 'PI-2024-001846',
      title: 'Neural Symphony #42',
      type: 'Audio Composition',
      creator: 'SoundWave',
      date: '2024-01-14',
      hash: '0x8b3G...4d5F',
      status: 'verified',
      views: 892,
    },
    {
      id: 'PI-2024-001845',
      title: 'Quantum Portrait Collection',
      type: 'Digital Art',
      creator: 'ArtistaMX',
      date: '2024-01-14',
      hash: '0x9c4H...5e6G',
      status: 'pending',
      views: 567,
    },
    {
      id: 'PI-2024-001844',
      title: 'Interactive Story: The Last Signal',
      type: 'Narrative',
      creator: 'StorytellXR',
      date: '2024-01-13',
      hash: '0x0d5I...6f7H',
      status: 'verified',
      views: 2341,
    },
  ];

  const features = [
    { icon: Shield, title: 'Cifrado Post-Quantum', desc: 'Kyber-1024 y Dilithium-5' },
    { icon: Hash, title: 'Hash Inmutable', desc: 'SHA3-512 con timestamp' },
    { icon: Globe, title: 'DOI Universal', desc: 'Identificador único global' },
    { icon: Lock, title: 'Prueba de Autoría', desc: 'Firma digital verificable' },
  ];

  const stats = [
    { value: '2.4M+', label: 'Obras Registradas' },
    { value: '150K+', label: 'Creadores Protegidos' },
    { value: '99.99%', label: 'Uptime Garantizado' },
    { value: '< 30s', label: 'Tiempo de Registro' },
  ];

  return (
    <div className="min-h-screen bg-background noise">
      
      
      <main className="pt-20">
        {/* Hero */}
        <section className="relative h-[45vh] overflow-hidden">
          <div className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <BookPIOrb />
            </Canvas>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-emerald-400">Registro de Propiedad Intelectual</span>
              </motion.div>
              <h1 className="text-6xl md:text-7xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500">BookPI</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl mx-auto">
                Protege tu creatividad con tecnología post-quantum inmutable
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-500">
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-4 gap-6 mb-16">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="glass-card p-6 text-center group cursor-pointer"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Registration Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-1"
              >
                <div className="glass-card p-6 sticky top-24">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                      <Upload className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Registrar Obra</h3>
                      <p className="text-sm text-muted-foreground">Protege tu creación</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Título de la obra</label>
                      <input 
                        type="text" 
                        placeholder="Mi obra creativa..."
                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Tipo de contenido</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all">
                        <option>Seleccionar tipo...</option>
                        <option>Arte Digital</option>
                        <option>Música / Audio</option>
                        <option>Experiencia XR</option>
                        <option>Narrativa / Texto</option>
                        <option>Video / Animación</option>
                        <option>Código / Software</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground mb-1 block">Archivo o Hash</label>
                      <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-emerald-500/50 transition-colors cursor-pointer">
                        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Arrastra tu archivo o haz clic para subir
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Max 100MB • Todos los formatos
                        </p>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold flex items-center justify-center gap-2"
                    >
                      <Shield className="w-5 h-5" />
                      Registrar y Proteger
                    </motion.button>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <div className="flex items-start gap-3">
                      <Fingerprint className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-emerald-400">Firma con tu ID-NVIDA</p>
                        <p className="text-muted-foreground">Tu identidad digital firma y protege automáticamente el registro</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Registry */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-2"
              >
                <div className="glass-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Registro Público</h3>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input 
                        type="text"
                        placeholder="Buscar por ID, título o creador..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 rounded-xl bg-muted/50 border border-border focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-sm w-64"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    {registrations.map((reg, index) => (
                      <motion.div
                        key={reg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors group cursor-pointer"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-mono text-muted-foreground">{reg.id}</span>
                              {reg.status === 'verified' ? (
                                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs">
                                  <CheckCircle className="w-3 h-3" /> Verificado
                                </span>
                              ) : (
                                <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-xs">
                                  <Clock className="w-3 h-3" /> Pendiente
                                </span>
                              )}
                            </div>
                            <h4 className="font-semibold group-hover:text-emerald-400 transition-colors">
                              {reg.title}
                            </h4>
                            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                              <span>{reg.type}</span>
                              <span>•</span>
                              <span>Por {reg.creator}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {reg.date}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Eye className="w-3 h-3" /> {reg.views}
                            </span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              className="p-2 rounded-lg glass opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between">
                          <div className="flex items-center gap-2 text-xs">
                            <Hash className="w-3 h-3 text-muted-foreground" />
                            <span className="font-mono text-muted-foreground">{reg.hash}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              className="text-xs text-emerald-400 hover:underline flex items-center gap-1"
                            >
                              <Key className="w-3 h-3" /> Verificar firma
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              className="text-xs text-primary hover:underline flex items-center gap-1"
                            >
                              <Download className="w-3 h-3" /> Certificado
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 text-center">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      className="text-emerald-400 hover:underline flex items-center gap-1 mx-auto"
                    >
                      Ver todos los registros <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  );
};



export const Route = createFileRoute('/bookpi')({ ssr: false, component: BookPI, head: () => ({ meta: [{title: 'BookPI · TAMV'}, {name: 'description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:title', content: 'BookPI · TAMV'}, {property: 'og:description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:type', content: 'website'}, {name: 'twitter:card', content: 'summary_large_image'}] }) });
