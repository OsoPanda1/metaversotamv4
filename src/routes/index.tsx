import { createFileRoute, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { ArrowUpRight, ArrowRight, Sparkles, Globe2, AudioLines, Palette, ShieldCheck, Orbit, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fusionModules, fusionCategories } from '@/lib/fusion/registry';
import universe from '@/assets/fusion/universe.jpg.asset.json';
import territory from '@/assets/fusion/territory/chapter-minas.jpg.asset.json';
import ink from '@/assets/fusion/ink/galeria1.jpg.asset.json';
import paper from '@/assets/fusion/paper/collection-celestial.jpg.asset.json';

export const Route = createFileRoute('/')({
  validateSearch:z.object({q:z.string().optional(),category:z.string().optional()}),
  head:()=>({meta:[{title:'TAMV Online · Tu próximo universo empieza aquí'},{name:'description',content:'Crea, conecta y preserva tu identidad en Dreamspace Nexus: estudio creativo, Isabella AI y Nodo Cero.'},{property:'og:title',content:'TAMV Online · Dreamspace Nexus'},{property:'og:description',content:'Un ecosistema para crear con identidad y soberanía.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
  component:Explore,
});
function Explore(){
  const {q,category}=Route.useSearch();
  const filter=category??'Todo';
  const shown=fusionModules.filter(m=>(filter==='Todo'||m.category===filter)&&(!q||`${m.name} ${m.detail} ${m.category}`.toLowerCase().includes(q.toLowerCase())));
  return <div className="explore-page">
    <div className="page-heading"><div><p className="fusion-eyebrow">EL FUTURO SE CREA, NO SE ESPERA</p><h1>Tu próximo universo empieza aquí<span>.</span></h1><p>Explora. Conecta. Crea algo que solo tú puedes imaginar.</p></div><span className="edition-mark">EST. 2026<br/>NEXUS / 001</span></div>
    <section className="nexus-hero" aria-label="El universo TAMV"><img src={universe.url} alt="Universo digital de TAMV" fetchPriority="high"/><div className="hero-shade"/><div className="hero-copy"><span className="hero-label"><Orbit size={14}/> CONECTADOS POR LA CREATIVIDAD</span><h2>No solo imagines<br/>otro mundo.<br/><em>Créalo.</em></h2><p>Tu identidad, tus ideas y tu comunidad.<br/>Un espacio donde todo comienza contigo.</p><div className="flex flex-wrap gap-3"><Button asChild className="rounded-full"><Link to="/studio/creators">Empezar a crear <ArrowUpRight size={17}/></Link></Button><Link to="/dreamspaces" className="hero-secondary">Explorar DreamSpaces <ArrowRight size={15}/></Link></div></div><div className="hero-coordinate">TAMV / CREATIVE ECOSYSTEM<br/>20.1406° N — 98.6719° W</div><span className="hero-orbit"><Orbit size={44} strokeWidth={.7}/></span></section>
    <div className="value-strip"><span><Layers size={17}/><strong>11</strong> universos conectados</span><span><Sparkles size={17}/>Inteligencia para tus ideas</span><span><ShieldCheck size={17}/>Tus creaciones, tu identidad</span></div>
    <section className="discovery-section"><div className="section-heading"><div><span className="fusion-eyebrow">ENCUENTRA TU INSPIRACIÓN</span><h2>Un ecosistema. Tu manera de crear.</h2></div><Link to="/studio" className="text-link">Ver mi estudio <ArrowUpRight size={14}/></Link></div><div className="category-tabs">{fusionCategories.map(c=><Link key={c} to="/" search={{...(q?{q}:{}),...(c!=='Todo'?{category:c}:{})}} className={filter===c?'selected':''}>{c}</Link>)}</div><div className="module-grid">{shown.map((m,i)=><Link to="/studio/$module" params={{module:m.id}} key={m.id} className="universe-card"><div className="card-image"><img src={m.image} alt={m.name} loading="lazy"/><span className="card-tag">{m.category}</span><span className="card-open"><ArrowUpRight size={17}/></span></div><div className="card-copy"><span className="card-number">{String(i+1).padStart(2,'0')} / UNIVERSO</span><h3>{m.name}</h3><p>{m.detail}</p><span className="card-link">Explorar universo <ArrowRight size={14}/></span></div></Link>)}</div>{shown.length===0&&<div className="fusion-panel text-center py-12"><h3>No encontramos ese universo.</h3><p className="text-muted-foreground my-3">Prueba con música, diseño o territorio.</p><Button asChild variant="outline"><Link to="/">Ver todos</Link></Button></div>}</section>
    <section className="editorial-row"><div className="territory-story"><img src={territory.url} alt="Patrimonio minero de Real del Monte" loading="lazy"/><div><span className="fusion-eyebrow">NODO CERO · REAL DEL MONTE</span><h2>El origen también<br/>es el futuro.</h2><p>Memoria, cultura y territorio.<br/>Un ecosistema que empieza en lo nuestro.</p><Link to="/studio/$module" params={{module:'territory'}}>Conocer el territorio <ArrowUpRight size={16}/></Link></div></div><div className="isabella-story"><span className="story-icon"><Sparkles size={26}/></span><span className="fusion-eyebrow">TU COPILOTO CREATIVO</span><h2>Una idea.<br/>Mil posibilidades.</h2><p>Con Isabella AI, convierte tus preguntas en nuevas perspectivas. Tú decides qué compartir y qué crear.</p><Link to="/isabella">Conversar con Isabella <ArrowUpRight size={16}/></Link></div></section>
    <section className="community-banner"><div><span className="fusion-eyebrow">NADIE CREA EN EL VACÍO</span><h2>Tu próxima conexión puede cambiarlo todo.</h2><p>Comparte tu proceso y descubre las historias de la comunidad.</p></div><Button asChild variant="outline" className="rounded-full"><Link to="/community">Entrar a la comunidad <ArrowUpRight size={15}/></Link></Button></section>
  </div>;
}
