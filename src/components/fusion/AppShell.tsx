import { Link, Outlet, useLocation } from '@tanstack/react-router';
import { useState } from 'react';
import { Orbit, Compass, FolderHeart, Sparkles, Music2, Globe2, ShieldCheck, GraduationCap, Wallet, ShoppingBag, Users, ArrowUpRight, LogOut, Menu, X, Search, UserRound, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAccount } from './AccountProvider';

export default function AppShell() {
  const { user, loading, signIn, signOut } = useAccount();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { pathname } = useLocation();
  const demo = ['/banco','/universidad','/marketplace','/bookpi'].includes(pathname);
  const navigation = [
    { to: '/', name: 'Explorar', icon: Compass }, { to: '/studio', name: 'Mis creaciones', icon: FolderHeart },
    { to: '/isabella', name: 'Isabella AI', icon: Sparkles }, { to: '/dreamspaces', name: 'DreamSpaces', icon: Globe2 },
    { to: '/community', name: 'Comunidad', icon: Users },
  ] as const;
  const modules = [{id:'music',name:'KAOS · Música',icon:Music2},{id:'territory',name:'Nodo Cero · Territorio',icon:Globe2},{id:'ink',name:'Ink Flow',icon:Sparkles},{id:'papercraft',name:'Papercraft Legacy',icon:ShoppingBag}] as const;
  return <div className="fusion-app">
    <header className="fusion-header">
      <Button variant="ghost" size="icon" aria-label={open?'Cerrar menú':'Abrir menú'} className="lg:hidden" onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</Button>
      <Link to="/" className="brand"><span className="fusion-logo"><Orbit size={24}/></span><span>TAMV<span className="brand-sub">ONLINE</span></span></Link>
      <form className="header-search" onSubmit={e=>e.preventDefault()}><Search size={16}/><input aria-label="Buscar módulos" placeholder="Busca tu próximo universo…" value={query} onChange={e=>setQuery(e.target.value)}/><Link to="/" search={{q:query}} aria-label="Realizar búsqueda" className="search-key">↵</Link></form>
      <div className="header-actions"><span className="header-status"><span/> ESPACIO CREATIVO</span><Button asChild variant="outline" className="hidden sm:inline-flex rounded-full"><Link to="/studio/$module" params={{module:"creators"}}><Plus size={15}/>Crear</Link></Button>{user?<><Link to="/profile" aria-label="Mi perfil" className="fusion-avatar"><UserRound size={18}/></Link><Button aria-label="Cerrar sesión" size="icon" variant="ghost" onClick={signOut}><LogOut size={17}/></Button></>:<Button disabled={loading} onClick={signIn} className="rounded-full">Entrar <ArrowUpRight size={14}/></Button>}</div>
    </header>
    <aside className={`fusion-sidebar ${open?'is-open':''}`}><p className="fusion-eyebrow">TU ESPACIO</p><nav aria-label="Navegación principal">{navigation.map(({to,name,icon:Icon})=><Link key={to} to={to} onClick={()=>setOpen(false)} className={`fusion-nav ${pathname===to?'active':''}`}><Icon size={18}/>{name}{pathname===to&&<span className="active-dot"/>}</Link>)}</nav>
      <div className="sidebar-group"><p className="fusion-eyebrow">UNIVERSOS CREATIVOS</p>{modules.map(({id,name,icon:Icon})=><Link key={id} to="/studio/$module" params={{module:id}} onClick={()=>setOpen(false)} className={`fusion-nav ${pathname==='/studio/'+id?'active':''}`}><Icon size={17}/>{name}</Link>)}</div>
      <div className="sidebar-group"><p className="fusion-eyebrow">ECOSISTEMA</p><Link to="/idnvida" className="fusion-nav"><ShieldCheck size={17}/>ID-NVIDA</Link><Link to="/universidad" className="fusion-nav"><GraduationCap size={17}/>Universidad</Link><Link to="/marketplace" className="fusion-nav"><ShoppingBag size={17}/>Marketplace</Link><Link to="/banco" className="fusion-nav"><Wallet size={17}/>Banco TAMV</Link><Link to="/bookpi" className="fusion-nav"><ShieldCheck size={17}/>Ledger BookPI™</Link></div>
      <div className="sidebar-note"><Orbit size={24}/><h3>La creatividad<br/>es soberanía.</h3><p>Un ecosistema. Infinitas posibilidades.</p><Link to="/studio" className="note-link">Descubre tu espacio <ArrowUpRight size={13}/></Link></div>
      <div className="sidebar-footer"><span className="system-dot"/>MVP · NODO CERO<span className="block mt-3">ARQUITECTURA DEL ECOSISTEMA<br/>Edwin Oswaldo Castillo Trejo</span></div>
    </aside>
    {open&&<button className="sidebar-backdrop" aria-label="Cerrar navegación" onClick={()=>setOpen(false)}/>}
    <main className="fusion-main">{demo&&<div role="note" className="demo-notice"><ShieldCheck size={17}/><span><strong>Demostración del archivo original.</strong> Los saldos, cursos, artículos y certificados son ejemplos. No hay pagos, retiros ni certificación legal activos.</span></div>}<Outlet/><footer className="app-footer"><span>TAMV ONLINE · DREAMSPACE NEXUS</span><span>Identidad. Cultura. Creación.</span></footer></main>
  </div>;
}
