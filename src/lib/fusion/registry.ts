import universeAsset from '@/assets/fusion/universe.jpg.asset.json';
const universe = universeAsset.url;
import designAsset from '@/assets/fusion/design.jpg.asset.json';
const design = designAsset.url;
import paperAsset from '@/assets/fusion/paper/collection-celestial.jpg.asset.json';
const paper = paperAsset.url;
import inkAsset from '@/assets/fusion/ink/galeria1.jpg.asset.json';
const ink = inkAsset.url;
import territoryAsset from '@/assets/fusion/territory/chapter-minas.jpg.asset.json';
const territory = territoryAsset.url;

export const fusionModules = [
  { id: 'nextgen', name: 'TAMV Nextgen', source: 'tamv nextgen latam', projectId: '7b2f47a9-0a73-4e63-8fe1-6095ef924015', category: 'Mundos', image: universe, detail: 'Diseña tu próximo DreamSpace', capability: 'Editor de mundos y escena 3D compartida', pending: 'Presencia multiusuario y seguridad externa' },
  { id: 'creators', name: 'Creator Intelligence', source: 'TAMV Creator Intelligence', projectId: '577ed09a-fcd1-4c5d-8f46-7c0d1c8689f2', category: 'Crear', image: design, detail: 'De una idea a contenido memorable', capability: 'Brief, revisión IA autorizada y biblioteca de versiones', pending: 'Publicación en redes, cobros, agentes y API externas' },
  { id: 'music', name: 'KAOS · Música', source: 'Música con IA', projectId: '7c3a2093-a72d-4094-ba2e-b38c44da8de7', category: 'Música', image: universe, detail: 'Tu sonido. Tu universo.', capability: 'Brief musical, letras, análisis PCM y síntesis local', pending: 'Generación musical y voz neural ElevenLabs' },
  { id: 'cosmic', name: 'Cosmic Core', source: 'TAMV Cosmic Core', projectId: '9f2ca15e-61f1-4d54-91b7-b6c7989d4c3b', category: 'Mundos', image: universe, detail: 'La integridad detrás de tu creación', capability: 'Historial real de cambios y restauración de versiones', pending: 'Defensas autónomas, HSM, réplicas y monitoreo externo' },
  { id: 'genesis', name: 'Genesis', source: 'Genesis Orchestrator', projectId: '4290d28a-51e7-4a95-b666-cf68aa843c16', category: 'Crear', image: design, detail: 'Coordina el nacimiento de tu proyecto', capability: 'Pipeline local de validación, huella y archivo', pending: '195 nodos remotos y telemetría de infraestructura' },
  { id: 'sovereign', name: 'Sovereign Union', source: 'Sovereign Union', projectId: '76fdadda-693b-45bd-bee5-f9b455bf9092', category: 'Comunidad', image: universe, detail: 'Conecta con quienes crean como tú', capability: 'Muro público y favoritos personales con cuentas reales', pending: 'Mensajería, economía MSR, lotería y cursos completos' },
  { id: 'ink', name: 'Ink Flow', source: 'Ink Flow Studio', projectId: '9b60d97a-5b75-4ffe-8654-42ef3e90ef0c', category: 'Diseño', image: ink, detail: 'La piel también es un lienzo', capability: 'Galería fuente y proyectos de diseño privados', pending: 'Reservas, depósitos y matching especializado' },
  { id: 'audit', name: 'Isabella · Evidencia', source: 'Isabella Audit', projectId: '5446b1fa-32bc-44bb-a03c-57ab3994d05a', category: 'Crear', image: design, detail: 'Cada cambio deja una huella', capability: 'Nueva revisión de evidencias: la fuente es una plantilla', pending: 'Certificación externa y validación institucional' },
  { id: 'territory', name: 'Real del Monte', source: 'Real del Monte Twin', projectId: '0c5e77c0-26d4-4238-9f6f-e943b6f256f7', category: 'Mundos', image: territory, detail: 'Explora el origen. Crea su futuro.', capability: 'POIs, rutas culturales y cartografía interactiva', pending: 'Comercios, noticias, eventos, transporte y foro vivos' },
  { id: 'papercraft', name: 'Papercraft Legacy', source: 'Papercraft Legacy', projectId: 'b0e99316-946b-4460-adc7-ba0dc38c05f1', category: 'Diseño', image: paper, detail: 'Mundos que puedes sostener', capability: 'Colecciones, ficha de piezas e instrucciones fuente', pending: 'Moldes originales, licencias y venta de ediciones' },
  { id: 'design', name: 'Alamexa Atlas', source: 'Alamexa Design Atlas', projectId: '1ba232a0-a10a-4c99-863d-3b6cb86921e2', category: 'Diseño', image: design, detail: 'Tu próximo objeto extraordinario', capability: 'Brief de producto y selección creativa privada', pending: 'Catálogo vivo, carrito, pedidos, stock y pagos' },
] as const;
export type FusionModuleId = typeof fusionModules[number]['id'];
export function getFusionModule(id: string) { return fusionModules.find(m => m.id === id); }
export const fusionCategories = ['Todo', 'Crear', 'Mundos', 'Música', 'Diseño', 'Comunidad'];