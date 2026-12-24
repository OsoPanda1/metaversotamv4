import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, OrbitControls } from '@react-three/drei';
import { 
  Wallet, ArrowUpRight, ArrowDownLeft, Send, QrCode, History, 
  TrendingUp, Shield, Zap, Gift, CreditCard, Clock, CheckCircle,
  Plus, RefreshCw, Eye, EyeOff
} from 'lucide-react';


import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const WalletOrb = () => (
  <>
    <ambientLight intensity={0.3} />
    <pointLight position={[10, 10, 10]} intensity={1} color="#f97316" />
    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#eab308" />
    <Stars radius={100} depth={50} count={2000} factor={3} fade speed={0.2} />
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#f97316"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.1}
          metalness={1}
        />
      </Sphere>
    </Float>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
  </>
);

const BancoTAMV = () => {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [balance] = useState(15750.42);

  const transactions = [
    { id: 1, type: 'received', amount: 500, from: 'CreadorXR_01', date: 'Hace 2 horas', status: 'completed' },
    { id: 2, type: 'sent', amount: 150, to: 'ArtistaMX', date: 'Hace 5 horas', status: 'completed' },
    { id: 3, type: 'reward', amount: 250, from: 'Sistema TAMV', date: 'Ayer', status: 'completed' },
    { id: 4, type: 'received', amount: 1200, from: 'StreamingRewards', date: 'Hace 2 días', status: 'completed' },
    { id: 5, type: 'sent', amount: 75, to: 'NFT_Gallery', date: 'Hace 3 días', status: 'pending' },
  ];

  const quickActions = [
    { icon: Send, label: 'Enviar', color: 'from-blue-500 to-cyan-500' },
    { icon: ArrowDownLeft, label: 'Recibir', color: 'from-green-500 to-emerald-500' },
    { icon: QrCode, label: 'QR', color: 'from-purple-500 to-pink-500' },
    { icon: History, label: 'Historial', color: 'from-orange-500 to-amber-500' },
  ];

  const features = [
    { icon: Shield, title: 'Post-Quantum', desc: 'Seguridad Kyber-1024' },
    { icon: Zap, title: 'Instantáneo', desc: 'Transferencias en segundos' },
    { icon: Gift, title: 'Rewards', desc: 'Gana TAU por crear' },
    { icon: TrendingUp, title: 'Staking', desc: 'Multiplica tu TAU' },
  ];

  return (
    <div className="min-h-screen bg-background noise">
      
      
      <main className="pt-20">
        {/* Hero */}
        <section className="relative h-[40vh] overflow-hidden">
          <div className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <WalletOrb />
            </Canvas>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-amber-500/30">
                <Wallet className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-medium text-amber-400">Economía Circular</span>
              </motion.div>
              <h1 className="text-6xl md:text-7xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-500 to-red-500">Banco TAMV</span>
              </h1>
              <p className="text-xl text-muted-foreground">Tu wallet segura para la economía creativa</p>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Wallet Card */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card p-8 relative overflow-hidden"
                >
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-transparent" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <p className="text-muted-foreground mb-1">Balance Total</p>
                        <div className="flex items-center gap-4">
                          <h2 className="text-5xl font-bold">
                            {balanceVisible ? (
                              <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-orange-500">
                                {balance.toLocaleString()} TAU
                              </span>
                            ) : (
                              <span className="text-foreground">••••••</span>
                            )}
                          </h2>
                          <button 
                            onClick={() => setBalanceVisible(!balanceVisible)}
                            className="p-2 rounded-lg glass hover:bg-white/10 transition-colors"
                          >
                            {balanceVisible ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">≈ $2,362.56 USD</p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1, rotate: 180 }}
                        transition={{ duration: 0.3 }}
                        className="p-3 rounded-xl glass"
                      >
                        <RefreshCw className="w-6 h-6 text-amber-400" />
                      </motion.button>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-4 gap-4 mb-8">
                      {quickActions.map((action, index) => (
                        <motion.button
                          key={action.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.05, y: -5 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex flex-col items-center gap-3 p-4 rounded-2xl glass hover:bg-white/10 transition-all group"
                        >
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <action.icon className="w-6 h-6 text-white" />
                          </div>
                          <span className="text-sm font-medium">{action.label}</span>
                        </motion.button>
                      ))}
                    </div>

                    {/* Wallet ID */}
                    <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Wallet ID</p>
                        <p className="font-mono text-sm">TAMV-0x7a2F...9c3E</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                          Verificada
                        </span>
                        <CreditCard className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Transactions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card p-6 mt-6"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Transacciones Recientes</h3>
                    <button className="text-sm text-primary hover:underline">Ver todas</button>
                  </div>

                  <div className="space-y-4">
                    {transactions.map((tx, index) => (
                      <motion.div
                        key={tx.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            tx.type === 'received' ? 'bg-green-500/20 text-green-400' :
                            tx.type === 'sent' ? 'bg-red-500/20 text-red-400' :
                            'bg-amber-500/20 text-amber-400'
                          }`}>
                            {tx.type === 'received' ? <ArrowDownLeft className="w-5 h-5" /> :
                             tx.type === 'sent' ? <ArrowUpRight className="w-5 h-5" /> :
                             <Gift className="w-5 h-5" />}
                          </div>
                          <div>
                            <p className="font-semibold">
                              {tx.type === 'received' ? `De ${tx.from}` :
                               tx.type === 'sent' ? `A ${tx.to}` :
                               `Reward de ${tx.from}`}
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-2">
                              <Clock className="w-3 h-3" /> {tx.date}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-bold ${
                            tx.type === 'sent' ? 'text-red-400' : 'text-green-400'
                          }`}>
                            {tx.type === 'sent' ? '-' : '+'}{tx.amount} TAU
                          </p>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            {tx.status === 'completed' ? (
                              <><CheckCircle className="w-3 h-3 text-green-400" /> Completado</>
                            ) : (
                              <><Clock className="w-3 h-3 text-amber-400" /> Pendiente</>
                            )}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Features */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass-card p-6"
                >
                  <h3 className="text-lg font-bold mb-4">Características</h3>
                  <div className="space-y-3">
                    {features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <feature.icon className="w-5 h-5 text-amber-400" />
                        <div>
                          <p className="font-medium text-sm">{feature.title}</p>
                          <p className="text-xs text-muted-foreground">{feature.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Earn TAU */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card p-6 border border-amber-500/30"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Plus className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold">Gana más TAU</h3>
                      <p className="text-xs text-muted-foreground">Completa tareas y crea contenido</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>Crear contenido XR</span>
                      <span className="text-amber-400">+50 TAU</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Invitar creadores</span>
                      <span className="text-amber-400">+100 TAU</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Streaming diario</span>
                      <span className="text-amber-400">+25 TAU</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold"
                  >
                    Ver todas las tareas
                  </motion.button>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass-card p-6"
                >
                  <h3 className="text-lg font-bold mb-4">Este Mes</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <p className="text-2xl font-bold text-green-400">+2,450</p>
                      <p className="text-xs text-muted-foreground">TAU Ganados</p>
                    </div>
                    <div className="text-center p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                      <p className="text-2xl font-bold text-red-400">-892</p>
                      <p className="text-xs text-muted-foreground">TAU Gastados</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  );
};



export const Route = createFileRoute('/banco')({ ssr: false, component: BancoTAMV, head: () => ({ meta: [{title: 'BancoTAMV · TAMV'}, {name: 'description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:title', content: 'BancoTAMV · TAMV'}, {property: 'og:description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:type', content: 'website'}, {name: 'twitter:card', content: 'summary_large_image'}] }) });
