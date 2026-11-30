export type Flavor = 'fresa' | 'mango' | 'durazno' | 'uvas';

export interface FlavorInfo {
  id: Flavor;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  color: string;
  bgColor: string;
  accent: string;
}

export const FLAVORS: FlavorInfo[] = [
  {
    id: 'fresa',
    name: 'Fresa',
    description: 'Dulce y refrescante con trozos reales de fresa',
    longDescription:
      'Un clásico favorito. Suave masa de mochi rellena de helado natural de fresa, con trozos de fruta fresca en cada bocado.',
    price: 45,
    color: 'strawberry',
    bgColor: 'bg-strawberry-100',
    accent: 'bg-strawberry-400',
  },
  {
    id: 'mango',
    name: 'Mango',
    description: 'Tropical, cremoso y lleno de sabor',
    longDescription:
      'Hecho con mango maduro de la mejor calidad. El relleno cremoso se funde con la suavidad del mochi para una experiencia tropical.',
    price: 48,
    color: 'mango',
    bgColor: 'bg-mango-100',
    accent: 'bg-mango-400',
  },
  {
    id: 'durazno',
    name: 'Durazno',
    description: 'Suave, dulce y aromáticamente delicado',
    longDescription:
      'El equilibrio perfecto entre dulzor y acidez. El durazno aporta un toque aromático que combina con la textura sedosa del mochi.',
    price: 47,
    color: 'peach',
    bgColor: 'bg-peach-100',
    accent: 'bg-peach-400',
  },
  {
    id: 'uvas',
    name: 'Uvas Verdes',
    description: 'Crujiente, fresco y sorprendentemente jugoso',
    longDescription:
      'Uvas verdes frescas envueltas en mochi suave. Una combinación única que sorprende con su frescura y textura crujiente.',
    price: 50,
    color: 'grape',
    bgColor: 'bg-grape-100',
    accent: 'bg-grape-400',
  },
];

export interface PackageInfo {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  contents: string[];
  badge?: string;
  highlight?: boolean;
}

export const PACKAGES: PackageInfo[] = [
  {
    id: 'surtido',
    name: 'Caja Surtida',
    description: 'Prueba los 4 sabores en una sola caja',
    price: 160,
    originalPrice: 190,
    contents: ['2 mochis de fresa', '2 mochis de mango', '2 mochis de durazno', '2 mochis de uvas verdes'],
    badge: 'Más vendido',
    highlight: true,
  },
  {
    id: 'doble',
    name: 'Combo Doble',
    description: 'Elige tu sabor favorito en gran cantidad',
    price: 85,
    originalPrice: 100,
    contents: ['4 mochis del sabor que elijas', 'Empaque especial decorado'],
  },
  {
    id: 'regalo',
    name: 'Caja de Regalo',
    description: 'Presentación elegante para sorprender a alguien especial',
    price: 350,
    originalPrice: 420,
    contents: ['4 mochis de cada sabor (16 en total)', 'Caja de regalo decorada', 'Tarjeta personalizada', 'Listón y acabados premium'],
    badge: 'Edición especial',
  },
];
