import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, OrbitControls } from '@react-three/drei';
import { 
  ShoppingBag, Search, Filter, Heart, Eye, Wallet, Star,
  Grid3X3, LayoutGrid, TrendingUp, Clock, Sparkles, ChevronDown,
  Image as ImageIcon, Video, Music, Gamepad2, Code, FileText
} from 'lucide-react';



const MarketOrb = () => (
  <>
    <ambientLight intensity={0.3} />
    <pointLight position={[10, 10, 10]} intensity={1} color="#f59e0b" />
    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ef4444" />
    <Stars radius={100} depth={50} count={2000} factor={3} fade speed={0.2} />
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#f59e0b"
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0.1}
          metalness={0.9}
        />
      </Sphere>
    </Float>
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.3} />
  </>
);

const Marketplace = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'large'>('grid');
  const [sortBy, setSortBy] = useState('trending');

  const categories = [
    { id: 'all', label: 'Todos', icon: Grid3X3 },
    { id: 'art', label: 'Arte', icon: ImageIcon },
    { id: 'video', label: 'Video', icon: Video },
    { id: 'audio', label: 'Audio', icon: Music },
    { id: 'xr', label: 'XR/3D', icon: Gamepad2 },
    { id: 'code', label: 'Código', icon: Code },
  ];

  const items = [
    {
      id: 1,
      title: 'Neon Dreams Collection',
      creator: 'Luna Digital',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Luna',
      price: 450,
      currency: 'TAU',
      category: 'art',
      gradient: 'from-violet-600 to-purple-600',
      likes: 234,
      views: 1892,
      edition: '1 of 10',
      verified: true,
    },
    {
      id: 2,
      title: 'Quantum Beat Pack',
      creator: 'SoundWave',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sound',
      price: 120,
      currency: 'TAU',
      category: 'audio',
      gradient: 'from-cyan-500 to-blue-600',
      likes: 156,
      views: 923,
      edition: 'Unlimited',
      verified: true,
    },
    {
      id: 3,
      title: 'Cyber City DreamSpace',
      creator: 'XRMaster',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=XR',
      price: 1200,
      currency: 'TAU',
      category: 'xr',
      gradient: 'from-emerald-500 to-green-600',
      likes: 521,
      views: 3421,
      edition: '1 of 1',
      verified: true,
    },
    {
      id: 4,
      title: 'Abstract Flow #42',
      creator: 'ArtistaMX',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Art',
      price: 89,
      currency: 'TAU',
      category: 'art',
      gradient: 'from-pink-500 to-rose-600',
      likes: 89,
      views: 567,
      edition: '5 of 50',
      verified: false,
    },
    {
      id: 5,
      title: 'Cinematic Loop Pack',
      creator: 'VideoCreator',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Video',
      price: 250,
      currency: 'TAU',
      category: 'video',
      gradient: 'from-amber-500 to-orange-600',
      likes: 312,
      views: 1567,
      edition: 'Unlimited',
      verified: true,
    },
    {
      id: 6,
      title: 'AI Component Library',
      creator: 'DevMaster',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dev',
      price: 500,
      currency: 'TAU',
      category: 'code',
      gradient: 'from-indigo-500 to-violet-600',
      likes: 421,
      views: 2341,
      edition: 'License',
      verified: true,
    },
    {
      id: 7,
      title: 'Ethereal Portraits',
      creator: 'DigitalDream',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dream',
      price: 180,
      currency: 'TAU',
      category: 'art',
      gradient: 'from-rose-500 to-pink-600',
      likes: 198,
      views: 1123,
      edition: '3 of 20',
      verified: true,
    },
    {
      id: 8,
      title: 'Ambient Spaces Vol.2',
      creator: 'AudioCraft',
      creatorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Audio',
      price: 75,
      currency: 'TAU',
      category: 'audio',
      gradient: 'from-teal-500 to-cyan-600',
      likes: 145,
      views: 789,
      edition: 'Unlimited',
      verified: false,
    },
  ];

  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  const formatNumber = (num: number) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-background noise">
      
      
      <main className="pt-20">
        {/* Hero */}
        <section className="relative h-[35vh] overflow-hidden">
          <div className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <MarketOrb />
            </Canvas>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-amber-500/30">
                <ShoppingBag className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-medium text-amber-400">Marketplace Digital</span>
              </motion.div>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-orange-500 to-red-500">Marketplace</span>
              </h1>
              <p className="text-lg text-muted-foreground">Descubre, colecciona y vende creaciones únicas</p>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-20 z-30 py-4 bg-background/80 backdrop-blur-xl border-b border-border/50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <motion.button
                    key={cat.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      activeCategory === cat.id
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                        : 'glass hover:bg-white/10'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    {cat.label}
                  </motion.button>
                ))}
              </div>

              {/* Search & Filters */}
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input 
                    type="text"
                    placeholder="Buscar..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-muted/50 border border-border focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all text-sm"
                  />
                </div>
                
                <button className="p-2 rounded-xl glass flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4" />
                  <span className="hidden sm:inline">Trending</span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                <div className="flex rounded-xl glass overflow-hidden">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : ''}`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode('large')}
                    className={`p-2 ${viewMode === 'large' ? 'bg-primary text-white' : ''}`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Items Grid */}
        <section className="py-12 px-4">
          <div className="container mx-auto max-w-7xl">
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
                : 'grid-cols-1 md:grid-cols-2'
            }`}>
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="glass-card overflow-hidden group cursor-pointer"
                >
                  {/* Image */}
                  <div className={`relative ${viewMode === 'large' ? 'h-72' : 'h-52'} bg-gradient-to-br ${item.gradient}`}>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    
                    {/* Quick Actions */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white"
                      >
                        <Heart className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white"
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                    </div>

                    {/* Edition Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm text-white text-xs">
                        {item.edition}
                      </span>
                    </div>

                    {/* Buy Button on Hover */}
                    <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-2.5 rounded-xl bg-white/90 text-black font-semibold text-sm flex items-center justify-center gap-2"
                      >
                        <Wallet className="w-4 h-4" />
                        Comprar ahora
                      </motion.button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <img 
                        src={item.creatorAvatar} 
                        alt={item.creator}
                        className="w-6 h-6 rounded-full"
                      />
                      <span className="text-sm text-muted-foreground">{item.creator}</span>
                      {item.verified && (
                        <Sparkles className="w-3 h-3 text-amber-400" />
                      )}
                    </div>
                    
                    <h3 className="font-bold group-hover:text-amber-400 transition-colors mb-3">
                      {item.title}
                    </h3>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Precio</p>
                        <p className="font-bold text-amber-400">{item.price} {item.currency}</p>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Heart className="w-3 h-3" /> {formatNumber(item.likes)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" /> {formatNumber(item.views)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-12 text-center">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 rounded-xl glass hover:bg-white/10 font-semibold"
              >
                Cargar más
              </motion.button>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  );
};



export const Route = createFileRoute('/marketplace')({ ssr: false, component: Marketplace, head: () => ({ meta: [{title: 'Marketplace · TAMV'}, {name: 'description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:title', content: 'Marketplace · TAMV'}, {property: 'og:description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:type', content: 'website'}, {name: 'twitter:card', content: 'summary_large_image'}] }) });
