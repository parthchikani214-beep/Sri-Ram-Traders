import carvedWoodenArchImg from '../assets/images/carved-wooden-arch.jpg'
import doorShowroomAisleImg from '../assets/images/door-showroom-aisle.jpg'
import hardwareDisplayWallImg from '../assets/images/hardware-display-wall.jpg'
import storefrontExteriorImg from '../assets/images/storefront-exterior.jpg'

export const BUSINESS_INFO = {
  name: 'SRI RAM TRADERS',
  tagline: 'Wood, Plywoods, Doors & Hardware',
  address:
    'BB Road, Opposite to Nideesh Honda, Devanahalli, Devanahalli Town, Karnataka 562110, India.',
  city: 'Devanahalli, Karnataka',
  phoneDisplay: '073737 73069',
  phoneHref: 'tel:+917373773069',
  whatsappHref:
    'https://wa.me/917373773069?text=Hello%20Sri%20Ram%20Traders%2C%20I%20would%20like%20to%20inquire%20about%20your%20doors%2C%20plywood%2C%20and%20interior%20solutions.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Sri+Ram+Traders+BB+Road+Opposite+to+Nideesh+Honda+Devanahalli+Karnataka+562110',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Sri%20Ram%20Traders%2C%20BB%20Road%2C%20Devanahalli%2C%20Karnataka%20562110&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleRating: '5.0/5',
  totalReviews: 10,
} as const

export const SHOWROOM_IMAGES = {
  storefrontExterior: storefrontExteriorImg,
  hardwareDisplayWall: hardwareDisplayWallImg,
  doorShowroomAisle: doorShowroomAisleImg,
  carvedWoodenArch: carvedWoodenArchImg,
} as const

export type WoodFinishId = 'teak' | 'walnut' | 'ebony' | 'oak' | 'ivory-wpc'

