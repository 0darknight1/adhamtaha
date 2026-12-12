'use strict';

// Awani Wlad Lhaj Initial Dataset — 8 Categories & 22 Moroccan Cookware / Utensils / Tableware Products
window.AwaniWladLhajData = {
  colorSwatches: {
    clay: { hex: '#B95733', en: 'Terracotta Clay', fr: 'Terre cuite' },
    copper: { hex: '#C97B4B', en: 'Hammered Copper', fr: 'Cuivre martelé' },
    emerald: { hex: '#1D5445', en: 'Emerald Glaze', fr: 'Émail émeraude' },
    steel: { hex: '#A8ADB5', en: 'Brushed Steel', fr: 'Inox brossé' },
    gold: { hex: '#D4A138', en: 'Antique Gold', fr: 'Or antique' },
    charcoal: { hex: '#2B2D33', en: 'Matte Cast Iron', fr: 'Fonte mate' },
    cream: { hex: '#E5DCCB', en: 'Ivory Ceramic', fr: 'Céramique ivoire' }
  },

  categories: [
    { id: 'tagines', en: 'Tagines', fr: 'Tajines' },
    { id: 'pots', en: 'Cooking Pots', fr: 'Marmites & Cocottes' },
    { id: 'steel', en: 'Stainless Steel Cookware', fr: 'Inox & Autocuiseurs' },
    { id: 'traditional', en: 'Traditional Moroccan Cookware', fr: 'Artisanat Culinaire' },
    { id: 'utensils', en: 'Kitchen Utensils', fr: 'Ustensiles de Cuisine' },
    { id: 'tableware', en: 'Tableware & Tea', fr: 'Arts de la Table & Thé' },
    { id: 'accessories', en: 'Kitchen Accessories', fr: 'Accessoires Cuisine' },
    { id: 'household', en: 'Household Products', fr: 'Maison & Service' }
  ],

  products: [
    {
      id: 'wl-01', ref: 'WL-TAG-01', cat: 'tagines', art: 'tagine',
      name: { en: 'Safi Artisan Glazed Clay Tagine', fr: 'Tajine de Safi en Terre Cuite Émaillée' },
      basePrice: 190, stock: 24,
      sizes: [{ label: '24 cm', add: 0 }, { label: '28 cm', add: 45 }, { label: '32 cm', add: 90 }],
      colors: ['clay', 'emerald', 'copper'],
      desc: {
        en: 'Hand-thrown Moroccan clay tagine from Safi workshops, retaining aromatic steam for slow-cooked family meals.',
        fr: 'Tajine artisanal de Safi en terre cuite émaillée, idéal pour une cuisson douce et parfumée.'
      }
    },
    {
      id: 'wl-02', ref: 'WL-TAG-02', cat: 'tagines', art: 'tagine',
      name: { en: 'Fez Royal Hand-Painted Serving Tagine', fr: 'Tajine de Service Peint à la Main de Fès' },
      basePrice: 260, stock: 18,
      sizes: [{ label: '26 cm', add: 0 }, { label: '30 cm', add: 60 }, { label: '34 cm', add: 110 }],
      colors: ['emerald', 'gold', 'cream'],
      desc: {
        en: 'Ornate Fez ceramic serving tagine designed to keep dishes warm at festive family gatherings.',
        fr: 'Tajine de présentation en céramique de Fès aux motifs traditionnels pour vos réceptions.'
      }
    },
    {
      id: 'wl-03', ref: 'WL-TAG-03', cat: 'tagines', art: 'tagine',
      name: { en: 'Atlas Cast-Iron Induction Tagine', fr: 'Tajine en Fonte Émaillée Induction Atlas' },
      basePrice: 440, stock: 14,
      sizes: [{ label: '26 cm', add: 0 }, { label: '30 cm', add: 75 }],
      colors: ['charcoal', 'emerald', 'copper'],
      desc: {
        en: 'Heavy cast-iron base paired with conical lid, compatible with gas, electric, and induction cooktops.',
        fr: 'Base en fonte épaisse compatible gaz et induction avec couvercle conique haute rétention.'
      }
    },
    {
      id: 'wl-04', ref: 'WL-TRD-01', cat: 'traditional', art: 'couscoussier',
      name: { en: 'Marrakech Hammered Copper Couscoussier', fr: 'Couscoussier en Cuivre Martelé Marrakech' },
      basePrice: 640, stock: 12,
      sizes: [{ label: '6 L', add: 0 }, { label: '9 L', add: 120 }, { label: '12 L', add: 220 }],
      colors: ['copper', 'steel', 'gold'],
      desc: {
        en: 'Two-tier Moroccan couscous steamer with tin-lined interior and reinforced side handles.',
        fr: 'Couscoussier traditionnel à deux étages avec finition martelée et poignées renforcées.'
      }
    },
    {
      id: 'wl-05', ref: 'WL-TRD-02', cat: 'traditional', art: 'berrad',
      name: { en: 'Tangier Engraved Brass Teapot & Tray Set (Berrad)', fr: 'Service à Thé Marocain Berrad & Plateau Gravé' },
      basePrice: 380, stock: 20,
      sizes: [{ label: 'Medium (6 cups)', add: 0 }, { label: 'Large (10 cups)', add: 85 }],
      colors: ['gold', 'steel', 'copper'],
      desc: {
        en: 'Classic Moroccan berrad teapot accompanied by an engraved round serving tray and matching tea glasses.',
        fr: 'Berrad traditionnel accompagné de son plateau gravé et verres assortis pour le thé à la menthe.'
      }
    },
    {
      id: 'wl-06', ref: 'WL-TRD-03', cat: 'traditional', art: 'platter',
      name: { en: 'Andalusian Hammered Copper Serving Platter', fr: 'Grand Plat de Service Cuivre Martelé Andalou' },
      basePrice: 290, stock: 19,
      sizes: [{ label: '35 cm', add: 0 }, { label: '45 cm', add: 90 }, { label: '55 cm', add: 170 }],
      colors: ['copper', 'gold', 'steel'],
      desc: {
        en: 'Generous round hammered serving tray for couscous, pastilla, or Moroccan pastries.',
        fr: 'Grand plat rond martelé pour présenter couscous, pastilla ou pâtisseries marocaines.'
      }
    },
    {
      id: 'wl-07', ref: 'WL-POT-01', cat: 'pots', art: 'casserole',
      name: { en: 'Olive Enameled Cast-Iron Dutch Oven', fr: 'Cocotte en Fonte Émaillée Olive' },
      basePrice: 430, stock: 16,
      sizes: [{ label: '22 cm', add: 0 }, { label: '26 cm', add: 80 }, { label: '30 cm', add: 150 }],
      colors: ['emerald', 'charcoal', 'copper'],
      desc: {
        en: 'Thick-walled cast-iron pot for slow stews, harira, and oven roasts with self-basting lid.',
        fr: 'Cocotte en fonte épaisse idéale pour harira, mijotés et cuissons au four.'
      }
    },
    {
      id: 'wl-08', ref: 'WL-POT-02', cat: 'pots', art: 'stock',
      name: { en: 'Heritage Heavy Copper-Finish Stockpot', fr: 'Marmite Haute Finition Cuivrée Héritage' },
      basePrice: 350, stock: 22,
      sizes: [{ label: '20 cm (4 L)', add: 0 }, { label: '24 cm (6.5 L)', add: 70 }, { label: '28 cm (9 L)', add: 140 }],
      colors: ['copper', 'steel', 'emerald'],
      desc: {
        en: 'Deep stockpot engineered for soups, broths, and family cooking with riveted heat-safe handles.',
        fr: 'Marmite haute pour soupes, bouillons et plats familiaux avec poignées rivetées solides.'
      }
    },
    {
      id: 'wl-09', ref: 'WL-POT-03', cat: 'pots', art: 'casserole',
      name: { en: 'Rif Granite Low Braising Pot (Tanjia Style)', fr: 'Faitout Bas Revêtement Granit Rif' },
      basePrice: 280, stock: 26,
      sizes: [{ label: '24 cm', add: 0 }, { label: '28 cm', add: 55 }, { label: '32 cm', add: 105 }],
      colors: ['charcoal', 'cream', 'emerald'],
      desc: {
        en: 'Wide non-stick granite braiser perfect for searing meats and reducing rich Moroccan sauces.',
        fr: 'Faitout large antiadhésif granit idéal pour saisir les viandes et mijoter vos sauces.'
      }
    },
    {
      id: 'wl-10', ref: 'WL-STL-01', cat: 'steel', art: 'pressure-cooker',
      name: { en: 'MaghrebPro 18/10 Stainless Pressure Cooker', fr: 'Cocotte-Minute Inox 18/10 MaghrebPro' },
      basePrice: 580, stock: 15,
      sizes: [{ label: '6 L', add: 0 }, { label: '8 L', add: 110 }, { label: '10 L', add: 195 }],
      colors: ['steel', 'charcoal'],
      desc: {
        en: 'Triple-safety valve stainless steel pressure cooker cutting legume and meat cooking time by 60%.',
        fr: 'Autocuiseur inox 18/10 triple sécurité réduisant de 60 % le temps de cuisson des viandes et légumineuses.'
      }
    },
    {
      id: 'wl-11', ref: 'WL-STL-02', cat: 'steel', art: 'couscoussier',
      name: { en: 'ChefInox 18/10 Stainless Steamer Couscoussier', fr: 'Couscoussier Vapeur Inox 18/10 ChefInox' },
      basePrice: 460, stock: 19,
      sizes: [{ label: '6 L', add: 0 }, { label: '8 L', add: 85 }, { label: '11 L', add: 165 }],
      colors: ['steel', 'copper'],
      desc: {
        en: 'Mirror-finish stainless steamer pot with encapsulated induction bottom and glass lid.',
        fr: 'Couscoussier inox brillant à fond thermo-diffuseur induction et couvercle ajusté.'
      }
    },
    {
      id: 'wl-12', ref: 'WL-STL-03', cat: 'steel', art: 'stock',
      name: { en: 'RoyalInox 5-Piece Stainless Cookware Battery', fr: 'Batterie de Cuisine 5 Pièces Inox RoyalInox' },
      basePrice: 890, stock: 10,
      sizes: [{ label: 'Standard Set', add: 0 }, { label: 'Family XL Set', add: 240 }],
      colors: ['steel', 'gold'],
      desc: {
        en: 'Complete stainless cooking set covering daily sauces, pasta, soups, and stews on any stovetop.',
        fr: 'Batterie complète en inox robuste couvrant toutes les préparations du quotidien.'
      }
    },
    {
      id: 'wl-13', ref: 'WL-STL-04', cat: 'steel', art: 'pan',
      name: { en: 'Atlas Tri-Ply Stainless Skillet Pan', fr: 'Poêle Inox Tri-Couches Atlas' },
      basePrice: 240, stock: 28,
      sizes: [{ label: '22 cm', add: 0 }, { label: '26 cm', add: 45 }, { label: '30 cm', add: 90 }],
      colors: ['steel', 'copper', 'charcoal'],
      desc: {
        en: 'Professional-grade frying pan offering even browning and oven-safe stainless handle.',
        fr: 'Poêle inox professionnelle offrant une saisie homogène et poignée compatible four.'
      }
    },
    {
      id: 'wl-14', ref: 'WL-UTN-01', cat: 'utensils', art: 'utensils',
      name: { en: 'Wlad Lhaj 6-Piece Stainless & Wood Utensil Set', fr: 'Set 6 Ustensiles Inox & Bois Wlad Lhaj' },
      basePrice: 175, stock: 34,
      sizes: [{ label: '6 Pieces', add: 0 }, { label: '10 Pieces', add: 80 }],
      colors: ['copper', 'steel', 'emerald'],
      desc: {
        en: 'Complete ladle, skimmer, slotted spoon, pasta server, and spatula set with matching counter stand.',
        fr: 'Louche, écumoire, cuillère et spatules avec pot de rangement assorti pour le plan de travail.'
      }
    },
    {
      id: 'wl-15', ref: 'WL-UTN-02', cat: 'utensils', art: 'knife-set',
      name: { en: 'Artisan Forged Kitchen Knife Block', fr: 'Bloc Couteaux de Cuisine Forgés Artisan' },
      basePrice: 340, stock: 17,
      sizes: [{ label: '5 Knives', add: 0 }, { label: '7 Knives', add: 110 }],
      colors: ['charcoal', 'copper', 'steel'],
      desc: {
        en: 'Balanced stainless blades for precise vegetable dicing, carving, and bread slicing.',
        fr: 'Lames inox équilibrées pour découper légumes, viandes et pains avec précision.'
      }
    },
    {
      id: 'wl-16', ref: 'WL-UTN-03', cat: 'utensils', art: 'wood-board',
      name: { en: 'Taza Olive Wood Cutting Board & Spice Mortar', fr: 'Planche Bois d’Olivier & Mortier à Épices Taza' },
      basePrice: 220, stock: 25,
      sizes: [{ label: 'Medium (32 cm)', add: 0 }, { label: 'Large (42 cm)', add: 65 }],
      colors: ['clay', 'copper'],
      desc: {
        en: 'Naturally grained Moroccan olive wood carving board paired with a solid spice mortar and pestle.',
        fr: 'Planche à découper en bois d’olivier naturel accompagnée de son mortier traditionnel à épices.'
      }
    },
    {
      id: 'wl-17', ref: 'WL-TBL-01', cat: 'tableware', art: 'tableware',
      name: { en: 'Zellige 18-Piece Ceramic Dinnerware Set', fr: 'Service de Table 18 Pièces Céramique Zellige' },
      basePrice: 540, stock: 13,
      sizes: [{ label: '6 Guests (18 pcs)', add: 0 }, { label: '12 Guests (36 pcs)', add: 420 }],
      colors: ['emerald', 'cream', 'gold'],
      desc: {
        en: 'Glazed dinner plates, soup bowls, and dessert plates inspired by classic Moroccan geometric rims.',
        fr: 'Assiettes plates, creuses et dessert en céramique émaillée aux bordures géométriques raffinées.'
      }
    },
    {
      id: 'wl-18', ref: 'WL-TBL-02', cat: 'tableware', art: 'berrad',
      name: { en: 'Meknes Luxury Tea Ceremony Set (12 Glasses)', fr: 'Coffret Cérémonie du Thé Meknès (12 Verres)' },
      basePrice: 490, stock: 11,
      sizes: [{ label: 'Standard Tray', add: 0 }, { label: 'Grand Royal Tray', add: 130 }],
      colors: ['gold', 'copper', 'steel'],
      desc: {
        en: 'Complete hospitality tea set featuring teapot, sugar/mint caddies, tray, and gilded tea glasses.',
        fr: 'Coffret complet d’accueil incluant berrad, boîtes à sucre/thé, plateau et verres dorés.'
      }
    },
    {
      id: 'wl-19', ref: 'WL-ACC-01', cat: 'accessories', art: 'moka',
      name: { en: 'Medina Stovetop Espresso & Spice Pot', fr: 'Cafetière Italienne de Table Médina' },
      basePrice: 185, stock: 30,
      sizes: [{ label: '3 Cups', add: 0 }, { label: '6 Cups', add: 45 }, { label: '9 Cups', add: 85 }],
      colors: ['steel', 'copper', 'charcoal'],
      desc: {
        en: 'Durable octagonal stovetop coffee maker with cool-touch ergonomic handle.',
        fr: 'Cafetière octogonale robuste à poignée isolante pour un café riche sur plaque ou gaz.'
      }
    },
    {
      id: 'wl-20', ref: 'WL-ACC-02', cat: 'accessories', art: 'kettle',
      name: { en: 'Riad Whistling Stovetop Copper Kettle', fr: 'Bouilloire Sifflante Cuivrée Riad' },
      basePrice: 270, stock: 21,
      sizes: [{ label: '2.0 L', add: 0 }, { label: '3.0 L', add: 55 }],
      colors: ['copper', 'emerald', 'steel'],
      desc: {
        en: 'Classic whistling kettle with flip-up spout and heat-diffusing base for quick boiling.',
        fr: 'Bouilloire sifflante traditionnelle à bec basculant et fond diffuseur rapide.'
      }
    },
    {
      id: 'wl-21', ref: 'WL-HSH-01', cat: 'household', art: 'platter',
      name: { en: 'Hospitality 3-Piece Nested Serving Trays', fr: 'Lot 3 Plateaux de Service Gigognes' },
      basePrice: 320, stock: 19,
      sizes: [{ label: 'Round Set', add: 0 }, { label: 'Oval Set', add: 40 }],
      colors: ['gold', 'copper', 'emerald'],
      desc: {
        en: 'Three graduated decorative serving trays for tea, coffee, pastries, and dining presentation.',
        fr: 'Trois plateaux coordonnés pour le service du thé, du café et des pâtisseries.'
      }
    },
    {
      id: 'wl-22', ref: 'WL-HSH-02', cat: 'household', art: 'tableware',
      name: { en: 'Family Ceramic Soup Tureen & 6 Bowls (Harira)', fr: 'Soupière Familiale Harira & 6 Bols Céramique' },
      basePrice: 360, stock: 16,
      sizes: [{ label: '6 Bowls Set', add: 0 }, { label: '8 Bowls Set', add: 70 }],
      colors: ['cream', 'emerald', 'clay'],
      desc: {
        en: 'Artisan ceramic harira tureen with fitted lid, ladle notch, and matching serving bowls.',
        fr: 'Soupière en céramique artisanale avec couvercle et bols assortis pour la harira.'
      }
    }
  ],

  sampleOrders: [
    {
      orderNumber: 'DEMO-00001',
      date: '2026-12-09',
      customer: 'Rachida Benkiran',
      city: 'Tangier',
      note: 'Livraison après 17h (Démo)',
      status: 'delivered',
      discountTotal: 156,
      subtotal: 780,
      total: 624,
      items: [
        { id: 'wl-01', ref: 'WL-TAG-01-28', art: 'tagine', color: 'clay', name: 'Safi Artisan Glazed Clay Tagine', variant: '28 cm · Terracotta Clay', qty: 2, originalPrice: 235, unitPrice: 188, discountPct: 20 },
        { id: 'wl-05', ref: 'WL-TRD-02-M', art: 'berrad', color: 'gold', name: 'Tangier Engraved Brass Teapot & Tray Set (Berrad)', variant: 'Medium (6 cups) · Antique Gold', qty: 1, originalPrice: 310, unitPrice: 248, discountPct: 20 }
      ]
    },
    {
      orderNumber: 'DEMO-00002',
      date: '2026-12-11',
      customer: 'Omar El Fassi',
      city: 'Tetouan',
      note: 'Commande invité WhatsApp (Démo)',
      status: 'confirmed',
      discountTotal: 128,
      subtotal: 640,
      total: 512,
      items: [
        { id: 'wl-04', ref: 'WL-TRD-01-6L', art: 'couscoussier', color: 'copper', name: 'Marrakech Hammered Copper Couscoussier', variant: '6 L · Hammered Copper', qty: 1, originalPrice: 640, unitPrice: 512, discountPct: 20 }
      ]
    }
  ]
};
