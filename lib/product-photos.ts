// Photos of each product, shown in the gallery on its page and on its card.
//
// How to add them:
//   1. Put the files in public/produits/<slug>/  (e.g. public/produits/colliers-mica/1.jpg)
//   2. List them below in display order: face, 3/4, détail des connexions, en situation.
//      The first photo is the main one (also used on the product card); the second one
//      appears when the card is hovered.
//   3. Describe each photo in `alt` (read by Google and screen readers).
//
// A product with no photos keeps showing its technical drawing.
// Recommended: landscape 4:3, at least 2000 px wide, same background for every product.

// `cover`: the photo has its own background, so it fills the configurator's main area edge to edge.
// Without it the whole photo is shown on white (cut-out products).
export type ProductPhoto = { src: string; alt: string; cover?: boolean }

// TEMPORARY (2026-12-08): photos received from the client by WhatsApp. Their origin and the right to use
// them are NOT confirmed, and most are low resolution. Confirm or replace them before going live.
const img = (path: string, alt: string, cover = false): ProductPhoto => ({ src: `/produits/${path}.jpg`, alt, cover })

const infrarouge = [
  img('resistances-chauffantes/emetteurs-infrarouge/1', 'Émetteurs infrarouge céramique plats, vus de face et de dos', true),
  img('resistances-chauffantes/emetteurs-infrarouge/2', 'Émetteur infrarouge céramique incurvé'),
  img('resistances-chauffantes/emetteurs-infrarouge/3', 'Émetteur infrarouge céramique incurvé, format long'),
]
const quartz = [img('resistances-chauffantes/tube-quartz/1', 'Émetteurs à tubes quartz en boîtier métallique', true)]
const formables = [img('resistances-chauffantes/resistances-formables/1', 'Résistance formable enroulée en spirale, avec câble tressé')]
const blindees = [
  img('resistances-blindees/blindees-droites-formees/1', 'Résistances blindées en U, en épingle et en spirale'),
  img('resistances-blindees/blindees-droites-formees/2', 'Résistances blindées de différentes formes'),
  img('resistances-blindees/blindees-droites-formees/3', 'Ensemble de résistances blindées cintrées'),
]
const ailettes = [img('resistances-blindees/a-ailettes/1', 'Trois résistances blindées à ailettes')]
const fours = [img('resistances-blindees/fours-et-plaques/1', 'Résistance blindée en serpentin')]
const bride = [
  img('thermoplongeurs/a-bride/1', 'Thermoplongeur à bride à plusieurs éléments'),
  img('thermoplongeurs/a-bride/2', 'Thermoplongeur à bride, modèle long'),
]
const bouchon = [
  img('thermoplongeurs/bouchon-filete/1', 'Thermoplongeurs à bouchon fileté de différentes tailles, avec accessoires'),
  img('thermoplongeurs/bouchon-filete/2', 'Thermoplongeur à bouchon fileté'),
]
const teflonAdhesif = [img('isolants/isolant-teflon-adhesive/1', 'Rouleau de téflon adhésif avec film de protection jaune')]
const cartouches = [img('cartouches-chauffantes/sorties-droites-coudees/1', 'Cartouches chauffantes à sorties droites et coudées')]
const raccordement = [
  img('accessoires-regulation/raccordement/1', 'Domino de raccordement en céramique, trois pôles'),
  img('accessoires-regulation/raccordement/2', 'Domino de raccordement en céramique, deux pôles'),
]

export const productPhotos: Record<string, ProductPhoto[]> = {
  'colliers-mica': [
    img('colliers-mica/1', 'Collier chauffant mica avec prise de raccordement', true),
    img('colliers-mica/2', 'Colliers chauffants mica de différentes dimensions'),
  ],
  'colliers-ceramique': [img('colliers-ceramique/1', 'Collier chauffant céramique avec câble de raccordement', true)],
  'resistances-chauffantes': [infrarouge[0], formables[0], quartz[0]],
  barillets: [img('barillets/1', 'Résistance barillet en céramique')],
  'resistances-blindees': [blindees[0], ailettes[0], blindees[1], fours[0]],
  thermoplongeurs: [bouchon[0], bride[0], bouchon[1], bride[1]],
  isolants: [img('isolants/1', 'Rouleau de téflon marron'), teflonAdhesif[0]],
  'cartouches-chauffantes': [cartouches[0], img('cartouches-chauffantes/1', 'Cartouches chauffantes à fils gainés')],
  'thermocouples-sondes': [img('thermocouples-sondes/1', 'Sonde de température avec tête de raccordement')],
  'accessoires-regulation': raccordement,
}

export const getProductPhotos = (slug: string): ProductPhoto[] => productPhotos[slug] ?? []

// Photos of one product type (its own page and its card on the family page).
// Key: '<famille>/<type>', files in public/produits/<famille>/<type>/, e.g.
//   'colliers-mica/colliers-etanches-futs': [
//     { src: '/produits/colliers-mica/colliers-etanches-futs/1.jpg', alt: 'Collier étanche pour fût, vue de face' },
//   ],
// A type with no photos shows the family's technical drawing.
export const typePhotos: Record<string, ProductPhoto[]> = {
  'resistances-chauffantes/resistances-formables': formables,
  'resistances-chauffantes/emetteurs-infrarouge': infrarouge,
  'resistances-chauffantes/tube-quartz': quartz,
  'resistances-blindees/blindees-droites-formees': blindees,
  'resistances-blindees/a-ailettes': ailettes,
  'resistances-blindees/fours-et-plaques': fours,
  'thermoplongeurs/bouchon-filete': bouchon,
  'thermoplongeurs/a-bride': bride,
  'isolants/isolant-teflon-adhesive': teflonAdhesif,
  'cartouches-chauffantes/sorties-droites-coudees': cartouches,
  'accessoires-regulation/raccordement': raccordement,
}

export const getTypePhotos = (familySlug: string, typeSlug: string): ProductPhoto[] =>
  typePhotos[`${familySlug}/${typeSlug}`] ?? []

// Products whose models look alike: a model without its own photo can show the product's photo
// (the configurator then captions it as the product, not the model).
const modelsLookAlike = ['colliers-mica', 'barillets', 'cartouches-chauffantes', 'thermocouples-sondes']

// Photo shown in the configurator next to the plan: it follows the chosen product and model.
// Model photo first. The product's photo is used when no model is chosen, or when the models look
// alike; otherwise it would show the wrong part (e.g. an infrared emitter for "Silicone").
// undefined = the line drawing is shown instead.
export const getConfigPhoto = (familySlug: string, typeSlug: string): ProductPhoto | undefined =>
  getTypePhotos(familySlug, typeSlug)[0] ??
  (!typeSlug || modelsLookAlike.includes(familySlug) ? getProductPhotos(familySlug)[0] : undefined)