export interface ProductCategory {
  id: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  image?: string
  imagePosition?: string
  visualVariant?: 'wpc' | 'upvc' | 'plywood' | 'kitchen' | 'interior'
  showcaseFinish?: WoodFinishId
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'wooden-doors',
    title: 'Wooden Doors',
    subtitle: 'Architectural Timber Craft',
    description:
      'Solid timber and designer carved main entrance and room doors displayed across our Devanahalli showroom, crafted for enduring strength and natural wood warmth.',
    highlights: [
      'Main entrance & interior room door collections',
      'Traditional carved & contemporary panel profiles',
      'Seasoned wood construction with rich grain clarity',
    ],
    image: doorShowroomAisleImg,
    imagePosition: 'center center',
    showcaseFinish: 'teak',
  },
  {
    id: 'laminate-doors',
    title: 'Laminate Doors',
    subtitle: 'Modern Surface Finishes',
    description:
      'Precision-finished decorative laminate doors featuring geometric inlays, warm wood grains, and contemporary matte textures suited for modern residences.',
    highlights: [
      'Wide range of wood-tone & stone-inspired surfaces',
      'Scratch-resistant architectural laminate finishes',
      'Uniform edges ready for clean frame installation',
    ],
    image: doorShowroomAisleImg,
    imagePosition: '30% center',
    showcaseFinish: 'walnut',
  },
  {
    id: 'wpc-doors-frames',
    title: 'WPC Doors & Frames',
    subtitle: 'Moisture-Resistant Composite',
    description:
      'Wood-polymer composite doors and chaukhat frames engineered to resist moisture, termites, and warping across bathrooms, utility areas, and interior rooms.',
    highlights: [
      'Waterproof & termite-resistant composite core',
      'Dimensional stability in humid spaces',
      'Compatible with wood-grain or solid finish coats',
    ],
    visualVariant: 'wpc',
    showcaseFinish: 'ivory-wpc',
  },
  {
    id: 'wooden-frames-windows',
    title: 'Wooden Frames & Windows',
    subtitle: 'Structural & Carved Joinery',
    description:
      'Durable wooden door frames, traditional carved lintel arches, and window joinery designed to bring structural integrity and heritage artistry to every opening.',
    highlights: [
      'Precision-milled door chaukhats & window frames',
      'Traditional auspicious relief & temple-style carvings',
      'Built for seamless alignment with heavy timber doors',
    ],
    image: carvedWoodenArchImg,
    imagePosition: 'center center',
    showcaseFinish: 'teak',
  },
  {
    id: 'upvc-doors-windows',
    title: 'UPVC Doors & Windows',
    subtitle: 'Acoustic & Thermal Fenestration',
    description:
      'Low-maintenance UPVC door and window systems offering clean architectural lines, weather sealing, and smooth sliding or casement operation.',
    highlights: [
      'Multi-chambered insulated UPVC profiles',
      'Weather-tight sealing against dust and rain',
      'Clean contemporary framing for modern elevations',
    ],
    visualVariant: 'upvc',
  },
  {
    id: 'plywood-solutions',
    title: 'Plywood Solutions',
    subtitle: 'Structural Grade Boards',
    description:
      'Reliable plywood sheets and architectural boards stocked at Sri Ram Traders for cabinetry, wardrobes, wall paneling, and custom residential carpentry.',
    highlights: [
      'Multi-ply cross-bonded structural stability',
      'Suitable for furniture, paneling & partitions',
      'Consistent thickness & smooth calibration',
    ],
    visualVariant: 'plywood',
  },
  {
    id: 'door-hardware-fittings',
    title: 'Door Hardware & Fittings',
    subtitle: 'Architectural Metalwork',
    description:
      'Curated showroom wall of door handles, mortise locks, tower bolts, hinges, and brass fittings in brushed gold, antique bronze, and satin steel finishes.',
    highlights: [
      'Main door pull handles, lever sets & knobs',
      'Heavy-duty hinges, tower bolts & security aldrops',
      'Coordinated metallic finishes for cohesive interiors',
    ],
    image: hardwareDisplayWallImg,
    imagePosition: 'center center',
  },
  {
    id: 'modular-kitchen-solutions',
    title: 'Modular Kitchen Solutions',
    subtitle: 'Ergonomic Culinary Spaces',
    description:
      'Thoughtfully planned modular kitchen materials, durable board substrates, and precision hardware fittings designed for functional everyday cooking spaces.',
    highlights: [
      'Moisture-conscious cabinetry substrates & finishes',
      'Smooth-glide drawer channels & cabinet hinges',
      'Tailored layout guidance at our Devanahalli showroom',
    ],
    visualVariant: 'kitchen',
  },
  {
    id: 'interior-work',
    title: 'Interior Work',
    subtitle: 'Complete Material Execution',
    description:
      'End-to-end architectural woodwork, door installation, paneling, and hardware coordination supporting residential and commercial interiors across Devanahalli.',
    highlights: [
      'Coordinated doors, frames, plywood & fittings',
      'Dedicated showroom consultation for builders & homeowners',
      'Craft-driven finishing for timeless interior spaces',
    ],
    visualVariant: 'interior',
  },
]

export interface ServiceItem {
  id: string
  title: string
  category: string
  iconName:
    | 'wrench'
    | 'frame'
    | 'layers'
    | 'wind'
    | 'shield'
    | 'key'
    | 'sparkles'
    | 'door'
    | 'utensils'
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Best Door Fittings & Interior Work in Devanahalli, Karnataka.',
    category: 'Fittings & Execution',
    iconName: 'wrench',
  },
  {
    id: 'srv-2',
    title: 'Best Wood Frame & Windows in Devanahalli, Karnataka.',
    category: 'Timber Joinery',
    iconName: 'frame',
  },
  {
    id: 'srv-3',
    title: 'Best Plywood Solutions in Devanahalli, Karnataka.',
    category: 'Architectural Boards',
    iconName: 'layers',
  },
  {
    id: 'srv-4',
    title: 'Best UPVC Doors & Windows in Devanahalli, Karnataka.',
    category: 'Modern Fenestration',
    iconName: 'wind',
  },
  {
    id: 'srv-5',
    title: 'Best WPC Door & Frame in Devanahalli, Karnataka.',
    category: 'Composite Systems',
    iconName: 'shield',
  },
  {
    id: 'srv-6',
    title: 'Best Door Hardware in Devanahalli, Karnataka.',
    category: 'Hardware Studio',
    iconName: 'key',
  },
  {
    id: 'srv-7',
    title: 'Best Laminate Doors in Devanahalli, Karnataka.',
    category: 'Surface Design',
    iconName: 'sparkles',
  },
  {
    id: 'srv-8',
    title: 'Best Wooden Doors in Devanahalli, Karnataka.',
    category: 'Signature Doors',
    iconName: 'door',
  },
  {
    id: 'srv-9',
    title: 'Best Modular Kitchen Solutions in Devanahalli, Karnataka.',
    category: 'Kitchen Systems',
    iconName: 'utensils',
  },
]

