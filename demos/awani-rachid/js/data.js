'use strict';

// Awani Rachid Initial Dataset — 8 Categories & 22 Fictional Kitchen / Household Appliances (MAD / DH)
window.AwaniRachidData = {
  categories: [
    { id: 'coffee', en: 'Coffee Machines', fr: 'Machines à Café' },
    { id: 'kettles', en: 'Electric Kettles', fr: 'Bouilloires Électriques' },
    { id: 'blenders', en: 'Blenders', fr: 'Blenders & Mixeurs' },
    { id: 'airfryers', en: 'Air Fryers', fr: 'Friteuses sans Huile' },
    { id: 'appliances', en: 'Kitchen Appliances', fr: 'Robots & Cuisson' },
    { id: 'cookware', en: 'Cookware', fr: 'Batterie de Cuisine' },
    { id: 'accessories', en: 'Kitchen Accessories', fr: 'Accessoires Cuisine' },
    { id: 'household', en: 'Household Appliances', fr: 'Petit Électroménager' }
  ],

  products: [
    {
      id: 'ar-01', ref: 'AR-COF-01', cat: 'coffee', art: 'espresso', finish: 'copper',
      name: { en: 'Atlas Barista Pro 15-Bar Espresso Machine', fr: 'Machine Expresso Atlas Barista Pro 15 Bars' },
      price: 1390, originalPrice: 1690, stock: 14, promo: true,
      shortSpec: '15 bar · 1.5 L · Steam Wand',
      desc: {
        en: 'Compact stainless & copper espresso machine with 15-bar Italian pump, milk frothing wand, and removable 1.5 L water tank.',
        fr: 'Machine expresso compacte inox et cuivre avec pompe 15 bars, buse vapeur pour cappuccino et réservoir amovible 1,5 L.'
      },
      specs: [['Pressure / Pression', '15 Bar'], ['Power / Puissance', '1350 W'], ['Tank / Réservoir', '1.5 L'], ['Warranty / Garantie', '2 Years (Demo)']],
      keywords: 'coffee espresso cafe cafetiere machine cappuccino latte barista crema'
    },
    {
      id: 'ar-02', ref: 'AR-COF-02', cat: 'coffee', art: 'drip-coffee', finish: 'charcoal',
      name: { en: 'Tanger Programmable Drip Coffee Maker', fr: 'Cafetière Filtre Programmable Tanger' },
      price: 540, originalPrice: 650, stock: 22, promo: true,
      shortSpec: '1.5 L Glass Carafe · 24h Timer',
      desc: {
        en: 'Brews up to 12 cups with programmable morning timer, anti-drip valve, and keep-warm heating plate.',
        fr: 'Prépare jusqu’à 12 tasses avec minuterie programmable, système anti-goutte et plaque chauffante maintien au chaud.'
      },
      specs: [['Capacity', '1.5 L (12 cups)'], ['Power', '950 W'], ['Carafe', 'Borosilicate Glass'], ['Timer', '24h Digital']],
      keywords: 'coffee cafe cafetiere filtre drip morning matin'
    },
    {
      id: 'ar-03', ref: 'AR-COF-03', cat: 'coffee', art: 'moka', finish: 'steel',
      name: { en: 'Rif Classic 6-Cup Moka Coffee Pot', fr: 'Cafetière Moka Italienne Rif 6 Tasses' },
      price: 230, originalPrice: null, stock: 31, promo: false,
      shortSpec: '6 Cups · Cast Aluminium · Gift Idea',
      desc: {
        en: 'Traditional stovetop moka pot delivering rich aromatic espresso in minutes. Ideal affordable gift for coffee lovers.',
        fr: 'Cafetière moka traditionnelle offrant un café riche et aromatique en quelques minutes. Idée cadeau accessible.'
      },
      specs: [['Capacity', '6 Cups (300 ml)'], ['Material', 'Food-grade Aluminium'], ['Heat Source', 'Gas & Electric'], ['Weight', '540 g']],
      keywords: 'coffee cafe cafetiere moka italian gift cadeau budget inexpensive pas cher'
    },
    {
      id: 'ar-04', ref: 'AR-COF-04', cat: 'coffee', art: 'grinder', finish: 'copper',
      name: { en: 'Casa Conical Burr Coffee Grinder', fr: 'Moulin à Café Conique Casa' },
      price: 460, originalPrice: 520, stock: 16, promo: true,
      shortSpec: '18 Grind Settings · 150 W · Gift Ready',
      desc: {
        en: 'Precision stainless burr grinder with 18 coarseness settings from fine espresso to French press.',
        fr: 'Moulin à meules coniques inox offrant 18 niveaux de mouture, de l’expresso fin au café filtre.'
      },
      specs: [['Bean Hopper', '200 g'], ['Power', '150 W'], ['Grind Steps', '18 Levels'], ['Material', 'Steel & Copper Trim']],
      keywords: 'coffee cafe grinder moulin beans grains gift cadeau'
    },
    {
      id: 'ar-05', ref: 'AR-KET-01', cat: 'kettles', art: 'kettle', finish: 'copper',
      name: { en: 'Safi Temperature-Control Electric Kettle', fr: 'Bouilloire Électrique Thermostat Safi' },
      price: 380, originalPrice: 450, stock: 25, promo: true,
      shortSpec: '1.7 L · 2200 W · Analog Thermometer',
      desc: {
        en: 'Fast-boil 2200 W kettle with built-in temperature dial for green tea, Moroccan mint tea, and pour-over coffee.',
        fr: 'Bouilloire rapide 2200 W avec thermomètre intégré, idéale pour le thé vert, thé à la menthe et infusions.'
      },
      specs: [['Capacity', '1.7 L'], ['Power', '2200 W'], ['Base', '360° Swivel'], ['Safety', 'Auto Shut-Off']],
      keywords: 'kettle bouilloire tea the eau water hot gift cadeau budget'
    },
    {
      id: 'ar-06', ref: 'AR-KET-02', cat: 'kettles', art: 'glass-kettle', finish: 'steel',
      name: { en: 'Noor Borosilicate Glass Kettle 1.8 L', fr: 'Bouilloire en Verre Borosilicate Noor 1,8 L' },
      price: 295, originalPrice: null, stock: 19, promo: false,
      shortSpec: '1.8 L · LED Boil Ring · BPA-Free',
      desc: {
        en: 'Crystal-clear glass body with subtle blue LED illumination and removable limescale filter.',
        fr: 'Corps en verre borosilicate résistant à la chaleur avec anneau LED et filtre anticalcaire amovible.'
      },
      specs: [['Capacity', '1.8 L'], ['Power', '2000 W'], ['Body', 'Borosilicate Glass'], ['Filter', 'Removable Mesh']],
      keywords: 'kettle bouilloire glass verre tea the inexpensive pas cher gift cadeau'
    },
    {
      id: 'ar-07', ref: 'AR-BLD-01', cat: 'blenders', art: 'blender', finish: 'steel',
      name: { en: 'ZestPower 1400W Smoothie & Ice Blender', fr: 'Blender Smoothie & Glace ZestPower 1400W' },
      price: 790, originalPrice: 920, stock: 18, promo: true,
      shortSpec: '1400 W · 1.75 L Glass · 6 Titanium Blades',
      desc: {
        en: 'High-torque motor with 6 stainless blades engineered specifically for velvety smoothies, crushed ice, soups, and nut milks.',
        fr: 'Moteur puissant 1400 W et 6 lames inox conçus spécialement pour les smoothies onctueux, la glace pilée et les veloutés.'
      },
      specs: [['Power', '1400 W'], ['Pitcher', '1.75 L Tempered Glass'], ['Programs', 'Smoothie, Ice, Pulse'], ['Speeds', '5 + Turbo']],
      keywords: 'blender mixeur smoothie smoothies ice glace fruit juice jus soup'
    },
    {
      id: 'ar-08', ref: 'AR-BLD-02', cat: 'blenders', art: 'blender', finish: 'red',
      name: { en: 'Fresco Compact Personal Smoothie Blender', fr: 'Mini Blender Smoothie Individuel Fresco' },
      price: 340, originalPrice: null, stock: 27, promo: false,
      shortSpec: '600 W · 2 Travel Bottles · Quick Blend',
      desc: {
        en: 'Blend fruit smoothies directly into the 600 ml sport bottle and carry it on the go. Great everyday budget blender.',
        fr: 'Mixez vos smoothies directement dans la gourde 600 ml à emporter. Compact, pratique et économique.'
      },
      specs: [['Power', '600 W'], ['Bottles', '2 × 600 ml Tritan'], ['Blades', '4 Stainless Steel'], ['Weight', '1.4 kg']],
      keywords: 'blender mixeur smoothie smoothies portable budget inexpensive pas cher gift cadeau'
    },
    {
      id: 'ar-09', ref: 'AR-BLD-03', cat: 'blenders', art: 'hand-mixer', finish: 'cream',
      name: { en: 'Patissier 500W 5-Speed Hand Mixer', fr: 'Batteur Électrique Patissier 500W 5 Vitesses' },
      price: 280, originalPrice: 330, stock: 20, promo: true,
      shortSpec: '500 W · Beaters & Dough Hooks',
      desc: {
        en: 'Lightweight ergonomic hand mixer with stainless steel whisks and dough hooks for cakes, creams, and batters.',
        fr: 'Batteur léger et ergonomique livré avec fouets et crochets pétrisseurs inox pour gâteaux et crèmes.'
      },
      specs: [['Power', '500 W'], ['Speeds', '5 + Turbo'], ['Accessories', '2 Whisks + 2 Hooks'], ['Cord', '1.2 m']],
      keywords: 'mixer batteur pastry patisserie baking cake inexpensive pas cher gift cadeau'
    },
    {
      id: 'ar-10', ref: 'AR-AIR-01', cat: 'airfryers', art: 'airfryer', finish: 'charcoal',
      name: { en: 'CrispFlow Digital Air Fryer 6.5 L XXL', fr: 'Friteuse sans Huile Digitale CrispFlow 6,5 L XXL' },
      price: 1150, originalPrice: 1390, stock: 11, promo: true,
      shortSpec: '6.5 L Family · 1800 W · 8 Presets',
      desc: {
        en: 'Rapid 360° hot-air circulation prepares crispy fries, roasted chicken, and vegetables with up to 85% less oil.',
        fr: 'Circulation d’air chaud 360° pour des frites croustillantes, volailles et légumes avec très peu d’huile.'
      },
      specs: [['Capacity', '6.5 L (Family)'], ['Power', '1800 W'], ['Temperature', '80°C – 200°C'], ['Basket', 'Dishwasher-safe']],
      keywords: 'air fryer airfryer friteuse sans huile healthy crispy fries frites'
    },
    {
      id: 'ar-11', ref: 'AR-AIR-02', cat: 'airfryers', art: 'airfryer', finish: 'cream',
      name: { en: 'VitaCrisp Compact Air Fryer 4.2 L', fr: 'Friteuse sans Huile Compacte VitaCrisp 4,2 L' },
      price: 780, originalPrice: null, stock: 15, promo: false,
      shortSpec: '4.2 L · 1450 W · Touch Display',
      desc: {
        en: 'Space-saving cream air fryer designed for couples and small kitchens with 6 one-touch cooking modes.',
        fr: 'Format compact crème idéal pour couples et petites cuisines avec 6 programmes tactiles rapides.'
      },
      specs: [['Capacity', '4.2 L'], ['Power', '1450 W'], ['Timer', '60 min Auto-off'], ['Color', 'Warm Cream']],
      keywords: 'air fryer airfryer friteuse compact kitchen cuisine'
    },
    {
      id: 'ar-12', ref: 'AR-APP-01', cat: 'appliances', art: 'stand-mixer', finish: 'red',
      name: { en: 'ChefMaster 1500W Planetary Stand Mixer', fr: 'Robot Pâtissier Planétaire ChefMaster 1500W' },
      price: 1850, originalPrice: 2150, stock: 8, promo: true,
      shortSpec: '6 L Steel Bowl · 1500 W · 6 Speeds',
      desc: {
        en: 'Heavy-duty planetary stand mixer built for Moroccan bread dough (khobz, msemen), brioche, and whipped meringue.',
        fr: 'Robot pétrin robuste à mouvement planétaire idéal pour pains maison, msemen, brioches et pâtisseries.'
      },
      specs: [['Bowl', '6 L Brushed Steel'], ['Motor', '1500 W Copper Core'], ['Attachments', 'Hook, Whisk, Beater'], ['Speeds', '6 + Pulse']],
      keywords: 'stand mixer robot petrin patissier bread pain dough pastry'
    },
    {
      id: 'ar-13', ref: 'AR-APP-02', cat: 'appliances', art: 'oven', finish: 'charcoal',
      name: { en: 'Solis 45L Convection Countertop Oven', fr: 'Four Électrique Chaleur Tournante Solis 45 L' },
      price: 1290, originalPrice: null, stock: 9, promo: false,
      shortSpec: '45 L · 2000 W · Rotisserie & Grill',
      desc: {
        en: 'Spacious 45-liter tabletop convection oven with rotisserie spit, double-glazed door, and 250°C precision thermostat.',
        fr: 'Four posable 45 litres à chaleur tournante avec tournebroche, porte double vitrage et thermostat 250°C.'
      },
      specs: [['Volume', '45 L'], ['Power', '2000 W'], ['Modes', 'Convection, Grill, Rotisserie'], ['Interior', 'Easy-clean Enamel']],
      keywords: 'oven four electric electrique baking grill rotisserie'
    },
    {
      id: 'ar-14', ref: 'AR-APP-03', cat: 'appliances', art: 'induction', finish: 'charcoal',
      name: { en: 'ThermoLine Dual Induction Cooktop', fr: 'Plaque à Induction Double ThermoLine' },
      price: 1490, originalPrice: 1690, stock: 7, promo: true,
      shortSpec: '3500 W Total · Child Lock · Ceramic Glass',
      desc: {
        en: 'Portable dual-zone ceramic induction hob with 9 power steps, pan auto-detection, and 180-minute timer.',
        fr: 'Plaque induction double foyer en verre céramique avec 9 niveaux de puissance et détection de récipient.'
      },
      specs: [['Total Power', '3500 W'], ['Zones', '2 Independent'], ['Surface', 'Black Ceramic'], ['Safety', 'Overheat & Child Lock']],
      keywords: 'induction cooktop plaque cuisson stove rechaud'
    },
    {
      id: 'ar-15', ref: 'AR-APP-04', cat: 'appliances', art: 'processor', finish: 'steel',
      name: { en: 'MultiPrep 1000W Food Processor', fr: 'Robot Multifonction MultiPrep 1000W' },
      price: 940, originalPrice: null, stock: 12, promo: false,
      shortSpec: '2.4 L Bowl · Slice, Grate, Chop, Knead',
      desc: {
        en: 'All-in-one kitchen prep station with reversible slicing/shredding discs, chopping blade, and citrus press.',
        fr: 'Robot culinaire polyvalent avec disques à trancher/râper, lame hachoir inox et presse-agrumes.'
      },
      specs: [['Capacity', '2.4 L'], ['Power', '1000 W'], ['Discs', '3 Stainless Steel'], ['Feed Tube', 'Extra Wide']],
      keywords: 'food processor robot multifonction chop slice grate hachoir'
    },
    {
      id: 'ar-16', ref: 'AR-CKW-01', cat: 'cookware', art: 'pan', finish: 'copper',
      name: { en: 'Aroma Copper-Base Non-Stick Frying Pan 28cm', fr: 'Poêle Antiadhésive Fond Cuivre Aroma 28 cm' },
      price: 310, originalPrice: 370, stock: 29, promo: true,
      shortSpec: '28 cm · PFOA-Free Granite Coating',
      desc: {
        en: 'Even-heat forged frying pan compatible with gas and induction stoves, featuring cool-touch riveted handle.',
        fr: 'Poêle forgée à diffusion homogène compatible gaz et induction avec revêtement antiadhésif sans PFOA.'
      },
      specs: [['Diameter', '28 cm'], ['Compatibility', 'All Hobs + Induction'], ['Coating', '3-Layer Non-Stick'], ['Oven Safe', 'Up to 180°C']],
      keywords: 'pan poele cookware frying non-stick budget inexpensive pas cher'
    },
    {
      id: 'ar-17', ref: 'AR-CKW-02', cat: 'cookware', art: 'casserole', finish: 'emerald',
      name: { en: 'Verde Cast-Iron Enamel Dutch Oven 24cm', fr: 'Cocotte en Fonte Émaillée Verde 24 cm' },
      price: 680, originalPrice: null, stock: 13, promo: false,
      shortSpec: '4.2 L · Cast Iron · Self-Basting Lid',
      desc: {
        en: 'Slow-cooking enameled cast-iron casserole that locks in moisture and transitions smoothly from oven to table.',
        fr: 'Cocotte en fonte émaillée pour mijoter vos plats avec conservation optimale des saveurs, du four à la table.'
      },
      specs: [['Diameter', '24 cm'], ['Volume', '4.2 L'], ['Material', 'Enameled Cast Iron'], ['Weight', '4.3 kg']],
      keywords: 'casserole cocotte dutch oven cookware cast iron fonte'
    },
    {
      id: 'ar-18', ref: 'AR-CKW-03', cat: 'cookware', art: 'stock', finish: 'steel',
      name: { en: 'ProChef 3-Piece Stainless Saucepan Set', fr: 'Set 3 Casseroles Inox 18/10 ProChef' },
      price: 590, originalPrice: 690, stock: 17, promo: true,
      shortSpec: '16 / 18 / 20 cm · Encapsulated Base',
      desc: {
        en: 'Mirror-polished 18/10 stainless steel saucepans with interior measurement marks and tempered glass lids.',
        fr: 'Casseroles en acier inoxydable 18/10 avec graduations internes et couvercles en verre trempé.'
      },
      specs: [['Sizes', '16, 18, 20 cm'], ['Steel Grade', '18/10 Stainless'], ['Base', 'Tri-ply Induction'], ['Lids', 'Included']],
      keywords: 'saucepan casserole cookware stainless steel inox set'
    },
    {
      id: 'ar-19', ref: 'AR-ACC-01', cat: 'accessories', art: 'knife-set', finish: 'charcoal',
      name: { en: 'ChefBlock 6-Piece Stainless Knife Set', fr: 'Bloc 6 Couteaux de Cuisine Inox ChefBlock' },
      price: 420, originalPrice: 490, stock: 21, promo: true,
      shortSpec: '5 Knives + Acacia Wood Block · Gift Idea',
      desc: {
        en: 'Precision-forged chef, santoku, bread, utility, and paring knives housed in a warm acacia wood counter block.',
        fr: 'Couteaux forgés (chef, santoku, pain, universel, office) rangés dans un élégant bloc en bois d’acacia.'
      },
      specs: [['Pieces', '5 Knives + Wood Block'], ['Blades', 'High-Carbon Steel'], ['Handles', 'Ergonomic Matte'], ['Gift Box', 'Included']],
      keywords: 'knife couteau knives block accessories gift cadeau under 500'
    },
    {
      id: 'ar-20', ref: 'AR-ACC-02', cat: 'accessories', art: 'utensils', finish: 'cream',
      name: { en: 'Nordic 7-Piece Silicone & Wood Utensil Set', fr: 'Set 7 Ustensiles Silicone & Bois Nordic' },
      price: 195, originalPrice: null, stock: 38, promo: false,
      shortSpec: 'Heat-Resistant 230°C · Counter Holder',
      desc: {
        en: 'Scratch-free silicone spatulas, ladle, whisk, and tongs with beechwood handles and ceramic counter caddy.',
        fr: 'Spatules, louche, fouet et pince en silicone anti-rayures avec manches bois et pot de rangement.'
      },
      specs: [['Pieces', '6 Utensils + Holder'], ['Heat Rating', '230°C'], ['Material', 'Food Silicone & Beech'], ['Dishwasher', 'Hand Wash']],
      keywords: 'utensils ustensiles silicone spatula accessories budget inexpensive pas cher gift cadeau'
    },
    {
      id: 'ar-21', ref: 'AR-HSH-01', cat: 'household', art: 'vacuum', finish: 'charcoal',
      name: { en: 'CleanBot Smart Robotic Vacuum & Mop', fr: 'Aspirateur Robot Laveur CleanBot' },
      price: 2290, originalPrice: 2590, stock: 6, promo: true,
      shortSpec: '2800 Pa · 120 min Battery · Auto-Dock',
      desc: {
        en: 'Slim robotic floor cleaner with anti-drop sensors, HEPA filtration, and scheduled quiet daily cleaning.',
        fr: 'Robot aspirateur laveur ultra-fin avec capteurs anti-chute, filtre HEPA et retour automatique à la base.'
      },
      specs: [['Suction', '2800 Pa'], ['Runtime', '120 minutes'], ['Filter', 'Washable HEPA'], ['Noise', '58 dB']],
      keywords: 'vacuum aspirateur robot household maison clean menage'
    },
    {
      id: 'ar-22', ref: 'AR-HSH-02', cat: 'household', art: 'iron', finish: 'cobalt',
      name: { en: 'VapoGlide 2600W Ceramic Steam Iron', fr: 'Fer à Repasser Vapeur VapoGlide 2600W' },
      price: 360, originalPrice: null, stock: 24, promo: false,
      shortSpec: '2600 W · 180g/min Boost · Anti-Calc',
      desc: {
        en: 'Effortless ceramic soleplate with vertical steaming mode for jackets, drapes, and crisp everyday shirts.',
        fr: 'Semelle céramique glisse fluide avec défroissage vertical et système anti-calcaire intégré.'
      },
      specs: [['Power', '2600 W'], ['Steam Boost', '180 g/min'], ['Tank', '320 ml'], ['Auto-Off', 'Yes']],
      keywords: 'iron fer repasser steam vapeur household maison budget inexpensive gift cadeau'
    }
  ],

  sampleOrders: [
    {
      id: 'AR-DEMO-1001',
      date: '2026-12-08',
      customer: 'Salma Berrada',
      city: 'Tangier',
      phone: '0600-000101 (Demo)',
      status: 'delivered',
      total: 1770,
      items: [
        { id: 'ar-01', ref: 'AR-COF-01', name: 'Atlas Barista Pro 15-Bar Espresso Machine', qty: 1, price: 1390 },
        { id: 'ar-05', ref: 'AR-KET-01', name: 'Safi Temperature-Control Electric Kettle', qty: 1, price: 380 }
      ]
    },
    {
      id: 'AR-DEMO-1002',
      date: '2026-12-10',
      customer: 'Youssef El Idrissi',
      city: 'Casablanca',
      phone: '0600-000102 (Demo)',
      status: 'confirmed',
      total: 1940,
      items: [
        { id: 'ar-10', ref: 'AR-AIR-01', name: 'CrispFlow Digital Air Fryer 6.5 L XXL', qty: 1, price: 1150 },
        { id: 'ar-07', ref: 'AR-BLD-01', name: 'ZestPower 1400W Smoothie & Ice Blender', qty: 1, price: 790 }
      ]
    },
    {
      id: 'AR-DEMO-1003',
      date: '2026-12-11',
      customer: 'Khadija Tazi',
      city: 'Rabat',
      phone: '0600-000103 (Demo)',
      status: 'pending',
      total: 615,
      items: [
        { id: 'ar-19', ref: 'AR-ACC-01', name: 'ChefBlock 6-Piece Stainless Knife Set', qty: 1, price: 420 },
        { id: 'ar-20', ref: 'AR-ACC-02', name: 'Nordic 7-Piece Silicone & Wood Utensil Set', qty: 1, price: 195 }
      ]
    }
  ]
};
