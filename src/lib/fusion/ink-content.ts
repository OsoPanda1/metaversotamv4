import anubis1Asset from '@/assets/fusion/ink/anubis1.png.asset.json';
const anubis1 = anubis1Asset.url;
import anubis2Asset from '@/assets/fusion/ink/anubis2.jpg.asset.json';
const anubis2 = anubis2Asset.url;
import bella1Asset from '@/assets/fusion/ink/bella1.jpg.asset.json';
const bella1 = bella1Asset.url;
import bellas1Asset from '@/assets/fusion/ink/bellas1.webp.asset.json';
const bellas1 = bellas1Asset.url;
import emblemAsset from '@/assets/fusion/ink/Emblema gótico de Tattoo Studio.png.asset.json';
const emblem = emblemAsset.url;
import galeria1Asset from '@/assets/fusion/ink/galeria1.jpg.asset.json';
const galeria1 = galeria1Asset.url;
import galeria2Asset from '@/assets/fusion/ink/galeria2.jpg.asset.json';
const galeria2 = galeria2Asset.url;
import oso1Asset from '@/assets/fusion/ink/oso1.png.asset.json';
const oso1 = oso1Asset.url;
import relleno1Asset from '@/assets/fusion/ink/relleno1.jpg.asset.json';
const relleno1 = relleno1Asset.url;
import relleno2Asset from '@/assets/fusion/ink/relleno2.jpg.asset.json';
const relleno2 = relleno2Asset.url;
import shop1Asset from '@/assets/fusion/ink/shop1.jpeg.asset.json';
const shop1 = shop1Asset.url;
import shop2Asset from '@/assets/fusion/ink/shop2.jpg.asset.json';
const shop2 = shop2Asset.url;
import shop3Asset from '@/assets/fusion/ink/shop3.jpg.asset.json';
const shop3 = shop3Asset.url;
import shop4Asset from '@/assets/fusion/ink/shop4.jpg.asset.json';
const shop4 = shop4Asset.url;
import studioAsset from '@/assets/fusion/ink/studio.png.asset.json';
const studio = studioAsset.url;
import tatto3Asset from '@/assets/fusion/ink/tatto3.jpg.asset.json';
const tatto3 = tatto3Asset.url;
import tattoo1Asset from '@/assets/fusion/ink/tattoo1.jpg.asset.json';
const tattoo1 = tattoo1Asset.url;
import tattoo2Asset from '@/assets/fusion/ink/tattoo2.jpg.asset.json';
const tattoo2 = tattoo2Asset.url;
import visual1Asset from '@/assets/fusion/ink/visual1.jpg.asset.json';
const visual1 = visual1Asset.url;

export const visuals = { anubis1, anubis2, bella1, bellas1, emblem, galeria1, galeria2, oso1, relleno1, relleno2, shop1, shop2, shop3, shop4, studio, tatto3, tattoo1, tattoo2, visual1 };
export type Artwork = { image: string; title: string; category: string; contain?: boolean };
export const gallery: Artwork[] = [
  { image: bella1, title: 'La piel como lienzo', category: 'En la piel' },
  { image: visual1, title: 'Tiempo suspendido', category: 'Diseños', contain: true },
  { image: bellas1, title: 'Identidad en color', category: 'En la piel' },
  { image: galeria2, title: 'Materia y sombra', category: 'Diseños', contain: true },
  { image: tattoo1, title: 'Lenguaje propio', category: 'En la piel' },
  { image: oso1, title: 'Instinto', category: 'Diseños', contain: true },
  { image: tattoo2, title: 'Contraste sobre piel', category: 'En la piel' },
  { image: relleno1, title: 'Intensidad', category: 'Diseños', contain: true },
  { image: tatto3, title: 'Sin fórmulas', category: 'En la piel' },
  { image: relleno2, title: 'Azar y memoria', category: 'Diseños', contain: true },
  { image: galeria1, title: 'Símbolos', category: 'Diseños', contain: true },
  { image: shop1, title: 'Herramientas del oficio', category: 'El estudio' },
  { image: shop2, title: 'La mesa de trabajo', category: 'El estudio' },
  { image: shop3, title: 'Un universo de referencias', category: 'El estudio' },
  { image: shop4, title: 'Dentro del estudio', category: 'El estudio' },
  { image: studio, title: 'El espacio', category: 'El estudio' },
  { image: anubis1, title: 'Anubis', category: 'Identidad', contain: true },
  { image: anubis2, title: 'Origen', category: 'Identidad', contain: true },
  { image: emblem, title: 'Emblema del archivo', category: 'Identidad', contain: true },
];
export const galleryFilters = ['Todo', 'En la piel', 'Diseños', 'El estudio', 'Identidad'];
export const studioFacts = { appointmentFee: 200, hours: '9:00–22:00', address: null, contact: null };