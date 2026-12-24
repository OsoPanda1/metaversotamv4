import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars, OrbitControls, Box } from '@react-three/drei';
import { 
  GraduationCap, Play, Clock, Users, Star, Trophy, BookOpen, 
  Video, Brain, Palette, Code, Music, Gamepad2, Camera, ChevronRight,
  Award, Target, Zap
} from 'lucide-react';


import { Progress } from '@/components/ui/progress';

const EducationOrb = () => (
  <>
    <ambientLight intensity={0.3} />
    <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
    <Stars radius={100} depth={50} count={2000} factor={3} fade speed={0.2} />
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#6366f1"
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

const Universidad = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Todos', icon: BookOpen },
    { id: 'xr', label: 'XR/3D', icon: Gamepad2 },
    { id: 'ai', label: 'IA Creativa', icon: Brain },
    { id: 'art', label: 'Arte Digital', icon: Palette },
    { id: 'dev', label: 'Desarrollo', icon: Code },
    { id: 'music', label: 'Audio', icon: Music },
  ];

  const courses = [
    {
      id: 1,
      title: 'Creación de Mundos XR',
      instructor: 'Prof. Digital',
      category: 'xr',
      duration: '8 horas',
      students: 2847,
      rating: 4.9,
      progress: 45,
      image: 'from-violet-600 to-purple-600',
      level: 'Intermedio',
      tags: ['Three.js', 'WebXR', 'Blender'],
    },
    {
      id: 2,
      title: 'IA Generativa para Artistas',
      instructor: 'Isabella AI',
      category: 'ai',
      duration: '6 horas',
      students: 4521,
      rating: 4.8,
      progress: 0,
      image: 'from-pink-600 to-rose-600',
      level: 'Básico',
      tags: ['Stable Diffusion', 'Prompts', 'ComfyUI'],
    },
    {
      id: 3,
      title: 'Arte NFT Profesional',
      instructor: 'CryptoArtist',
      category: 'art',
      duration: '10 horas',
      students: 1923,
      rating: 4.7,
      progress: 78,
      image: 'from-cyan-500 to-blue-600',
      level: 'Avanzado',
      tags: ['NFTs', 'Marketplaces', 'Royalties'],
    },
    {
      id: 4,
      title: 'Desarrollo Web3 con React',
      instructor: 'DevMaster',
      category: 'dev',
      duration: '12 horas',
      students: 3156,
      rating: 4.9,
      progress: 23,
      image: 'from-emerald-500 to-green-600',
      level: 'Intermedio',
      tags: ['React', 'Ethereum', 'Smart Contracts'],
    },
    {
      id: 5,
      title: 'Producción Musical XR',
      instructor: 'SoundWave',
      category: 'music',
      duration: '8 horas',
      students: 1245,
      rating: 4.6,
      progress: 0,
      image: 'from-amber-500 to-orange-600',
      level: 'Básico',
      tags: ['DAW', 'Spatial Audio', 'KAOS'],
    },
    {
      id: 6,
      title: 'Avatares 3D Personalizados',
      instructor: 'CharacterPro',
      category: 'xr',
      duration: '5 horas',
      students: 2089,
      rating: 4.8,
      progress: 100,
      image: 'from-rose-500 to-pink-600',
      level: 'Básico',
      tags: ['Ready Player Me', 'VRM', 'Animation'],
    },
  ];

  const achievements = [
    { icon: Trophy, value: '15', label: 'Cursos Completados' },
    { icon: Award, value: '8', label: 'Certificados' },
    { icon: Target, value: '47', label: 'Horas de Estudio' },
    { icon: Zap, value: '1,250', label: 'XP Acumulado' },
  ];

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(c => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-background noise">
      
      
      <main className="pt-20">
        {/* Hero */}
        <section className="relative h-[40vh] overflow-hidden">
          <div className="absolute inset-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
              <EducationOrb />
            </Canvas>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/30">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-medium text-indigo-400">Aprende sin límites</span>
              </motion.div>
              <h1 className="text-6xl md:text-7xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-violet-500 to-purple-500">Universidad</span>
              </h1>
              <p className="text-xl text-muted-foreground">El campus virtual del futuro creativo</p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 border-y border-border/50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {achievements.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-7xl">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6"
            >
              <div>
                <h2 className="text-3xl font-bold mb-2">Cursos Destacados</h2>
                <p className="text-muted-foreground">Aprende de los mejores creadores del ecosistema</p>
              </div>
              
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
                        ? 'bg-gradient-to-r from-indigo-500 to-violet-500 text-white'
                        : 'glass hover:bg-white/10'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    {cat.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Courses Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="glass-card overflow-hidden group cursor-pointer"
                >
                  {/* Course Image */}
                  <div className={`h-40 bg-gradient-to-br ${course.image} relative`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                      >
                        <Play className="w-8 h-8 text-white fill-white" />
                      </motion.div>
                    </div>
                    {course.progress > 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                        <div 
                          className="h-full bg-white"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Course Content */}
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {course.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-md bg-muted text-xs text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {course.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      Por {course.instructor}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" /> {course.students.toLocaleString()}
                        </span>
                      </div>
                      <span className="flex items-center gap-1 text-amber-400">
                        <Star className="w-4 h-4 fill-current" /> {course.rating}
                      </span>
                    </div>

                    {course.progress > 0 && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Progreso</span>
                          <span className="text-primary font-medium">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-1.5" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-16 text-center"
            >
              <div className="glass-card p-12 max-w-3xl mx-auto relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-purple-500/10" />
                <div className="relative z-10">
                  <GraduationCap className="w-16 h-16 mx-auto mb-6 text-indigo-400" />
                  <h3 className="text-3xl font-bold mb-4">¿Listo para aprender?</h3>
                  <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                    Únete a miles de creadores que ya están transformando su carrera con nuestros cursos exclusivos.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold inline-flex items-center gap-2"
                  >
                    Explorar todos los cursos
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      
    </div>
  );
};



export const Route = createFileRoute('/universidad')({ ssr: false, component: Universidad, head: () => ({ meta: [{title: 'Universidad · TAMV'}, {name: 'description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:title', content: 'Universidad · TAMV'}, {property: 'og:description', content: 'Pantalla original de TAMV. Las operaciones externas se presentan como demostraciones.'}, {property: 'og:type', content: 'website'}, {name: 'twitter:card', content: 'summary_large_image'}] }) });
