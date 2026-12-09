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
// 2 and 3: client's photos (2026-12-09), cut out with scripts/white-bg.py. Spiral fin, U shape:
// "à ailettes" is our reading, to confirm with the client (heats air?).
const ailettes = [
  img('resistances-blindees/a-ailettes/1', 'Trois résistances blindées à ailettes'),
  img('resistances-blindees/a-ailettes/2', 'Résistance blindée en U à ailette spiralée, embouts protégés'),
  img('resistances-blindees/a-ailettes/3', 'Résistance blindée en U à ailette spiralée, vue verticale'),
]
const fours = [img('resistances-blindees/fours-et-plaques/1', 'Résistance blindée en serpentin')]
const bride = [
  img('thermoplongeurs/a-bride/1', 'Thermoplongeur à bride à plusieurs éléments'),
  img('thermoplongeurs/a-bride/2', 'Thermoplongeur à bride, modèle long'),
]
const bouchon = [
  img('thermoplongeurs/bouchon-filete/1', 'Thermoplongeurs à bouchon fileté de différentes tailles, avec accessoires'),
  img('thermoplongeurs/bouchon-filete/2', 'Thermoplongeur à bouchon fileté'),
  // 3 to 10: client's photos (2026-12-09), cut out with scripts/white-bg.py --flat.
  img('thermoplongeurs/bouchon-filete/3', 'Thermoplongeur à bouchon fileté laiton, trois épingles en cuivre'),
  img('thermoplongeurs/bouchon-filete/4', 'Thermoplongeur à bouchon fileté laiton, épingles en cuivre'),
  img('thermoplongeurs/bouchon-filete/5', 'Thermoplongeur à bouchon fileté, épingles en inox'),
  img('thermoplongeurs/bouchon-filete/6', 'Thermoplongeur inox à bouchon fileté et boîtier de raccordement'),
  img('thermoplongeurs/bouchon-filete/7', 'Bouchon fileté en laiton percé pour les épingles et le doigt de gant'),
  img('thermoplongeurs/bouchon-filete/8', 'Bouchon fileté en acier percé pour les épingles et le doigt de gant'),
  img('thermoplongeurs/bouchon-filete/9', 'Bouchon fileté en acier, vue de profil'),
  // 10: what this fitting is exactly is to confirm with the client.
  img('thermoplongeurs/bouchon-filete/10', 'Raccord fileté en laiton pour thermoplongeur'),
]
// Already on white (cleaned before 2026-12-09), framed with scripts/white-bg.py. 1 and 2 are the same roll.
const teflonNonAdhesif = [
  img('isolants/isolant-teflon-non-adhesive/1', 'Rouleau étroit de tissu de verre téflonné marron'),
  img('isolants/isolant-teflon-non-adhesive/3', 'Grand rouleau de tissu de verre téflonné marron, debout'),
  img('isolants/isolant-teflon-non-adhesive/2', 'Rouleau de tissu de verre téflonné, vu de biais'),
]
// Manufacturer's product photo (Ambro-Sol), stood upright and framed with scripts/white-bg.py (2026-12-09).
const spraySilicone = [img('spray/spray-silicone/1', 'Aérosol silicone Ambro-Sol')]
// Client's photos (2026-12-09), cut out with scripts/white-bg.py and turned upright. 1 = front, 2 = back label.
const sprayCireMoule = [
  img('spray/spray-cire-moule/1', 'Spray cire de protection pour moules MxS Mold Wax, 400 ml'),
  img('spray/spray-cire-moule/2', 'Spray cire de protection pour moules, dos de l’aérosol'),
]
const spraySolvant = [
  img('spray/spray-solvant-nettoyant/1', 'Spray solvant nettoyant universel Ambro-Sol, 400 ml'),
  img('spray/spray-solvant-nettoyant/2', 'Spray solvant nettoyant universel, dos de l’aérosol'),
]
const teflonAdhesif = [img('isolants/isolant-teflon-adhesive/1', 'Rouleau de téflon adhésif avec film de protection jaune')]
// Studio photo sent by the client (2026-12-09), already on white: looks like a supplier/catalogue photo,
// usage rights to confirm. "Haute densité" was chosen by the user.
// Sent by the client (2026-12-09), already on white, in their bag: supplier photos, usage rights to confirm.
// Both are 3-wire probes; the user asked for them on the whole model, so every wire count shows them.
const pt100 = [img('thermocouples-sondes/Pt-100/3fil/1', 'Sonde PT100 3 fils, câble silicone rouge et cosses à fourche, en sachet')]
const pt1000 = [img('thermocouples-sondes/Pt-1000/3fil/1', 'Sonde PT1000 3 fils, câble silicone rouge et cosses à fourche, en sachet')]
// One supplier-style image with three colliers sent by the client (2026-12-09), split into three by the
// user's request. Folder name keeps the user's spelling. Usage rights to confirm.
const colliersEtanches = [
  img('colliers-mica/colliers-meca-etanche/1', 'Collier chauffant laiton Ø 40 × 40 mm avec bornier céramique et gaine tressée'),
  img('colliers-mica/colliers-meca-etanche/2', 'Collier chauffant laiton avec bornier céramique, vu de l’autre côté'),
  img('colliers-mica/colliers-meca-etanche/3', 'Petit collier chauffant laiton à serrage par vis, câble tressé et ressort de protection'),
]
// The one barillet photo is used for both models (user's choice, 2026-12-09).
const barillet = [img('barillets/1', 'Résistance barillet en céramique')]
const hauteDensite = [img('cartouches-chauffantes/haute-densite/1', 'Trois cartouches chauffantes haute densité en inox, sorties fils fibre de verre')]
// 2 and 3: client's photos (2026-12-09), cut out with scripts/white-bg.py. The cartridge shown has been used.
const cartouches = [
  img('cartouches-chauffantes/sorties-droites-coudees/1', 'Cartouches chauffantes à sorties droites et coudées'),
  img('cartouches-chauffantes/sorties-droites-coudees/2', 'Cartouche chauffante à sorties droites, fils gainés fibre de verre'),
  img('cartouches-chauffantes/sorties-droites-coudees/3', 'Cartouche chauffante avec ses deux fils de sortie droits'),
]
const raccordement = [
  img('accessoires-regulation/raccordement/1', 'Domino de raccordement en céramique, trois pôles'),
  img('accessoires-regulation/raccordement/2', 'Domino de raccordement en céramique, deux pôles'),
]

