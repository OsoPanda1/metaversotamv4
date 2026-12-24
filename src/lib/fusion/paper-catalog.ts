import imgCelestialAsset from '@/assets/fusion/paper/collection-celestial.jpg.asset.json';
const imgCelestial = imgCelestialAsset.url;
import imgFaeAsset from '@/assets/fusion/paper/collection-fae.jpg.asset.json';
const imgFae = imgFaeAsset.url;
import imgMechaAsset from '@/assets/fusion/paper/collection-mecha.jpg.asset.json';
const imgMecha = imgMechaAsset.url;
import imgFairyGardenAsset from '@/assets/fusion/paper/collection-fairy-garden.jpg.asset.json';
const imgFairyGarden = imgFairyGardenAsset.url;
import imgCreaturesAsset from '@/assets/fusion/paper/collection-creatures.jpg.asset.json';
const imgCreatures = imgCreaturesAsset.url;
import imgNatureAsset from '@/assets/fusion/paper/collection-nature.jpg.asset.json';
const imgNature = imgNatureAsset.url;

export interface DesignData {
  slug: string;
  name: string;
  image: string;
  images: string[];
  rarity: "common" | "rare" | "epic" | "legendary";
  artist: string;
  artistSlug: string;
  edition: string;
  editionCurrent: number;
  editionMax: number;
  collection: string;
  collectionSlug: string;
  difficulty: "Fácil" | "Medio" | "Difícil" | "Experto";
  piecesCount: number;
  buildTimeMin: number;
  priceCents: number;
  currency: string;
  tags: string[];
  description: string;
  lore: string;
  instructions: string[];
}

export interface ArtistData {
  slug: string;
  name: string;
  avatar: string;
  bio: string;
  style: string;
  designSlugs: string[];
  social: { platform: string; url: string }[];
}

