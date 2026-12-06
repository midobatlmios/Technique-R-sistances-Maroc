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

export type ProductPhoto = { src: string; alt: string }

export const productPhotos: Record<string, ProductPhoto[]> = {
  // 'colliers-mica': [
  //   { src: '/produits/colliers-mica/1.jpg', alt: 'Collier chauffant mica, vue de face' },
  //   { src: '/produits/colliers-mica/2.jpg', alt: 'Collier chauffant mica, vue de trois quarts' },
  //   { src: '/produits/colliers-mica/3.jpg', alt: 'Bornes de raccordement du collier' },
  //   { src: '/produits/colliers-mica/4.jpg', alt: 'Collier monté sur le fourreau d’une presse' },
  // ],
}

export const getProductPhotos = (slug: string): ProductPhoto[] => productPhotos[slug] ?? []

// Photos of one product type (its own page and its card on the family page).
// Key: '<famille>/<type>', files in public/produits/<famille>/<type>/, e.g.
//   'colliers-mica/colliers-etanches-futs': [
//     { src: '/produits/colliers-mica/colliers-etanches-futs/1.jpg', alt: 'Collier étanche pour fût, vue de face' },
//   ],
// A type with no photos shows the family's technical drawing.
export const typePhotos: Record<string, ProductPhoto[]> = {}

export const getTypePhotos = (familySlug: string, typeSlug: string): ProductPhoto[] =>
  typePhotos[`${familySlug}/${typeSlug}`] ?? []

// Photo shown in the configurator next to the plan: it follows the chosen product and model.
// Model photo first, then the product's photo; undefined = the line drawing is shown instead.
// So the client's photos appear in the configurator as soon as they are listed above.
export const getConfigPhoto = (familySlug: string, typeSlug: string): ProductPhoto | undefined =>
  getTypePhotos(familySlug, typeSlug)[0] ?? getProductPhotos(familySlug)[0]