// Client's photos (2026-12-09), cut out with scripts/white-bg.py; a loose cable on the bench erased by hand.
// Green/white braid = IEC colour code of type K. Grey braid with white + red leads = ANSI type J
// (could also be a 2-wire PT100: to confirm with the client).
const tcK = [
  img('thermocouples-sondes/type-k/raccord-du-fixation/2', 'Thermocouples type K à raccord fileté et ressort, câble tressé vert et blanc'),
  img('thermocouples-sondes/type-k/raccord-du-fixation/1', 'Lot de thermocouples type K à raccord de fixation, vus de dessus'),
]
const tcJ = [
  img('thermocouples-sondes/type-J/raccord-du-fixation/2', 'Thermocouple type J à raccord fileté, écrou moleté et ressort, câble tressé inox'),
  img('thermocouples-sondes/type-J/raccord-du-fixation/1', 'Thermocouple type J à raccord de fixation, vu de dessus'),
]
export const productPhotos: Record<string, ProductPhoto[]> = {
  'colliers-mica': [
    img('colliers-mica/1', 'Collier chauffant mica avec prise de raccordement', true),
    img('colliers-mica/2', 'Colliers chauffants mica de différentes dimensions'),
    // 3 to 5: client's photos (2026-12-09), cut out with scripts/white-bg.py --flat.
    img('colliers-mica/3', 'Collier chauffant mica inox avec serrage à barrettes et sortie gainée silicone'),
    img('colliers-mica/4', 'Collier chauffant mica vu de dessus, perçage pour thermocouple'),
    img('colliers-mica/5', 'Collier chauffant mica ouvert, câbles fibre de verre'),
  ],
  'colliers-ceramique': [img('colliers-ceramique/1', 'Collier chauffant céramique avec câble de raccordement', true)],
  'resistances-chauffantes': [infrarouge[0], formables[0], quartz[0]],
  barillets: [barillet[0]],
  'resistances-blindees': [blindees[0], ailettes[0], blindees[1], fours[0]],
  thermoplongeurs: [bouchon[0], bride[0], bouchon[1], bride[1]],
  isolants: [img('isolants/1', 'Rouleau de téflon marron'), teflonAdhesif[0], teflonNonAdhesif[0]],
  spray: [spraySilicone[0], sprayCireMoule[0], spraySolvant[0]],
  'cartouches-chauffantes': [cartouches[0], img('cartouches-chauffantes/1', 'Cartouches chauffantes à fils gainés')],
  'thermocouples-sondes': [
    img('thermocouples-sondes/1', 'Sonde de température avec tête de raccordement'),
    tcK[0],
    tcJ[0],
    // 2 and 3: client's photos (2026-12-09), cut out with scripts/white-bg.py --flat. Type (K or J) not known yet,
    // so they sit on the family page, not on a model.
    img('thermocouples-sondes/2', 'Thermocouple à baïonnette avec embout fileté, ressort et câble tressé inox'),
    img('thermocouples-sondes/3', 'Thermocouple à baïonnette, câble tressé inox et cosses de raccordement'),
  ],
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
  'isolants/isolant-teflon-non-adhesive': teflonNonAdhesif,
  'spray/spray-silicone': spraySilicone,
  'spray/spray-cire-moule': sprayCireMoule,
  'spray/spray-solvant-nettoyant': spraySolvant,
  'thermocouples-sondes/thermocouples-type-pt100': pt100,
  'thermocouples-sondes/thermocouples-type-pt1000': pt1000,
  'colliers-mica/colliers-etanches-futs': colliersEtanches,
  'barillets/barillets-standards': barillet,
  'barillets/barillets-sur-mesure': barillet,
  'cartouches-chauffantes/haute-densite': hauteDensite,
  'cartouches-chauffantes/sorties-droites-coudees': cartouches,
  'accessoires-regulation/raccordement': raccordement,
}