export const designs: DesignData[] = [
  {
    slug: "ice-sovereign",
    name: "Elsa · Ice Sovereign",
    image: imgCelestial,
    images: [imgCelestial, imgFae, imgMecha],
    rarity: "legendary",
    artist: "TAMV Studio",
    artistSlug: "tamv-studio",
    edition: "#001/050",
    editionCurrent: 12,
    editionMax: 50,
    collection: "Celestial Sovereigns",
    collectionSlug: "celestial-sovereigns",
    difficulty: "Experto",
    piecesCount: 147,
    buildTimeMin: 480,
    priceCents: 4500,
    currency: "USD",
    tags: ["fantasy", "sovereign", "ice", "legendary"],
    description: "La Soberana del Hielo es la pieza insignia de la colección Celestial Sovereigns. Con 147 piezas de corte preciso y un sistema de ensamblaje de doble pestaña, esta figura captura la majestuosidad y el poder de una gobernante del reino helado. Cada edición viene firmada digitalmente y registrada en el ledger soberano MSR.",
    lore: "Cuenta la leyenda que en las profundidades de la mina La Dificultad, cuando el frío del invierno mineral congela hasta los rieles, aparece la silueta de una soberana hecha de escarcha y luz. Los mineros la llaman 'La Patrona del Cristal' — protectora de los nodos subterráneos donde la data fluye como agua entre piedras.",
    instructions: [
      "Imprimir molde SVG en papel de 200gsm o superior",
      "Cortar con bisturí de precisión siguiendo líneas continuas",
      "Doblar por líneas punteadas (montaña) y discontinuas (valle)",
      "Ensamblar de abajo hacia arriba: base → torso → brazos → cabeza",
      "Aplicar adhesivo en pestañas, dejar secar 30s antes de presionar",
      "Detalles finales: aplicar barniz mate para protección",
    ],
  },
  {
    slug: "fae-guardian",
    name: "Fae Guardian",
    image: imgFae,
    images: [imgFae, imgFairyGarden],
    rarity: "epic",
    artist: "Nodo Cero",
    artistSlug: "nodo-cero",
    edition: "#012/100",
    editionCurrent: 34,
    editionMax: 100,
    collection: "Enchanted Realm",
    collectionSlug: "enchanted-realm",
    difficulty: "Difícil",
    piecesCount: 89,
    buildTimeMin: 300,
    priceCents: 2800,
    currency: "USD",
    tags: ["fantasy", "fairy", "nature", "wings"],
    description: "La Guardiana Fae es la protectora del bosque encantado. Sus alas traslúcidas requieren un papel especial semi-transparente para lograr el efecto de luz que la hace única. 89 piezas de complejidad intermedia-alta.",
    lore: "En los bosques de oyamel que rodean Real del Monte, los habitantes cuentan que al anochecer, pequeñas luces verdes danzan entre los árboles. Son las Fae, guardianas del equilibrio entre lo digital y lo natural.",
    instructions: [
      "Imprimir alas en papel translúcido de 120gsm",
      "Cuerpo principal en cartulina de 200gsm",
      "Cortar con precisión las alas (piezas más delicadas)",
      "Ensamblar cuerpo antes de adherir alas",
      "Las alas se montan con micro-pestañas de 2mm",
      "Recomendado: luz LED interna para efecto de resplandor",
    ],
  },
  {
    slug: "dark-paladin",
    name: "Dark Paladin",
    image: imgMecha,
    images: [imgMecha, imgCelestial, imgNature],
    rarity: "legendary",
    artist: "RDM Forge",
    artistSlug: "rdm-forge",
    edition: "#003/025",
    editionCurrent: 8,
    editionMax: 25,
    collection: "Node Zero Edition",
    collectionSlug: "node-zero",
    difficulty: "Experto",
    piecesCount: 203,
    buildTimeMin: 720,
    priceCents: 6500,
    currency: "USD",
    tags: ["mecha", "armor", "warrior", "legendary", "dark"],
    description: "El Paladín Oscuro es la figura más compleja de la colección Node Zero. Con 203 piezas, armadura articulable y espada desmontable, es el desafío definitivo para constructores expertos. Solo 25 ediciones en existencia.",
    lore: "Forjado en los hornos digitales del Nodo Cero, el Paladín Oscuro es el guardián supremo del territorio soberano. Su armadura está grabada con los hashes de las primeras transacciones del ledger MSR — cada símbolo es una promesa de resistencia.",
    instructions: [
      "Imprimir en cartulina negra metalizada de 250gsm",
      "Detalles dorados: imprimir en papel dorado adhesivo",
      "Cortar armadura por secciones: pecho, hombreras, guantes, piernas",
      "Ensamblar esqueleto interno primero (estructura de soporte)",
      "Adherir placas de armadura sobre esqueleto",
      "Espada: ensamblar por separado, insertar en mano",
      "Capa: papel negro texturizado, pliegues naturales",
      "Penacho: papel rojo, cortar fibras finas para efecto de movimiento",
    ],
  },
  {
    slug: "fairy-garden",
    name: "Fairy Garden Diorama",
    image: imgFairyGarden,
    images: [imgFairyGarden, imgNature, imgCreatures],
    rarity: "epic",
    artist: "Paper Atelier",
    artistSlug: "paper-atelier",
    edition: "#007/075",
    editionCurrent: 41,
    editionMax: 75,
    collection: "Enchanted Realm",
    collectionSlug: "enchanted-realm",
    difficulty: "Medio",
    piecesCount: 64,
    buildTimeMin: 240,
    priceCents: 2200,
    currency: "USD",
    tags: ["diorama", "fairy", "mushroom", "garden", "fantasy"],
    description: "Un diorama completo con hada, hongos bioluminiscentes y vegetación detallada. Perfecto para constructores intermedios que buscan una pieza de exhibición impresionante.",
    lore: "El Jardín de las Hadas es una réplica en miniatura de los jardines secretos que, según la tradición oral de Real del Monte, existen en cuevas bajo las minas abandonadas. Un microecosistema de belleza imposible.",
    instructions: [
      "Base circular: cartulina marrón texturizada",
      "Hongos: papel con impresión degradada, enrollar para forma 3D",
      "Hada central: seguir instrucciones de Fae Guardian (simplificada)",
      "Vegetación: cortar hojas individuales, curvar con herramienta",
      "Ensamblar de exterior a interior sobre la base",
      "Opcional: base iluminada con LEDs cálidos",
    ],
  },
  {
    slug: "troll-shaman",
    name: "Troll Shaman",
    image: imgCreatures,
    images: [imgCreatures, imgNature],
    rarity: "rare",
    artist: "Artvision",
    artistSlug: "artvision",
    edition: "#034/200",
    editionCurrent: 87,
    editionMax: 200,
    collection: "Folklore Spirits",
    collectionSlug: "folklore-spirits",
    difficulty: "Medio",
    piecesCount: 52,
    buildTimeMin: 180,
    priceCents: 1500,
    currency: "USD",
    tags: ["creature", "troll", "shaman", "folklore"],
    description: "El Chamán Troll es una criatura de los bosques ancestrales. Con textura de pelaje simulado mediante cortes finos y cuernos tridimensionales, es una pieza ideal para quien busca un desafío moderado con resultado espectacular.",
    lore: "Los pastores de la sierra de Pachuca hablan de criaturas pequeñas que cuidan los manantiales. Son los chamanes del bosque — guardianes de la memoria natural del territorio.",
    instructions: [
      "Cuerpo: cartulina gris-azul de 200gsm",
      "Pelaje: cortar tiras finas de 1mm, rizar con tijera",
      "Cuernos: enrollar papel marrón texturizado en cono",
      "Bastón: alambre forrado con tiras de papel",
      "Ojos: papel glossy para efecto húmedo",
      "Ensamblar cuerpo → cuernos → pelaje → accesorios",
    ],
  },
  {
    slug: "nature-spirit",
    name: "Robhut · Nature Spirit",
    image: imgNature,
    images: [imgNature, imgCreatures, imgFairyGarden],
    rarity: "rare",
    artist: "Folklore Labs",
    artistSlug: "folklore-labs",
    edition: "#019/150",
    editionCurrent: 63,
    editionMax: 150,
    collection: "Folklore Spirits",
    collectionSlug: "folklore-spirits",
    difficulty: "Fácil",
    piecesCount: 38,
    buildTimeMin: 120,
    priceCents: 1200,
    currency: "USD",
    tags: ["nature", "spirit", "tree", "folklore", "beginner-friendly"],
    description: "Robhut es el espíritu de la naturaleza más accesible de la colección. Con solo 38 piezas y un diseño robusto, es perfecto para principiantes. Su barba de hojas y cuerpo de corteza lo hacen una pieza encantadora.",
    lore: "Robhut es el guardián más antiguo del territorio. Dicen que cada árbol de Real del Monte tiene un Robhut dormido en sus raíces, esperando el momento de despertar para proteger la tierra.",
    instructions: [
      "Cuerpo principal: cartulina marrón de 200gsm",
      "Hojas de barba: papel verde, cortar formas individuales",
      "Pegar hojas sobre la zona de barba, superponer capas",
      "Pies y manos: doble capa para rigidez",
      "Ojos: recortar y pegar, expresión marcada",
      "Pieza ideal para primer proyecto papercraft",
    ],
  },
];

