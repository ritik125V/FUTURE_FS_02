export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Haar' | 'Drops' | 'Kada' | 'Headpiece' | 'Anklet' | 'Waist Sash' | 'Chain' | 'Ring' | 'Nose Accent' | 'Choker';
  artStyle: 'Madhubani' | 'Warli' | 'Kalamkari' | 'Gond' | 'Tanjore';
  image: string;
  description: string;
  heritageStory: {
    origin: string;
    history: string;
    characteristics: string;
  };
  details: string[];
  variants?: string[];
  gender: 'Women' | 'Men' | 'Gender-Neutral';
}

export const products: Product[] = [
  {
    id: 'stree-haar-tanjore',
    name: 'The Stree Haar (Regal Necklace) — Tanjore Edition',
    price: 85000,
    category: 'Haar',
    artStyle: 'Tanjore',
    image: '/images/tanjore_pendant.webp',
    description: 'A modernized, inclusive reimagining of the traditional "Rani Haar". This regal statement piece features hand-carved gesso relief work burnished with 22-karat gold foil, depicting classical floral motifs and embedded with cabochon rubies.',
    heritageStory: {
      origin: 'Thanjavur, Tamil Nadu (16th Century)',
      history: 'Originating during the Chola dynasty, Tanjore gilding has evolved from sacred temple panels into luxury adornment. Gold foil sheets are burnished over raised limestone paste to create a tactile 3D relief.',
      characteristics: 'Deep crimson background contrasts, embossed textures, 22kt gold leaf overlays, and ruby gemstone insertions representing prosperity and grace.'
    },
    details: [
      'Material: 22kt Gold Leaf over Sterling Silver base',
      'Stones: Semi-precious Jaipur Rubies',
      'Weight: 45.8 grams',
      'Length: 24 inches adjustable cord'
    ],
    variants: ['Classic Gilded Gold', 'Antique Gilded Rose'],
    gender: 'Gender-Neutral'
  },
  {
    id: 'dhvani-drops-madhubani',
    name: 'The Dhvani Drops (Jhumka Earring) — Madhubani Edition',
    price: 16800,
    category: 'Drops',
    artStyle: 'Madhubani',
    image: '/images/madhubani_earrings.webp',
    description: 'A contemporary take on traditional Indian "Jhumkas", designed with a clean geometric double-loop. Features hand-painted enamel peacocks and lotus buds in natural rust and marigold shades.',
    heritageStory: {
      origin: 'Mithila Region, Bihar',
      history: 'Madhubani paintings were historically drawn on mud walls during celebrations to invoke good fortune. The lotus bud and peacock represent the cosmic pulse and spring regeneration.',
      characteristics: 'Double-line borders, hatching details, organic lacquer fill in red, black, and amber, on a textured gold backing.'
    },
    details: [
      'Material: 18kt Hallmarked Gold',
      'Enamel: Traditional lacquer Meenakari fill',
      'Weight: 8.4 grams total',
      'Drop length: 1.8 inches'
    ],
    variants: ['Polished Yellow Gold'],
    gender: 'Women'
  },
  {
    id: 'raj-kada-warli',
    name: 'The Raj Kada (Royal Wrist Cuff) — Warli Edition',
    price: 34000,
    category: 'Kada',
    artStyle: 'Warli',
    image: '/images/warli_cuff.webp',
    description: 'An elegant, solid, gender-neutral wrist cuff depicting tribal Tarpa dancers. The geometric lines representing human figures holding hands celebrate unity and life cycles.',
    heritageStory: {
      origin: 'Western Ghats, Maharashtra (2500 BCE)',
      history: 'Warli art is created by the indigenous Warli tribe. It is a visual language of circles, triangles, and squares depicting social harmony and ritual dances rather than deities.',
      characteristics: 'Minimalist white-on-terracotta stick figures, high contrast, clean laser-etched lines, and smooth matte gold finishes.'
    },
    details: [
      'Material: 18kt Matte Gold',
      'Width: 12mm open cuff band',
      'Weight: 22.5 grams',
      'Fit: Adjustable semi-flexible sizing'
    ],
    variants: ['Matte Yellow Gold', 'Brushed Rose Gold'],
    gender: 'Gender-Neutral'
  },
  {
    id: 'shringar-tikka-kalamkari',
    name: 'The Shringar Headpiece (Maang Tikka) — Kalamkari Edition',
    price: 24000,
    category: 'Headpiece',
    artStyle: 'Kalamkari',
    image: '/images/kalamkari_choker.webp',
    description: 'A modernized forehead accent representing the scrolling borders of Kalamkari printed silks. Features a central medallion showing the sacred Tree of Life in black rhodium filigree.',
    heritageStory: {
      origin: 'Srikalahasti, Andhra Pradesh',
      history: 'Kalamkari (literally "pen-work") began as scroll paintings illustrating mythological tales. Artists sketch borders using bamboo pens before painting with mineral pigments.',
      characteristics: 'Intricate botanical swirls, black-rhodium line accents, matte gold wire wraps, and miniature sapphire points.'
    },
    details: [
      'Material: 18kt Yellow Gold with Black Rhodium scrolls',
      'Stones: Central cabochon Sapphire',
      'Weight: 11.2 grams',
      'Chain attachment: 4 inches with secure hook'
    ],
    variants: ['Classic Gold-Black'],
    gender: 'Women'
  },
  {
    id: 'nupur-anklet-gond',
    name: 'The Nupur Anklet (Foot Cadence) — Gond Edition',
    price: 19500,
    category: 'Anklet',
    artStyle: 'Gond',
    image: '/images/gond_deer.webp',
    description: 'A modern payal featuring leaf-shaped charms engraved with Gond dot-and-line animal textures. Features a flexible link chain that matches both modern shoes and traditional footwear.',
    heritageStory: {
      origin: 'Dindori, Madhya Pradesh',
      history: 'Gond tribal lore dictates that visual depictions of forest creatures bring good fortune to the home. Dot-by-dot grids fill the animal contours to create a vibrant pulse of life.',
      characteristics: 'Fine dot patterns, leaf-shaped gold charms, scale-like carvings, and high-polish gold surfaces.'
    },
    details: [
      'Material: 14kt High-Polish Gold',
      'Length: 9.5 inches with adjustable clasp',
      'Weight: 9.8 grams',
      'Charms: 5 dangling leaf coordinates'
    ],
    variants: ['Yellow Gold', 'Polished Silver base'],
    gender: 'Women'
  },
  {
    id: 'kanti-waist-chain-kalamkari',
    name: 'The Kanti Waist Sash (Kamarbandh) — Kalamkari Edition',
    price: 52000,
    category: 'Waist Sash',
    artStyle: 'Kalamkari',
    image: '/images/kalamkari_ring.webp',
    description: 'A modular waist sash designed to be worn over saris, trousers, or skirts. Features interlocking floral chain links inspired by Srikalahasti bamboo-pen scrolls.',
    heritageStory: {
      origin: 'Machilipatnam, Andhra Pradesh',
      history: 'Kalamkari textile traditions rely heavily on flowing vine templates. This piece translates those hand-sketched lines into gold links.',
      characteristics: 'Interconnected links, organic leafy contours, dual-finish matte and polished gold, and subtle gemstone highlights.'
    },
    details: [
      'Material: 18kt Gold Plated over Sterling Silver',
      'Length: 32 inches adjustable to 38 inches',
      'Weight: 38.4 grams',
      'Stones: Natural Tourmaline beads'
    ],
    variants: ['Antique Matte Gold'],
    gender: 'Gender-Neutral'
  },
  {
    id: 'sutra-chain-gond',
    name: 'The Sutra Chain (Textured Neck-chain) — Gond Edition',
    price: 28500,
    category: 'Chain',
    artStyle: 'Gond',
    image: '/images/gond_earrings.webp',
    description: 'A gender-neutral textured gold neck chain. Each link is laser-etched with Gond tribal dash patterns, giving a rugged, textured feel that stands out as an everyday statement.',
    heritageStory: {
      origin: 'Central India Highlands, Madhya Pradesh',
      history: 'Gond artists use lines and scales to establish movement in static shapes. This technique is translated onto individual links to catch the light from all angles.',
      characteristics: 'Chiselled hatch-mark links, heavy clasp, brushed rose gold finishes, and geometric repeats.'
    },
    details: [
      'Material: 18kt Rose Gold',
      'Length: 20 inches',
      'Weight: 18.2 grams',
      'Clasp: Heavy signature lobster lock'
    ],
    variants: ['Rose Gold', 'Yellow Gold'],
    gender: 'Gender-Neutral'
  },
  {
    id: 'mudrika-ring-warli',
    name: 'The Mudrika Signet Ring — Warli Edition',
    price: 12400,
    category: 'Ring',
    artStyle: 'Warli',
    image: '/images/warli_hoops.webp',
    description: 'A bold, gender-neutral signet ring featuring the geometric sun symbol of Warli tribal lore. Features a brushed flat face with polished deep engravings.',
    heritageStory: {
      origin: 'Western Maharashtra Coast',
      history: 'The Warli circle represents the sun and the moon, serving as the source of cosmic energy and harvest. Signet rings are historically traditional symbols of identity.',
      characteristics: 'Flat signet face, geometric sun-ray outlines, high contrast polish, and a comfort-fit inner shank.'
    },
    details: [
      'Material: 14kt Matte Gold',
      'Signet face: 14mm diameter',
      'Weight: 7.2 grams',
      'Available sizes: 6 - 12 US'
    ],
    variants: ['Brushed Yellow Gold', 'Sterling Silver base'],
    gender: 'Gender-Neutral'
  },
  {
    id: 'nath-nose-accent-tanjore',
    name: 'The Sutra Nose Accent (Nath) — Tanjore Edition',
    price: 9800,
    category: 'Nose Accent',
    artStyle: 'Tanjore',
    image: '/images/tanjore_bracelet.webp',
    description: 'A delicate nose ornament featuring a clip-on design. Adorned with a miniature Tanjore temple arch design, burnished with pure gold leaf and studded with a tiny pearl.',
    heritageStory: {
      origin: 'Thanjavur, Tamil Nadu',
      history: 'Nose rings or "Naths" are symbols of spiritual aura in classic Indian mythology. This piece combines this concept with the heavy gilding style of Tanjore art.',
      characteristics: 'Teardrop shape, gesso-like gold leaf details, hanging Basra pearl bead, and clip-on flexible hook.'
    },
    details: [
      'Material: 22kt Gold leaf overlay',
      'Stones: Natural Basra Seed Pearl',
      'Weight: 2.8 grams',
      'Fit: Clip-on, non-pierced capability'
    ],
    variants: ['Yellow Gold'],
    gender: 'Women'
  },
  {
    id: 'kantha-choker-gond',
    name: 'The Kantha Statement Choker — Gond Edition',
    price: 48000,
    category: 'Choker',
    artStyle: 'Gond',
    image: '/images/madhubani_necklace.webp',
    description: 'A wide, heavy, gender-neutral neck piece inspired by ancient "Kantha" collars. Features stylized interlocking scales and animal engravings representing Gond forest lore.',
    heritageStory: {
      origin: 'Patangarh, Madhya Pradesh',
      history: 'Kantha chokers represent strength and defense in Vedic lore. They wrap the neck firmly. Gond artists help establish wildlife motif overlays on the gold bands.',
      characteristics: 'Heavy segmented gold plates, detailed scale patterns, adjustable velvet backing cords, and organic contours.'
    },
    details: [
      'Material: 18kt Antique Gold finish',
      'Choker Width: 1.5 inches',
      'Weight: 36.5 grams',
      'Backing: Premium adjustable silk cord'
    ],
    variants: ['Antique Gold'],
    gender: 'Gender-Neutral'
  }
];