export type GalleryCategory =
  | 'All'
  | 'Store Exterior'
  | 'Store Interior'
  | 'Wooden Doors'
  | 'Door Frames'
  | 'Door Fittings'
  | 'Laminates'
  | 'Windows & Interior'

export interface GalleryItem {
  id: string
  title: string
  caption: string
  category: Exclude<GalleryCategory, 'All'>
  tags: Exclude<GalleryCategory, 'All'>[]
  image: string
  objectPosition?: string
  spanClass?: string
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Store Exterior',
  'Store Interior',
  'Wooden Doors',
  'Door Frames',
  'Door Fittings',
  'Laminates',
  'Windows & Interior',
]

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-exterior',
    title: 'Sri Ram Traders Showroom Facade',
    caption:
      'Main storefront on BB Road, Devanahalli featuring full signage in English and Kannada and wide-open showroom bay.',
    category: 'Store Exterior',
    tags: ['Store Exterior', 'Windows & Interior'],
    image: storefrontExteriorImg,
    objectPosition: 'center center',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'gal-doors-aisle',
    title: 'Architectural Door Display Gallery',
    caption:
      'Full-height showroom aisle showcasing designer wooden doors, decorative laminates, and framed interior door options.',
    category: 'Store Interior',
    tags: ['Store Interior', 'Wooden Doors', 'Laminates', 'Door Frames'],
    image: doorShowroomAisleImg,
    objectPosition: 'center center',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-hardware-wall',
    title: 'Architectural Hardware & Fittings Wall',
    caption:
      'Illuminated display boards featuring pull handles, brass tower bolts, hinges, knobs, and mortise hardware.',
    category: 'Door Fittings',
    tags: ['Door Fittings', 'Store Interior', 'Windows & Interior'],
    image: hardwareDisplayWallImg,
    objectPosition: 'center center',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-carved-arch',
    title: 'Handcrafted Carved Wooden Lintel',
    caption:
      'Traditional Gajalakshmi relief wood carving crafted for auspicious main entrance door frames and interiors.',
    category: 'Door Frames',
    tags: ['Door Frames', 'Wooden Doors', 'Windows & Interior'],
    image: carvedWoodenArchImg,
    objectPosition: 'center center',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'gal-laminates-close',
    title: 'Designer Laminate & Inlay Doors',
    caption:
      'Close inspection of geometric patterns, woodgrain textures, and contrasting inlay door panels in our showroom rack.',
    category: 'Laminates',
    tags: ['Laminates', 'Wooden Doors'],
    image: doorShowroomAisleImg,
    objectPosition: '28% 45%',
  },
  {
    id: 'gal-hardware-brass',
    title: 'Brass & Satin Metalwork Selection',
    caption:
      'Curated selection of precision bolts, aldrops, and architectural handles ready for residential projects.',
    category: 'Door Fittings',
    tags: ['Door Fittings', 'Windows & Interior'],
    image: hardwareDisplayWallImg,
    objectPosition: '72% 45%',
  },
]

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    quote: 'Great place for Room door selection.',
    source: 'Verified Google Review',
  },
  {
    id: 'rev-2',
    quote: 'Very good quality products in this place.',
    source: 'Verified Google Review',
  },
] as const
