export interface ArtisanSpotlight {
  id: string;
  name: string;
  artStyle: 'Madhubani' | 'Warli' | 'Kalamkari' | 'Gond' | 'Tanjore';
  region: string;
  leadArtisan: string;
  story: string;
  impactFamilies: number;
  image: string;
}

export const artisans: ArtisanSpotlight[] = [
  {
    id: 'mithila-cluster',
    name: 'Mithila Mahila Craft Collective',
    artStyle: 'Madhubani',
    region: 'Madhubani District, Bihar',
    leadArtisan: 'Smt. Shanti Devi (National Awardee)',
    story: 'Based in the heart of Jitwarpur village, this collective of over 120 women artisans collaborates with Gehna. Historically restricted to home walls, their incredible double-line linework and natural color formulations are now translated into our enamel coordinates, securing sustainable monthly wages for their households.',
    impactFamilies: 120,
    image: '/images/artisan_madhubani.webp'
  },
  {
    id: 'warli-tribal-coop',
    name: 'Sahyadri Warli Artisan Guild',
    artStyle: 'Warli',
    region: 'Jawhar Tribal Block, Maharashtra',
    leadArtisan: 'Shri Ramesh Hengadi',
    story: 'This co-operative preserves the ancient Tarpa dance engraving methods, working with younger generations to digitize and trace tribal stick figures. They advise Gehna on ensuring that the sacred geometry of the circle, triangle, and square is represented with correct cultural respect on all cuffs and bangles.',
    impactFamilies: 85,
    image: '/images/artisan_warli.webp'
  },
  {
    id: 'srikalahasti-kalamkari',
    name: 'Dwaraka Kalamkari Society',
    artStyle: 'Kalamkari',
    region: 'Srikalahasti, Andhra Pradesh',
    leadArtisan: 'Sri K. Radhakrishna',
    story: 'Preserving the natural dye hand-painting tradition, this society works with organic indigo, pomegranate skins, and iron molasses. They help our design team map the classic tree-of-life templates and flowing floral borders into delicate gold wire filigree templates.',
    impactFamilies: 150,
    image: '/images/artisan_kalamkari.webp'
  },
  {
    id: 'patangarh-gond-art',
    name: 'Narmada Gond Art Initiative',
    artStyle: 'Gond',
    region: 'Patangarh, Madhya Pradesh',
    leadArtisan: 'Smt. Bhuri Bai',
    story: 'Originating from the dense forests of central India, these Gond artisans map tribal legends and motifs of local animals and birds. Gehna collaborates with them to trace these intricate dots and lines onto our custom-molded jewelry pins and rings.',
    impactFamilies: 60,
    image: '/images/artisan_gond.webp'
  },
  {
    id: 'thanjavur-guild',
    name: 'Sri Chola Tanjore Gesso Guild',
    artStyle: 'Tanjore',
    region: 'Thanjavur, Tamil Nadu',
    leadArtisan: 'Sri V. Baskaran (Master Craftsman)',
    story: 'A guild of traditional woodcarvers and gilders specializing in temple-style miniature relief work. They handle the intricate gesso embossing paste and micro gold-foil layering that is embedded inside our premium locket and bracelet collection.',
    impactFamilies: 45,
    image: '/images/artisan_tanjore.webp'
  }
];