// Photos of one version of a model (the configurator's version choice). Key: '<famille>/<type>/<version>'.
// Thermocouples: the client's folders public/produits/thermocouples-sondes/<dossier>/<version>/
//   type-k/ and type-J/: fil, ph, raccord-du-fixation   ·   Pt-100/ and Pt-1000/: 2fil, 3fil, 4fil
// Empty for now (folders created 2026-12-09, no photos yet). When a photo arrives, add for example:
//   'thermocouples-sondes/thermocouples-type-k/fil': [img('thermocouples-sondes/type-k/fil/1', 'Thermocouple type K à fil')],
// A version's photos also show on its model's page, after the model's own photos.
export const versionPhotos: Record<string, ProductPhoto[]> = {
  'thermocouples-sondes/thermocouples-type-k/raccord-du-fixation': tcK,
  'thermocouples-sondes/thermocouples-type-j/raccord-du-fixation': tcJ,
}

export const getVersionPhotos = (familySlug: string, typeSlug: string, version: string): ProductPhoto[] =>
  versionPhotos[`${familySlug}/${typeSlug}/${version}`] ?? []

export const getTypePhotos = (familySlug: string, typeSlug: string): ProductPhoto[] => {
  const prefix = `${familySlug}/${typeSlug}/`
  const versions = Object.entries(versionPhotos).filter(([k]) => k.startsWith(prefix)).flatMap(([, v]) => v)
  return [...(typePhotos[`${familySlug}/${typeSlug}`] ?? []), ...versions]
}

// Products whose models look alike: a model without its own photo can show the product's photo
// (the configurator then captions it as the product, not the model).
const modelsLookAlike = ['colliers-mica', 'barillets', 'cartouches-chauffantes', 'thermocouples-sondes']

// Photo shown in the configurator next to the plan: it follows the chosen product and model.
// Photo of the chosen version first, then the model photo. The product's photo is used when no model is chosen, or when the models look
// alike; otherwise it would show the wrong part (e.g. an infrared emitter for "Silicone").
// undefined = the line drawing is shown instead.
export const getConfigPhoto = (familySlug: string, typeSlug: string, version = ''): ProductPhoto | undefined =>
  getVersionPhotos(familySlug, typeSlug, version)[0] ??
  (version ? typePhotos[`${familySlug}/${typeSlug}`]?.[0] : getTypePhotos(familySlug, typeSlug)[0]) ??
  (!typeSlug || modelsLookAlike.includes(familySlug) ? getProductPhotos(familySlug)[0] : undefined)
