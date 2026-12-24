import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Heart, Send, Trash2, MessageCircle } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAccount } from './AccountProvider';
import { postSchema } from '@/lib/fusion/project-tools';
import { toast } from 'sonner';

export default function CommunityFeed() {
  const { user, signIn } = useAccount();
  const [content, setContent] = useState('');
  const client = useQueryClient();
  const posts = useQuery({queryKey:['fusion-posts'],queryFn:async()=>{const {data,error}=await supabase.from('social_posts').select('*').order('created_at',{ascending:false}).order('id',{ascending:false}).limit(30);if(error)throw error;return data;}});
  const likes = useQuery({queryKey:['fusion-likes',user?.id],enabled:!!user,queryFn:async()=>{const {data,error}=await supabase.from('post_likes').select('post_id').eq('user_id',user!.id);if(error)throw error;return data;}});
  const publish = useMutation({mutationFn:async()=>{if(!user)throw new Error('Inicia sesión para publicar.');const text=postSchema.parse(content);const {error}=await supabase.from('social_posts').insert({user_id:user.id,author_name:(user.user_metadata?.['full_name'] || 'Creador TAMV').slice(0,80),content:text});if(error)throw error;},onSuccess:()=>{setContent('');client.invalidateQueries({queryKey:['fusion-posts']});toast.success('Tu publicación ya está en el muro.');},onError:e=>toast.error(e.message)});
  const react = useMutation({mutationFn:async(id:string)=>{if(!user)throw new Error('Inicia sesión para guardar favoritos.');const selected=likes.data?.some(l=>l.post_id===id);const {error}=selected?await supabase.from('post_likes').delete().eq('post_id',id).eq('user_id',user.id):await supabase.from('post_likes').insert({post_id:id,user_id:user.id});if(error)throw error;},onSuccess:()=>client.invalidateQueries({queryKey:['fusion-likes',user?.id]}),onError:e=>toast.error(e.message)});
  const remove = useMutation({mutationFn:async(id:string)=>{const {error}=await supabase.from('social_posts').delete().eq('id',id).eq('user_id',user!.id);if(error)throw error;},onSuccess:()=>client.invalidateQueries({queryKey:['fusion-posts']}),onError:e=>toast.error(e.message)});
  return <section className="fusion-panel" aria-label="Comunidad TAMV"><div className="flex justify-between items-center mb-4"><h2 className="text-lg font-semibold">El pulso de TAMV</h2><span className="fusion-eyebrow">COMUNIDAD</span></div>
    <form onSubmit={e=>{e.preventDefault();user?publish.mutate():signIn();}} className="mb-6"><label className="sr-only" htmlFor="community-post">Tu publicación</label><Textarea id="community-post" value={content} onChange={e=>setContent(e.target.value)} maxLength={3000} placeholder="¿Qué estás creando hoy? Comparte tu universo." className="resize-none bg-muted/30 rounded-xl"/><div className="flex items-center justify-between mt-3"><span className="text-xs text-muted-foreground">Visible para toda la comunidad</span><Button type="submit" size="sm" disabled={publish.isPending}><Send size={14}/>Publicar</Button></div></form>
    {posts.isPending&&<p className="text-muted-foreground text-sm">Cargando comunidad…</p>}{posts.isError&&<div role="alert"><p>No pudimos cargar el muro.</p><Button variant="outline" onClick={()=>posts.refetch()}>Reintentar</Button></div>}
    {posts.data?.length===0&&<div className="text-center py-8"><MessageCircle className="text-primary mx-auto mb-3"/><p className="text-sm">La primera historia puede ser tuya.</p><p className="text-xs text-muted-foreground mt-2">Este muro muestra publicaciones reales, no actividad simulada.</p></div>}
    <div className="space-y-5">{posts.data?.map(post=><article key={post.id} className="border-t border-border pt-4"><div className="flex gap-3 items-center"><span className="fusion-avatar">{post.author_name.slice(0,1)}</span><div><p className="text-sm font-semibold">{post.author_name}</p><p className="text-[11px] text-muted-foreground">{new Date(post.created_at).toLocaleDateString('es-MX')}</p></div>{post.user_id===user?.id&&<Button variant="ghost" size="icon" aria-label="Eliminar publicación" className="ml-auto" disabled={remove.isPending} onClick={()=>remove.mutate(post.id)}><Trash2 size={14}/></Button>}</div><p className="text-sm leading-relaxed whitespace-pre-wrap my-4">{post.content}</p><Button size="sm" variant="ghost" aria-pressed={likes.data?.some(l=>l.post_id===post.id)??false} onClick={()=>user?react.mutate(post.id):signIn()} disabled={react.isPending}><Heart size={15} fill={likes.data?.some(l=>l.post_id===post.id)?'currentColor':'none'}/>{likes.data?.some(l=>l.post_id===post.id)?'En favoritos':'Guardar favorito'}</Button></article>)}</div>
  </section>;
}