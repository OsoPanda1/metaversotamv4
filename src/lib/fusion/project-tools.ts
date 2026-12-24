import { z } from 'zod';
import { fusionModules } from './registry';

export const studioSchema = z.object({
  title: z.string().trim().min(1, 'Escribe un título.').max(120),
  module: z.string().refine(id => fusionModules.some(m => m.id === id), 'Módulo desconocido.'),
  content: z.record(z.string(), z.unknown()).refine(x => new TextEncoder().encode(JSON.stringify(x)).length <= 200000, 'El proyecto es demasiado grande.'),
});
export const postSchema = z.string().trim().min(1, 'Escribe una publicación.').max(3000);
export async function hashText(value: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}
export function downloadFile(value: string | Blob, filename: string, type = 'application/json') {
  const blob = typeof value === 'string' ? new Blob([value], { type }) : value;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export function buildEvidence(title: string, module: string, content: Record<string, unknown>, hash: string) {
  const source = fusionModules.find(m => m.id === module);
  return { format: 'tamv-project-v1', title, module, content, integrity: { algorithm: 'SHA-256', content_hash: hash }, provenance: source ? { source: source.source, project_id: source.projectId } : null, created_at: new Date().toISOString(), certification: 'Sin certificación legal, DOI registrado ni firma HSM' };
}