export const artists: ArtistData[] = [
  {
    slug: "tamv-studio",
    name: "TAMV Studio",
    avatar: imgCelestial,
    bio: "Estudio creativo fundador de RDM Papercraft. Especializados en figuras de alta complejidad con estética anime-celestial. Cada pieza es un manifiesto de soberanía digital materializada en papel.",
    style: "Anime-celestial · Alta complejidad · Figuras articuladas",
    designSlugs: ["ice-sovereign"],
    social: [
      { platform: "ArtStation", url: "#" },
      { platform: "Instagram", url: "#" },
    ],
  },
  {
    slug: "nodo-cero",
    name: "Nodo Cero",
    avatar: imgFae,
    bio: "Colectivo artístico de Real del Monte enfocado en criaturas fantásticas y seres del bosque. Fusionan la tradición oral de la sierra con técnicas de papercraft de precisión.",
    style: "Fantasy · Criaturas mágicas · Naturaleza",
    designSlugs: ["fae-guardian"],
    social: [
      { platform: "Twitter", url: "#" },
      { platform: "Behance", url: "#" },
    ],
  },
  {
    slug: "rdm-forge",
    name: "RDM Forge",
    avatar: imgMecha,
    bio: "La fragua digital del territorio. Crean las piezas más complejas y ambiciosas: mechas, paladines y arquitectura imposible. Solo para constructores expertos.",
    style: "Mecha · Armaduras · Complejidad extrema",
    designSlugs: ["dark-paladin"],
    social: [
      { platform: "ArtStation", url: "#" },
      { platform: "GitHub", url: "#" },
    ],
  },
  {
    slug: "paper-atelier",
    name: "Paper Atelier",
    avatar: imgFairyGarden,
    bio: "Atelier especializado en dioramas y escenas completas. Cada pieza cuenta una historia en miniatura, con atención obsesiva al detalle ambiental.",
    style: "Dioramas · Escenas · Ambientes inmersivos",
    designSlugs: ["fairy-garden"],
    social: [
      { platform: "Instagram", url: "#" },
      { platform: "Pinterest", url: "#" },
    ],
  },
  {
    slug: "artvision",
    name: "Artvision Design",
    avatar: imgCreatures,
    bio: "Diseñador independiente de criaturas y personajes. Su estilo hiperrealista en papel desafía los límites del medio. Cada textura es un logro técnico.",
    style: "Criaturas · Hiperrealismo · Texturas avanzadas",
    designSlugs: ["troll-shaman"],
    social: [
      { platform: "ArtStation", url: "#" },
    ],
  },
  {
    slug: "folklore-labs",
    name: "Folklore Labs",
    avatar: imgNature,
    bio: "Laboratorio de folklore digital. Investigan leyendas locales y las transforman en papercraft accesible. Creen que el arte debe ser para todos.",
    style: "Folklore · Accesible · Narrativa cultural",
    designSlugs: ["nature-spirit"],
    social: [
      { platform: "Twitter", url: "#" },
      { platform: "YouTube", url: "#" },
    ],
  },
];

export function getDesign(slug: string): DesignData | undefined {
  return designs.find((d) => d.slug === slug);
}

export function getArtist(slug: string): ArtistData | undefined {
  return artists.find((a) => a.slug === slug);
}

export function getDesignsByArtist(artistSlug: string): DesignData[] {
  const artist = getArtist(artistSlug);
  if (!artist) return [];
  return designs.filter((d) => artist.designSlugs.includes(d.slug));
}
