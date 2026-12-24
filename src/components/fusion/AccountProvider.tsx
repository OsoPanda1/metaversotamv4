import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const AccountContext = createContext<{ user: User | null; loading: boolean; signIn: () => void; signOut: () => Promise<void> } | null>(null);
export function useAccount() { const value = useContext(AccountContext); if (!value) throw new Error('AccountProvider missing'); return value; }
export default function AccountProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null); setLoading(false); if (session) setOpen(false);
    });
    supabase.auth.getUser().then(({ data }) => { setUser(data.user); setLoading(false); });
    return () => subscription.unsubscribe();
  }, []);
  async function login(provider: 'google' | 'lovable') {
    setBusy(true);
    try { const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin }); if (result.error) throw result.error; }
    catch { toast.error('No se pudo iniciar sesión. Inténtalo nuevamente.'); }
    finally { setBusy(false); }
  }
  async function signOut() { const { error } = await supabase.auth.signOut(); if (error) toast.error(error.message); }
  return <AccountContext.Provider value={{ user, loading, signIn: () => setOpen(true), signOut }}>
    {children}
    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="max-w-sm rounded-3xl"><DialogHeader><DialogTitle>Tu universo, una sola cuenta</DialogTitle><DialogDescription>Guarda tus creaciones de forma privada y participa en la comunidad TAMV.</DialogDescription></DialogHeader>
      <Button disabled={busy} onClick={() => login('google')} className="w-full border border-[#8E918F] bg-[#131314] text-[#E3E3E3] hover:bg-[#222224]">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="!size-[18px]"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continuar con Google</Button>
      <Button variant="outline" disabled={busy} onClick={() => login('lovable')} className="w-full"><LovableMark className="!size-[18px]"/>Continuar con Lovable</Button>
    </DialogContent></Dialog>
  </AccountContext.Provider>;
}