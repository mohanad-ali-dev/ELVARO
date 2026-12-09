import { assetUrl } from '../utils/assets.js'

const colors = {
  obsidian: { key: 'obsidian', name: 'Obsidian', hex: '#1C1C1B' },
  ivory: { key: 'ivory', name: 'Ivory', hex: '#F1EBDD' },
  oat: { key: 'oat', name: 'Oat', hex: '#C9B7A2' },
  natural: { key: 'natural', name: 'Natural', hex: '#E3D8C5' },
  indigo: { key: 'indigo', name: 'Indigo', hex: '#304254' },
  champagne: { key: 'champagne', name: 'Champagne', hex: '#D8C2A3' },
  espresso: { key: 'espresso', name: 'Deep Espresso', hex: '#493B32' },
}

export const colorOptions = Object.values(colors)
export const clothingSizes = ['XS', 'S', 'M', 'L', 'XL']
export const accessorySizes = ['One Size']
export const catalogueNote =
  'Catalogue note: colour names, compositions and construction details are demonstration content for this frontend project. They are not verified manufacturing specifications.'

export const products = [
  {
    id: 'p01',
    slug: 'structured-blazer',
    name: 'Structured Blazer',
    price: 189,
    collectionId: 'the-atelier',
    category: 'Tailoring',
    shortDescription:
      'A single-breasted blazer with a clean shoulder and a softly suppressed waist.',
    description:
      'The Structured Blazer is built around a precise shoulder and a restrained silhouette. A single-button closure, notched lapel and flap pockets keep the line uncluttered, while the longer body lends it a composed, editorial proportion.\n\nWorn over tailoring or thrown over a tee, it brings instant architecture to the everyday. The finish is deliberately understated — quiet enough to wear often, considered enough to feel exceptional.',
    details: [
      'Single-button front closure',
      'Notched lapel with pick-stitch detail',
      'Flap front pockets and a welt chest pocket',
      'Fully lined, with one interior pocket',
      'Four-button cuffs and a single back vent',
    ],
    composition: 'Wool-blend suiting shell. Viscose lining.',
    care: 'Dry clean only. Store on a shaped hanger.',
    colors: [colors.obsidian],
    sizes: clothingSizes,
    image: '/images/products/atelier/the-atelier-structured-blazer.jpg',
    imageAlt: 'A black single-breasted structured blazer photographed on an ivory background',
    gallery: [
      {
        src: '/images/products/atelier/the-atelier-structured-blazer.jpg',
        alt: 'Front view of the black Structured Blazer',
      },
      {
        src: '/images/textures/details/detail-blazer-buttons-and-lapel.jpg',
        alt: 'Close view of the blazer lapel, buttons and pick stitching',
      },
      {
        src: '/images/campaigns/editorial/campaign-editorial-black-suit-limestone-arch.jpg',
        alt: 'The black blazer worn with trousers in a limestone archway',
      },
    ],
    featured: true,
    isNew: true,
    order: 1,
    relatedProductIds: ['p03', 'p02', 'p11'],
  },
  {
    id: 'p02',
    slug: 'tailored-wide-leg-trousers',
    name: 'Tailored Wide-Leg Trousers',
    price: 119,
    collectionId: 'the-atelier',
    category: 'Tailoring',
    shortDescription: 'High-rise trousers with a pleated front and a fluid, wide leg.',
    description:
      'Cut to fall in a long, unbroken line, the Tailored Wide-Leg Trousers bring ease to formal dressing. A high rise and single front pleat create structure at the waist before the leg opens into a clean, sweeping width.\n\nThe silhouette is generous but controlled — equally at home with the Structured Blazer or a simple knit. Pressed creases and a concealed closure complete the tailored finish.',
    details: [
      'High-rise waist with belt loops',
      'Single front pleat',
      'Wide, full-length leg with pressed crease',
      'Hook-and-bar closure with zip fly',
      'Side seam pockets and back welt pockets',
    ],
    composition: 'Wool-blend suiting with lining to the knee.',
    care: 'Dry clean only. Press on the reverse.',
    colors: [colors.obsidian],
    sizes: clothingSizes,
    image: '/images/products/atelier/the-atelier-tailored-wide-leg-trousers.jpg',
    imageAlt: 'Black tailored wide-leg trousers with a pleated front on an ivory background',
    gallery: [
      {
        src: '/images/products/atelier/the-atelier-tailored-wide-leg-trousers.jpg',
        alt: 'Front view of the black Tailored Wide-Leg Trousers',
      },
      {
        src: '/images/textures/details/detail-tailoring-craftsmanship.jpg',
        alt: 'Close detail of tailoring construction and cloth',
      },
      {
        src: '/images/campaigns/editorial/campaign-editorial-black-tailoring-stone-arch.jpg',
        alt: 'Wide-leg black trousers styled with an open blazer',
      },
    ],
    featured: false,
    isNew: false,
    order: 2,
    relatedProductIds: ['p01', 'p03', 'p04'],
  },
  {
    id: 'p03',
    slug: 'double-breasted-vest',
    name: 'Double-Breasted Vest',
    price: 99,
    collectionId: 'the-atelier',
    category: 'Tailoring',
    shortDescription: 'A double-breasted vest with a sharp V-neck and a defined waist.',
    description:
      'The Double-Breasted Vest distils tailoring into its most essential form. A deep V-neck, six-button front and gently shaped waist create a precise, layered line that works as a standalone piece or beneath a jacket.\n\nWear it buttoned with wide-leg trousers for a modern three-piece attitude, or open over a shirt for a softer interpretation of structure.',
    details: [
      'Double-breasted six-button front',
      'Deep V-neckline',
      'Two welt pockets at the waist',
      'Adjustable back strap',
      'Fully lined',
    ],
    composition: 'Wool-blend suiting shell. Viscose lining.',
    care: 'Dry clean only. Store flat or on a shaped hanger.',
    colors: [colors.obsidian],
    sizes: clothingSizes,
    image: '/images/products/atelier/the-atelier-double-breasted-vest.jpg',
    imageAlt: 'A black double-breasted tailored vest on an ivory background',
    gallery: [
      {
        src: '/images/products/atelier/the-atelier-double-breasted-vest.jpg',
        alt: 'Front view of the Double-Breasted Vest',
      },
      {
        src: '/images/textures/fabrics/texture-premium-wool-black.jpg',
        alt: 'Close detail of black wool suiting cloth',
      },
      {
        src: '/images/campaigns/editorial/campaign-movement-tailoring.jpg',
        alt: 'A model in black tailoring moving through a pale corridor',
      },
    ],
    featured: false,
    isNew: false,
    order: 3,
    relatedProductIds: ['p01', 'p02', 'p11'],
  },
  {
    id: 'p04',
    slug: 'relaxed-tailored-shirt',
    name: 'Relaxed Tailored Shirt',
    price: 89,
    collectionId: 'the-atelier',
    category: 'Shirts',
    shortDescription: 'An ivory shirt with a relaxed cut and the crispness of classic tailoring.',
    description:
      'The Relaxed Tailored Shirt softens the language of formal shirting. Cut with room through the body and sleeve, it retains a point collar, patch pocket and curved hem — details that keep it precise rather than casual.\n\nIn warm ivory, it is a quiet foundation for tailoring, denim or layered knitwear. Tuck it, leave it loose, or wear it open over a tee.',
    details: [
      'Relaxed fit through body and sleeve',
      'Point collar and button front',
      'Single chest patch pocket',
      'Curved hem with side splits',
      'Long sleeve with buttoned cuff',
    ],
    composition: 'Cotton poplin.',
    care: 'Machine wash cold. Line dry and press while slightly damp.',
    colors: [colors.ivory],
    sizes: clothingSizes,
    image: '/images/products/everyday-form/everyday-form-relaxed-tailored-shirt.jpg',
    imageAlt: 'An ivory relaxed tailored shirt with a point collar on an ivory background',
    gallery: [
      {
        src: '/images/products/everyday-form/everyday-form-relaxed-tailored-shirt.jpg',
        alt: 'Front view of the ivory Relaxed Tailored Shirt',
      },
      {
        src: '/images/textures/fabrics/texture-natural-linen-ivory.jpg',
        alt: 'Close detail of pale natural cloth',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-lifestyle-ivory-tailoring-interior.jpg',
        alt: 'Ivory tailoring worn in a softly lit interior',
      },
    ],
    featured: false,
    isNew: false,
    order: 4,
    relatedProductIds: ['p02', 'p01', 'p07'],
  },
  {
    id: 'p05',
    slug: 'premium-cotton-tee',
    name: 'Premium Cotton Tee',
    price: 39,
    collectionId: 'everyday-form',
    category: 'T-Shirts',
    shortDescription: 'A midweight cotton tee with a clean crew neck and an easy, classic fit.',
    description:
      'The Premium Cotton Tee is an exercise in proportion. Midweight jersey holds its shape, the ribbed crew neck sits close without pulling, and the body is cut straight for a clean line through the shoulder and hem.\n\nIt is the piece that anchors everything else — under a blazer, with wide-leg trousers, or on its own with denim. A wardrobe staple, considered.',
    details: [
      'Classic fit with a straight body',
      'Ribbed crew neckline',
      'Short sleeve with a clean finish',
      'Straight hem',
      'Midweight cotton jersey',
    ],
    composition: '100% cotton jersey.',
    care: 'Machine wash cold. Do not bleach. Line dry.',
    colors: [colors.ivory],
    sizes: clothingSizes,
    image: '/images/products/everyday-form/everyday-form-premium-cotton-tee.jpg',
    imageAlt: 'A plain ivory premium cotton T-shirt on an ivory background',
    gallery: [
      {
        src: '/images/products/everyday-form/everyday-form-premium-cotton-tee.jpg',
        alt: 'Front view of the Premium Cotton Tee',
      },
      {
        src: '/images/campaigns/lifestyle/styling-refined-wardrobe-flatlay.jpg',
        alt: 'A flatlay of an ivory shirt and black trousers',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-quiet-moment.jpg',
        alt: 'A quiet editorial moment in an ivory interior',
      },
    ],
    featured: true,
    isNew: false,
    order: 5,
    relatedProductIds: ['p08', 'p06', 'p07'],
  },
  {
    id: 'p06',
    slug: 'cashmere-blend-sweater',
    name: 'Cashmere Blend Sweater',
    price: 129,
    collectionId: 'everyday-form',
    category: 'Knitwear',
    shortDescription: 'A relaxed cashmere-blend crew neck in a soft oat tone.',
    description:
      'Softly textured and generously cut, the Cashmere Blend Sweater brings warmth without weight. A relaxed body, dropped shoulder and ribbed trims create an easy silhouette that still feels polished.\n\nThe oat shade sits naturally between ivory and stone, making it a quiet complement to tailoring and denim alike. Wear it alone or layer it beneath a coat.',
    details: [
      'Relaxed fit with a dropped shoulder',
      'Ribbed crew neckline',
      'Long sleeve',
      'Ribbed cuffs and hem',
      'Soft, brushed cashmere-blend knit',
    ],
    composition: 'Cashmere-blend knit.',
    care: 'Hand wash cold or dry clean. Dry flat.',
    colors: [colors.oat],
    sizes: clothingSizes,
    image: '/images/products/everyday-form/everyday-form-cashmere-blend-sweater.jpg',
    imageAlt: 'A soft oat-coloured cashmere-blend sweater on an ivory background',
    gallery: [
      {
        src: '/images/products/everyday-form/everyday-form-cashmere-blend-sweater.jpg',
        alt: 'Front view of the Cashmere Blend Sweater',
      },
      {
        src: '/images/textures/fabrics/texture-cashmere-knit-ivory.jpg',
        alt: 'Close detail of an ivory cashmere knit',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-everyday-elegance-olive-ivory.jpg',
        alt: 'A relaxed knit worn with ivory trousers in daylight',
      },
    ],
    featured: false,
    isNew: true,
    order: 6,
    relatedProductIds: ['p05', 'p08', 'p04'],
  },
  {
    id: 'p07',
    slug: 'relaxed-linen-shirt',
    name: 'Relaxed Linen Shirt',
    price: 79,
    collectionId: 'everyday-form',
    category: 'Shirts',
    shortDescription: 'A washed linen shirt with a relaxed fit and an airy, natural texture.',
    description:
      'The Relaxed Linen Shirt is made for unhurried dressing. Washed linen gives the cloth a soft, irregular surface and an immediate ease, while a spread collar and clean button front keep the shape considered.\n\nCut with room through the body, it works tucked or loose, sleeves full or rolled. The natural tone pairs easily with denim, ivory and deep espresso.',
    details: [
      'Relaxed fit through the body',
      'Spread collar and button front',
      'Single chest patch pocket',
      'Curved hem with side splits',
      'Long sleeve with a soft roll cuff',
    ],
    composition: '100% washed linen.',
    care: 'Machine wash cold. Line dry. Press on the reverse if desired.',
    colors: [colors.natural],
    sizes: clothingSizes,
    image: '/images/products/everyday-form/everyday-form-relaxed-linen-shirt.jpg',
    imageAlt: 'A natural-coloured relaxed linen shirt on an ivory background',
    gallery: [
      {
        src: '/images/products/everyday-form/everyday-form-relaxed-linen-shirt.jpg',
        alt: 'Front view of the Relaxed Linen Shirt',
      },
      {
        src: '/images/textures/fabrics/texture-natural-linen-ivory.jpg',
        alt: 'Close detail of natural linen texture',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-lifestyle-ivory-tailoring-interior.jpg',
        alt: 'Natural tailoring in a warm interior setting',
      },
    ],
    featured: true,
    isNew: true,
    order: 7,
    relatedProductIds: ['p05', 'p08', 'p04'],
  },
  {
    id: 'p08',
    slug: 'straight-leg-denim',
    name: 'Straight-Leg Denim',
    price: 89,
    collectionId: 'everyday-form',
    category: 'Denim',
    shortDescription: 'Straight-leg denim in a deep indigo wash with a high rise.',
    description:
      'The Straight-Leg Denim is cut with a high rise and a clean, linear leg. A deep indigo wash gives it depth, while the five-pocket construction and subtle fading keep it rooted in the everyday.\n\nRigid denim holds the silhouette and softens with wear. Style it with the Premium Cotton Tee for a stripped-back uniform, or with a blazer for a sharper contrast.',
    details: [
      'High-rise waist',
      'Straight leg with a full length',
      'Five-pocket construction',
      'Zip fly with button closure',
      'Belt loops and a leather waist patch',
    ],
    composition: '100% cotton denim.',
    care: 'Machine wash cold, inside out. Line dry.',
    colors: [colors.indigo],
    sizes: clothingSizes,
    image: '/images/products/everyday-form/everyday-form-straight-leg-denim.jpg',
    imageAlt: 'Deep indigo straight-leg denim jeans on an ivory background',
    gallery: [
      {
        src: '/images/products/everyday-form/everyday-form-straight-leg-denim.jpg',
        alt: 'Front view of the Straight-Leg Denim',
      },
      {
        src: '/images/textures/fabrics/texture-premium-denim-indigo.jpg',
        alt: 'Close detail of indigo denim cloth',
      },
      {
        src: '/images/campaigns/editorial/campaign-movement-tailoring.jpg',
        alt: 'A model in dark tailored clothing in movement',
      },
    ],
    featured: true,
    isNew: false,
    order: 8,
    relatedProductIds: ['p05', 'p06', 'p07'],
  },
  {
    id: 'p09',
    slug: 'satin-evening-dress',
    name: 'Satin Evening Dress',
    price: 179,
    collectionId: 'after-hours',
    category: 'Dresses',
    shortDescription: 'A bias-cut satin dress with a fluid cowl neck and floor-skimming length.',
    description:
      'The Satin Evening Dress follows the body through a bias cut, letting the fabric move with a liquid ease. A soft cowl neck and sleeveless line keep the upper body clean, while the champagne tone catches light without demanding attention.\n\nIt is an evening piece built on restraint: minimal seaming, a graceful drape and a length that elongates the silhouette. Pair it with sculpted accessories and little else.',
    details: [
      'Bias-cut silhouette',
      'Soft cowl neckline',
      'Sleeveless with a narrow shoulder strap',
      'Floor-length hem',
      'Concealed side zip and full lining',
    ],
    composition: 'Satin shell with a smooth lining.',
    care: 'Dry clean only. Hang to store.',
    colors: [colors.champagne],
    sizes: clothingSizes,
    image: '/images/products/after-hours/after-hours-satin-evening-dress.jpg',
    imageAlt: 'A champagne satin bias-cut evening dress on an ivory background',
    gallery: [
      {
        src: '/images/products/after-hours/after-hours-satin-evening-dress.jpg',
        alt: 'Front view of the Satin Evening Dress',
      },
      {
        src: '/images/textures/fabrics/texture-champagne-satin.jpg',
        alt: 'Close detail of champagne satin cloth',
      },
      {
        src: '/images/campaigns/editorial/campaign-evening-portrait.jpg',
        alt: 'An editorial evening portrait in a dark interior',
      },
    ],
    featured: true,
    isNew: true,
    order: 9,
    relatedProductIds: ['p10', 'p12', 'p11'],
  },
  {
    id: 'p10',
    slug: 'sculpted-black-gown',
    name: 'Sculpted Black Gown',
    price: 229,
    collectionId: 'after-hours',
    category: 'Dresses',
    shortDescription: 'A sculpted black gown with an asymmetric neckline and a defined waist.',
    description:
      'The Sculpted Black Gown is composed around contrast: a fitted bodice, an asymmetric neckline and a skirt that opens into a controlled flare. Draping at the waist draws the eye inward before the volume releases.\n\nThe result is dramatic without excess — a study in proportion and shadow. It is the piece for evenings that ask for presence.',
    details: [
      'Fitted bodice with an asymmetric neckline',
      'Draped detail at the waist',
      'Floor-length A-line skirt',
      'Concealed back zip',
      'Fully lined',
    ],
    composition: 'Structured crepe shell with a satin lining.',
    care: 'Dry clean only. Store on a padded hanger.',
    colors: [colors.obsidian],
    sizes: clothingSizes,
    image: '/images/products/after-hours/after-hours-sculpted-black-gown.jpg',
    imageAlt: 'A sculpted black evening gown with an asymmetric neckline on an ivory background',
    gallery: [
      {
        src: '/images/products/after-hours/after-hours-sculpted-black-gown.jpg',
        alt: 'Front view of the Sculpted Black Gown',
      },
      {
        src: '/images/textures/details/detail-satin-draping.jpg',
        alt: 'Close detail of draped satin',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-lifestyle-black-evening-dress-arcade.jpg',
        alt: 'A black evening gown worn through a stone arcade',
      },
    ],
    featured: true,
    isNew: false,
    order: 10,
    relatedProductIds: ['p09', 'p12', 'p11'],
  },
  {
    id: 'p11',
    slug: 'evening-tailored-suit',
    name: 'Evening Tailored Suit',
    price: 249,
    collectionId: 'after-hours',
    category: 'Suits',
    shortDescription: 'A black evening suit with a single-breasted jacket and clean flat-front trousers.',
    description:
      'The Evening Tailored Suit brings formal dressing into a modern register. The jacket is cut with a sharp shoulder, notched lapel and single-button front; the trousers follow with a flat front and a straight, uninterrupted leg.\n\nWorn together, it is precise and composed. Worn apart, each piece carries the same quiet authority into the everyday. A black-tie alternative with none of the ceremony.',
    details: [
      'Single-breasted jacket with one-button closure',
      'Notched lapel and flap pockets',
      'Flat-front trousers with a straight leg',
      'Side and back trouser pockets',
      'Fully lined jacket',
    ],
    composition: 'Wool-blend suiting. Viscose lining.',
    care: 'Dry clean only. Store the jacket on a shaped hanger.',
    colors: [colors.obsidian],
    sizes: clothingSizes,
    image: '/images/products/after-hours/after-hours-evening-tailored-suit.jpg',
    imageAlt: 'A black evening tailored suit with a single-breasted jacket on an ivory background',
    gallery: [
      {
        src: '/images/products/after-hours/after-hours-evening-tailored-suit.jpg',
        alt: 'Front view of the Evening Tailored Suit',
      },
      {
        src: '/images/textures/details/detail-tailoring-craftsmanship.jpg',
        alt: 'Close detail of tailored construction',
      },
      {
        src: '/images/campaigns/editorial/campaign-after-hours-black-menswear.jpg',
        alt: 'A black tailored suit worn in a shadowed stone interior',
      },
    ],
    featured: false,
    isNew: false,
    order: 11,
    relatedProductIds: ['p01', 'p03', 'p10'],
  },
  {
    id: 'p12',
    slug: 'draped-occasion-top',
    name: 'Draped Occasion Top',
    price: 99,
    collectionId: 'after-hours',
    category: 'Tops',
    shortDescription: 'A one-shoulder satin top with a draped bodice and a fitted line.',
    description:
      'The Draped Occasion Top gathers champagne satin across the bodice, creating soft folds that catch the light. A single shoulder and close-fitting body give it a sculptural line, balanced by the fluidity of the fabric.\n\nIt is an evening separate designed to work hard: pair it with tailored trousers for a modern suit, or with a fluid skirt for contrast. Understated drama, easily repeated.',
    details: [
      'One-shoulder neckline',
      'Draped and gathered bodice',
      'Fitted silhouette',
      'Concealed side zip',
      'Fully lined',
    ],
    composition: 'Satin shell with a smooth lining.',
    care: 'Dry clean only. Store flat or on a padded hanger.',
    colors: [colors.champagne],
    sizes: clothingSizes,
    image: '/images/products/after-hours/after-hours-draped-occasion-top.jpg',
    imageAlt: 'A champagne satin one-shoulder draped top on an ivory background',
    gallery: [
      {
        src: '/images/products/after-hours/after-hours-draped-occasion-top.jpg',
        alt: 'Front view of the Draped Occasion Top',
      },
      {
        src: '/images/textures/fabrics/texture-champagne-satin.jpg',
        alt: 'Close detail of champagne satin folds',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-lifestyle-black-evening-dress-columns.jpg',
        alt: 'Evening dressing photographed in a colonnade',
      },
    ],
    featured: false,
    isNew: true,
    order: 12,
    relatedProductIds: ['p09', 'p10', 'p02'],
  },
  {
    id: 'p13',
    slug: 'structured-leather-bag',
    name: 'Structured Leather Bag',
    price: 219,
    collectionId: 'the-objects',
    category: 'Bags',
    shortDescription: 'A structured leather top-handle bag with a compact, architectural body.',
    description:
      'The Structured Leather Bag is defined by its clean geometry: a boxy body, twin top handles and a restrained gold-tone closure. The finish is smooth and matte, with a quiet sheen that reveals itself in the hand.\n\nInside, a compact interior holds the essentials without excess. Carry it by the handles for a formal line, or let it sit in the crook of the arm — a considered object, made to be used.',
    details: [
      'Structured top-handle silhouette',
      'Twin rolled handles',
      'Gold-tone hardware and flap closure',
      'Interior slip pocket',
      'Protective metal feet at the base',
    ],
    composition: 'Full-grain leather with a textile lining.',
    care: 'Wipe with a soft dry cloth. Store in the dust bag provided.',
    colors: [colors.obsidian, colors.espresso],
    sizes: accessorySizes,
    image: '/images/products/objects/objects-structured-leather-bag.jpg',
    imageAlt: 'A structured black leather top-handle bag on an ivory background',
    gallery: [
      {
        src: '/images/products/objects/objects-structured-leather-bag.jpg',
        alt: 'Front view of the Structured Leather Bag',
      },
      {
        src: '/images/textures/leather/detail-leather-bag-craftsmanship.jpg',
        alt: 'Close detail of leather bag construction',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-lifestyle-objects-accessories-still-life.jpg',
        alt: 'The bag styled with a belt and sunglasses on a pale surface',
      },
    ],
    featured: true,
    isNew: true,
    order: 13,
    relatedProductIds: ['p14', 'p16', 'p15'],
  },
  {
    id: 'p14',
    slug: 'minimal-leather-belt',
    name: 'Minimal Leather Belt',
    price: 69,
    collectionId: 'the-objects',
    category: 'Belts',
    shortDescription: 'A slim leather belt with a sculpted gold-tone buckle.',
    description:
      'The Minimal Leather Belt is reduced to its essentials: a narrow strap, clean edges and a single sculpted buckle in warm gold-tone metal. The leather is smooth with a subtle grain, designed to age quietly with wear.\n\nIt sits neatly at the waist of tailored trousers or defines a relaxed shirt. A small object with a disproportionate effect on the line.',
    details: [
      'Slim 2.5 cm strap width',
      'Sculpted gold-tone buckle',
      'Five adjustment holes',
      'Single keeper loop',
      'Clean, hand-finished edges',
    ],
    composition: 'Leather strap with metal hardware.',
    care: 'Wipe clean with a soft dry cloth. Avoid prolonged moisture.',
    colors: [colors.obsidian, colors.espresso],
    sizes: accessorySizes,
    image: '/images/products/objects/objects-minimal-leather-belt.jpg',
    imageAlt: 'A black minimal leather belt with a gold-tone buckle on an ivory background',
    gallery: [
      {
        src: '/images/products/objects/objects-minimal-leather-belt.jpg',
        alt: 'The Minimal Leather Belt coiled to show the buckle',
      },
      {
        src: '/images/textures/details/detail-belt-hardware.jpg',
        alt: 'Close detail of belt leather and hardware',
      },
      {
        src: '/images/campaigns/lifestyle/styling-minimal-leather-footwear.jpg',
        alt: 'Minimal leather accessories styled together',
      },
    ],
    featured: true,
    isNew: false,
    order: 14,
    relatedProductIds: ['p13', 'p16', 'p15'],
  },
  {
    id: 'p15',
    slug: 'sculpted-sunglasses',
    name: 'Sculpted Sunglasses',
    price: 89,
    collectionId: 'the-objects',
    category: 'Eyewear',
    shortDescription: 'Sculpted sunglasses with a bold acetate frame and smoked lenses.',
    description:
      'The Sculpted Sunglasses take their shape from modern architecture: a thick, angular frame with a strong brow and a narrowing temple. Smoked lenses add depth, while the black acetate keeps the overall effect graphic and clean.\n\nA finishing object rather than an accessory. Wear it with tailoring for severity, or with denim for contrast.',
    details: [
      'Sculpted acetate frame',
      'Smoked tinted lenses',
      'Integrated nose bridge',
      'Tapered temples',
      'Protective case included',
    ],
    composition: 'Acetate frame with tinted lenses.',
    care: 'Wipe with the cloth provided. Store in the protective case.',
    colors: [colors.obsidian],
    sizes: accessorySizes,
    image: '/images/products/objects/objects-sculpted-sunglasses.jpg',
    imageAlt: 'Black sculpted sunglasses with smoked lenses on an ivory background',
    gallery: [
      {
        src: '/images/products/objects/objects-sculpted-sunglasses.jpg',
        alt: 'The Sculpted Sunglasses shown from the front',
      },
      {
        src: '/images/campaigns/lifestyle/styling-leather-sunglasses-case.jpg',
        alt: 'A leather sunglasses case on a pale surface',
      },
      {
        src: '/images/campaigns/lifestyle/campaign-lifestyle-objects-accessories-still-life.jpg',
        alt: 'Sculpted accessories arranged as a still life',
      },
    ],
    featured: false,
    isNew: true,
    order: 15,
    relatedProductIds: ['p13', 'p14', 'p16'],
  },
  {
    id: 'p16',
    slug: 'leather-card-holder',
    name: 'Leather Card Holder',
    price: 59,
    collectionId: 'the-objects',
    category: 'Small Leather Goods',
    shortDescription: 'A slim leather card holder with four slots and a clean, folded construction.',
    description:
      'The Leather Card Holder is cut from smooth leather and folded to a slim, pocketable profile. Four card slots and a central compartment hold the essentials; the edges are finished by hand for a precise line.\n\nIt is the smallest piece in The Objects, and perhaps the most used — a quiet argument for carrying less, better.',
    details: [
      'Four card slots',
      'Central slip compartment',
      'Slim folded construction',
      'Hand-finished edges',
      'Compact, pocketable profile',
    ],
    composition: 'Leather with a textile lining.',
    care: 'Wipe clean with a soft dry cloth. Avoid overfilling.',
    colors: [colors.obsidian, colors.espresso],
    sizes: accessorySizes,
    image: '/images/products/objects/objects-leather-card-holder.jpg',
    imageAlt: 'A black leather card holder on an ivory background',
    gallery: [
      {
        src: '/images/products/objects/objects-leather-card-holder.jpg',
        alt: 'The Leather Card Holder shown at an angle',
      },
      {
        src: '/images/textures/details/detail-leather-stitching.jpg',
        alt: 'Close detail of leather stitching',
      },
      {
        src: '/images/campaigns/lifestyle/brand-luxury-packaging.jpg',
        alt: 'A black presentation box with ribbon',
      },
    ],
    featured: false,
    isNew: true,
    order: 16,
    relatedProductIds: ['p13', 'p14', 'p15'],
  },
]

for (const product of products) {
  product.image = assetUrl(product.image)
  product.gallery = product.gallery.map((image) => ({ ...image, src: assetUrl(image.src) }))
}

export const productById = (id) => products.find((product) => product.id === id)
export const productBySlug = (slug) => products.find((product) => product.slug === slug)

export const newArrivalIds = ['p01', 'p06', 'p09', 'p13']
export const bestSellerIds = ['p10', 'p07', 'p08', 'p14']

export const findColor = (product, key) =>
  product.colors.find((color) => color.key === key) ?? product.colors[0]

export const relatedProducts = (product) =>
  product.relatedProductIds.map((id) => productById(id)).filter(Boolean)
