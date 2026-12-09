import { assetUrl } from '../utils/assets.js'

export const collections = [
  {
    id: 'the-atelier',
    slug: 'the-atelier',
    name: 'THE ATELIER',
    number: '01',
    eyebrow: 'STRUCTURE, CONSIDERED',
    description: 'Tailored essentials, refined silhouettes, and timeless structure.',
    longDescription:
      'The Atelier is ÉLVARO at its most architectural. Each piece begins with the shoulder and the line, then removes everything that does not serve the silhouette. The result is a compact vocabulary of tailoring — a blazer, a wide-leg trouser, a vest and a shirt — designed to be worn together or broken apart.\n\nThese are not occasion pieces. They are the structure beneath the everyday: precise enough for the room that asks for formality, quiet enough for the life around it.',
    image: '/images/campaigns/editorial/campaign-editorial-black-tailoring-stone-arch.jpg',
    imageAlt: 'A model in black tailoring standing within a limestone archway',
    editorialImage: '/images/campaigns/editorial/campaign-tailoring-gesture.jpg',
    editorialAlt: 'A close editorial portrait of a man adjusting the button of a charcoal blazer',
    position: 'center 35%',
    productIds: ['p01', 'p02', 'p03', 'p04'],
  },
  {
    id: 'everyday-form',
    slug: 'everyday-form',
    name: 'EVERYDAY FORM',
    number: '02',
    eyebrow: 'EASE, ELEVATED',
    description: 'Elevated essentials designed for effortless everyday living.',
    longDescription:
      'Everyday Form takes the pieces you reach for most and gives them a longer life. A cotton tee, a cashmere-blend sweater, a linen shirt and a pair of straight-leg jeans — each considered through proportion, cloth and finish rather than decoration.\n\nThe collection is built on the idea that the everyday deserves the same care as the occasion. Nothing loud. Nothing disposable. Just a better version of what you already wear.',
    image: '/images/campaigns/lifestyle/campaign-everyday-elegance-olive-ivory.jpg',
    imageAlt: 'A woman in an olive sweater and ivory trousers beside a sunlit window',
    editorialImage: '/images/campaigns/lifestyle/campaign-lifestyle-olive-knit-stone-stairs.jpg',
    editorialAlt: 'A woman in an olive knit seated on a pale stone staircase',
    position: 'center 30%',
    productIds: ['p05', 'p06', 'p07', 'p08'],
  },
  {
    id: 'after-hours',
    slug: 'after-hours',
    name: 'AFTER HOURS',
    number: '03',
    eyebrow: 'EVENING, REFINED',
    description: 'Distinctive evening pieces for moments that deserve attention.',
    longDescription:
      'After Hours is a small, deliberate evening wardrobe. Fluid satin, sculpted black crepe and a sharply tailored suit meet in silhouettes that hold their shape and their nerve. There is drama here, but it is controlled — in the drape of a neckline, the weight of a hem, the line of a shoulder.\n\nDesigned to be worn more than once and remembered for longer. For evenings that ask for presence, not noise.',
    image: '/images/campaigns/lifestyle/campaign-lifestyle-black-evening-dress-columns.jpg',
    imageAlt: 'A woman in a black evening dress walking through a colonnade',
    editorialImage: '/images/campaigns/editorial/campaign-evening-portrait.jpg',
    editorialAlt: 'An editorial portrait of a woman in a black one-shoulder gown',
    position: 'center 28%',
    productIds: ['p09', 'p10', 'p11', 'p12'],
  },
  {
    id: 'the-objects',
    slug: 'the-objects',
    name: 'THE OBJECTS',
    number: '04',
    eyebrow: 'THE FINISHING LINE',
    description: 'Considered accessories that complete the modern wardrobe.',
    longDescription:
      'The Objects is ÉLVARO in miniature. A structured leather bag, a minimal belt, sculpted sunglasses and a card holder — each reduced to its essential geometry and made to be handled daily.\n\nAccessories are where a wardrobe reveals its discipline. These pieces are quiet, tactile and precise: designed not to compete with the clothes, but to complete them.',
    image: '/images/campaigns/lifestyle/campaign-lifestyle-objects-accessories-still-life.jpg',
    imageAlt: 'A structured black leather bag, sunglasses and belt arranged on a pale surface',
    editorialImage: '/images/campaigns/lifestyle/styling-refined-wardrobe-flatlay.jpg',
    editorialAlt: 'A flatlay of an ivory shirt, black trousers and leather shoes',
    position: 'center 45%',
    productIds: ['p13', 'p14', 'p15', 'p16'],
  },
]

for (const collection of collections) {
  collection.image = assetUrl(collection.image)
  collection.editorialImage = assetUrl(collection.editorialImage)
}

export const collectionById = (id) => collections.find((collection) => collection.id === id)
export const collectionBySlug = (slug) => collections.find((collection) => collection.slug === slug)
