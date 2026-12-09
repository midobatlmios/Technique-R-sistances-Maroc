import type { ArtKey } from '@/components/product-art'
import { isIndexable } from '@/lib/site'

// Familles de produits d'après le catalogue de l'entreprise.
// Volontairement sans valeurs chiffrées (°C, W/cm²…) : à compléter avec les données confirmées par le client.

// A product type, i.e. a model (e.g. "Thermoplongeurs à bride" inside "Résistances blindées"). Each one gets its own page at
// /produits/<famille>/<type>. To add a type, add a line to the family's `variants`; photos go in
// lib/product-photos.ts under the key '<famille>/<type>'.
// `placeholder: true` = name still to come from the client: shown everywhere (dev, demo, Vercel) so the
// client can see every model, and hidden only once the site runs on its final domain (isIndexable). When the real name arrives: set slug, name, text and remove the flag.
// `art`: line drawing shown while the model has no photo (defaults to the family's).
export type ProductType = { slug: string; name: string; text: string; placeholder?: boolean; art?: ArtKey }

const placeholderTypes = (from: number, to: number): ProductType[] =>
  Array.from({ length: to - from + 1 }, (_, i) => {
    const n = String(from + i).padStart(2, '0')
    return { slug: `modele-${n}`, name: `Modèle ${n} [nom à compléter]`, text: 'Description à compléter avec le client.', placeholder: true }
  })

export type Product = {
  slug: string
  title: string
  detail: string
  art: ArtKey
  tags: string[]
  intro: string
  variants: ProductType[]
  applications: string[]
  sectors: string[]
  quoteInfo: string[]
  faq: { q: string; a: string }[]
  related: string[]
  seo: string
  // Family whose content is still to come from the client: same rule as placeholder types.
  placeholder?: boolean
  // 'accessoires' = resold items (accessories, consumables), listed apart from the 7 products TRM makes.
  group?: 'accessoires'
}

const standardQuote = ['Tension d’alimentation (230 V, 400 V…)', 'Puissance souhaitée ou à remplacer', 'Quantité', 'Photo ou plan de la pièce']

// The client's real products (meeting 2026-12-05): their 7, in their order, + Thermoplongeurs and Thermocouples et sondes. Everything else is a model of one of
// them. Accessories and consumables (resold, not made by TRM) follow, in their own group.
const allFamilies: Product[] = [
  {
    slug: 'colliers-mica',
    title: 'Colliers mica',
    detail: 'Chauffage des fourreaux et buses par contact extérieur.',
    art: 'collier',
    tags: ['Mica', 'Sur mesure'],
    intro:
      'Le collier chauffant mica se serre autour d’une pièce cylindrique pour la chauffer par contact : fourreau de presse, buse d’injection, tuyauterie. Compact et économique, nous le fabriquons au diamètre et à la largeur de votre équipement.',
    variants: [
      { slug: 'colliers-etanches-futs', name: 'Colliers étanches pour fûts', text: 'Pour réchauffer le contenu des fûts : huiles, graisses, produits visqueux.' },
    ],
    applications: ['Fourreaux de presses à injecter et d’extrusion', 'Buses d’injection', 'Tuyauteries et vannes', 'Fûts et réservoirs'],
    sectors: ['Plasturgie', 'Emballage industriel', 'Industries à process chauffant'],
    quoteInfo: ['Diamètre intérieur et largeur', 'Type de serrage et de raccordement', 'Découpes ou trous éventuels', ...standardQuote],
    faq: [
      { q: 'Pouvez-vous reproduire un collier usé ?', a: 'Oui. Envoyez-nous une photo avec les dimensions, ou apportez la pièce : nous la reproduisons à l’identique ou en l’améliorant.' },
      { q: 'Mica ou céramique : lequel choisir ?', a: 'Cela dépend de la température de travail et de l’usage. Décrivez votre application, nous vous conseillons le type adapté.' },
    ],
    related: ['colliers-ceramique', 'cartouches-chauffantes', 'isolants'],
    seo: 'Colliers chauffants mica sur mesure pour fourreaux, buses de presses et fûts. Fabrication à Casablanca.',
  },
  {
    slug: 'colliers-ceramique',
    title: 'Colliers céramique',
    detail: 'Pour les applications plus chaudes, avec une meilleure tenue en température.',
    art: 'collier',
    tags: ['Céramique', 'Sur mesure'],
    intro:
      'Le collier chauffant céramique chauffe par contact les fourreaux et les pièces cylindriques, pour les applications plus chaudes. Nous le fabriquons au diamètre et à la largeur de votre équipement.',
    variants: [],
    applications: ['Fourreaux de presses à injecter et d’extrusion', 'Buses d’injection', 'Tuyauteries et vannes'],
    sectors: ['Plasturgie', 'Industries à process chauffant'],
    quoteInfo: ['Diamètre intérieur et largeur', 'Type de serrage et de raccordement', 'Découpes ou trous éventuels', ...standardQuote],
    faq: [
      { q: 'Pouvez-vous reproduire un collier usé ?', a: 'Oui. Envoyez-nous une photo avec les dimensions, ou apportez la pièce : nous la reproduisons à l’identique ou en l’améliorant.' },
      { q: 'Mica ou céramique : lequel choisir ?', a: 'Cela dépend de la température de travail et de l’usage. Décrivez votre application, nous vous conseillons le type adapté.' },
    ],
    related: ['colliers-mica', 'isolants', 'cartouches-chauffantes'],
    seo: 'Colliers chauffants céramique sur mesure pour fourreaux et buses de presses. Fabrication à Casablanca.',
  },
  {
    slug: 'resistances-chauffantes',
    title: 'Résistances chauffantes',
    detail: 'Formables, fil boudiné, infrarouge, quartz et silicone.',
    art: 'formable',
    tags: ['Formables', 'Infrarouge', 'Silicone'],
    intro:
      'Des éléments chauffants mis en forme selon votre équipement : résistances formables, fil boudiné pour les fours, émetteurs infrarouge et tubes quartz pour chauffer sans contact, résistances souples en silicone pour les surfaces.',
    variants: [
      { slug: 'resistances-formables', name: 'Résistances formables', text: 'Mises en forme selon votre plan, pour les géométries complexes.' },
      { slug: 'fil-boudine', name: 'Fil boudiné', text: 'Spirales de fil résistif pour fours et éléments rayonnants.' },
      { slug: 'emetteurs-infrarouge', name: 'Émetteurs infrarouge', text: 'Pour le séchage et le chauffage de surfaces, sans chauffer l’air autour.', art: 'infrarouge' },
      { slug: 'tube-quartz', name: 'Résistances sous tube quartz', text: 'Montée en température rapide, chauffe sans contact.', art: 'infrarouge' },
      { slug: 'resistances-silicone', name: 'Résistances silicone', text: 'Souples, pour plaques, cuves et surfaces courbes. Existent en bâches pour fûts.', art: 'silicone' },
    ],
    applications: ['Fours et étuves', 'Séchage et thermoformage', 'Plaques, cuves et surfaces', 'Fûts de produits visqueux'],
    sectors: ['Métiers de bouche', 'Emballage industriel', 'Plasturgie', 'Industries à process chauffant'],
    quoteInfo: ['Modèle souhaité', 'Forme et dimensions (plan ou photo)', 'Surface ou produit à chauffer', ...standardQuote],
    faq: [
      { q: 'Pouvez-vous réparer un four avec du fil boudiné ?', a: 'Oui, nous fabriquons le fil boudiné aux dimensions de votre four d’après la pièce d’origine.' },
      { q: 'L’infrarouge convient-il à mon produit ?', a: 'Il convient bien aux surfaces et aux produits fins. Décrivez votre produit, nous vous orientons.' },
      { q: 'Une résistance silicone peut-elle se poser sur une surface courbe ?', a: 'Oui, elle est souple et s’adapte aux surfaces courbes.' },
    ],
    related: ['resistances-blindees', 'isolants', 'accessoires-regulation'],
    seo: 'Résistances chauffantes sur mesure : formables, fil boudiné, infrarouge, quartz, silicone. Casablanca.',
  },
  {
    slug: 'barillets',
    title: 'Résistances barillets',
    detail: 'Éléments compacts pour le chauffage de fluides et de surfaces.',
    art: 'barillet',
    tags: ['Standards', 'Sur mesure'],
    intro:
      'Les barillets sont des éléments chauffants compacts, utilisés lorsque l’encombrement est limité. Nous les fabriquons selon les dimensions et la puissance de votre application.',
    variants: [
      { slug: 'barillets-standards', name: 'Barillets standards', text: 'Formats courants pour le remplacement rapide.' },
      { slug: 'barillets-sur-mesure', name: 'Barillets sur mesure', text: 'Dimensions et raccordement adaptés à votre équipement.' },
    ],
    applications: ['Équipements compacts', 'Chauffage de fluides', 'Remplacement de pièces d’origine'],
    sectors: ['Industries à process chauffant', 'Métiers de bouche'],
    quoteInfo: ['Dimensions', 'Type de raccordement', 'Application', ...standardQuote],
    faq: [
      { q: 'Quelle température maximale ?', a: 'Elle dépend du modèle et de l’application : contactez-nous avec votre besoin, nous vous confirmons la solution adaptée.' },
    ],
    related: ['resistances-blindees', 'cartouches-chauffantes', 'accessoires-regulation'],
    seo: 'Résistances barillets standards et sur mesure. Fabrication à Casablanca.',
  },
  {
    slug: 'resistances-blindees',
    title: 'Résistances blindées',
    detail: 'Éléments tubulaires formés pour liquides, air, gaz et fours.',
    art: 'blindee',
    tags: ['Droites ou formées', 'En U', 'À ailettes'],
    intro:
      'La résistance blindée est un élément tubulaire robuste, formé selon la géométrie de votre appareil. Équipée d’ailettes, elle chauffe efficacement l’air et les gaz dans les étuves, gaines et batteries de chauffe.',
    variants: [
      { slug: 'blindees-droites-formees', name: 'Blindées droites ou formées', text: 'Droites, en U, en épingle ou cintrées selon votre plan.' },
      { slug: 'a-ailettes', name: 'À ailettes', text: 'Surface d’échange augmentée pour le chauffage de l’air et des gaz.' },
      { slug: 'fours-et-plaques', name: 'Pour fours et plaques', text: 'Formes spécifiques pour fours, plaques et équipements de cuisson.' },
      // The client has 10 models in this family: 7 names still to come (2026-12-05).
      ...placeholderTypes(4, 10),
    ],
    applications: ['Étuves et fours de séchage', 'Gaines et batteries de soufflage', 'Fours professionnels', 'Cuves et bacs'],
    sectors: ['Métiers de bouche', 'Presses chauffantes', 'Industries à process chauffant'],
    quoteInfo: ['Forme et dimensions (plan ou photo)', 'Diamètre du tube', 'Fluide chauffé : air, eau, huile', 'Type de sorties et de fixation', ...standardQuote],
    faq: [
      { q: 'Pouvez-vous fabriquer une forme particulière ?', a: 'Oui, nous cintrons l’élément selon votre plan ou d’après la pièce d’origine.' },
      { q: 'Quand choisir des ailettes ?', a: 'Pour chauffer de l’air ou un gaz : les ailettes améliorent l’échange de chaleur.' },
    ],
    related: ['thermoplongeurs', 'resistances-chauffantes', 'barillets'],
    seo: 'Résistances blindées et à ailettes sur mesure pour air, liquides et fours. Fabrication à Casablanca.',
  },
  {
    // Own product since 2026-12-05 (the client: "Thermoplongeurs is a type of product").
    slug: 'thermoplongeurs',
    title: 'Thermoplongeurs',
    detail: 'Chauffage direct des liquides : eau, huiles, bains de traitement.',
    art: 'thermoplongeur',
    tags: ['Bouchon fileté', 'Bride', 'À poser'],
    intro:
      'Le thermoplongeur plonge directement dans le liquide à chauffer. C’est la solution la plus efficace pour les cuves, bacs et réservoirs. Nous l’adaptons à votre liquide, à votre cuve et à votre mode de fixation.',
    variants: [
      { slug: 'bouchon-filete', name: 'À bouchon fileté', text: 'Se visse directement dans la paroi de la cuve.' },
      { slug: 'a-bride', name: 'À bride', text: 'Pour les puissances plus importantes et les grandes cuves.' },
      { slug: 'plongeurs-a-poser', name: 'Plongeurs à poser', text: 'Posés par le haut de la cuve, sans perçage de la paroi.' },
    ],
    applications: ['Bains de traitement de surface', 'Cuves d’eau et chauffe-eau industriels', 'Réservoirs d’huile', 'Bacs de lavage et de dégraissage'],
    sectors: ['Traitement de surface', 'Métiers de bouche', 'Industries à process chauffant'],
    quoteInfo: ['Liquide à chauffer', 'Type de fixation (filetage, bride, à poser)', 'Longueur plongeante', 'Matériau souhaité', ...standardQuote],
    faq: [
      { q: 'Quel matériau pour mon liquide ?', a: 'Le choix dépend du liquide (eau, huile, bain acide ou alcalin). Indiquez-nous le liquide et sa température, nous choisissons le matériau adapté.' },
      { q: 'Pouvez-vous ajouter un thermostat ?', a: 'Oui, le thermoplongeur peut être livré avec thermostat ou sonde pour réguler la température du bain.' },
    ],
    related: ['resistances-blindees', 'accessoires-regulation', 'barillets'],
    seo: 'Thermoplongeurs sur mesure à bouchon ou à bride pour cuves, bains et réservoirs. Fabrication à Casablanca.',
  },
  {
    slug: 'isolants',
    title: 'Isolants',
    detail: 'Isolant teflon adhesive et non adhesive.',
    art: 'isolation',
    tags: ['isolant teflon adhesive', 'isolant teflon non adhesive'],
    intro:
      'Les isolants protègent vos équipements et vos éléments chauffants : ils limitent les pertes de chaleur et isolent électriquement les parties sous tension.',
    // The client's models (2026-12-05). Spray moved to its own product and Pieds rideaux removed by the user (2026-12-09).
    variants: [
      { slug: 'isolant-teflon-adhesive', name: 'Isolant teflon adhesive', text: 'Description à compléter avec le client.' },
      { slug: 'isolant-teflon-non-adhesive', name: 'Isolant teflon non adhesive', text: 'Description à compléter avec le client.' },
      
    ],
    applications: ['Fourreaux de presses', 'Vannes et brides', 'Tuyauteries chaudes', 'Cuves'],
    sectors: ['Plasturgie', 'Industries à process chauffant'],
    quoteInfo: ['Modèle d’isolant', 'Dimensions de la pièce à isoler', 'Température de surface', 'Quantité'],
    faq: [
      { q: 'Quel gain en énergie ?', a: 'Il dépend de l’installation, mais isoler les surfaces chaudes réduit nettement les pertes et la chaleur dans l’atelier.' },
    ],
    related: ['colliers-mica', 'colliers-ceramique', 'resistances-chauffantes'],
    seo: 'Isolants en téflon adhésif et non adhésif. Casablanca.',
  },
  {
    // Was model 01 of Isolants until 2026-12-09: the user made it its own product, named "Spray",
    // listed with the products TRM makes (not with the resold accessories).
    slug: 'spray',
    title: 'Spray',
    detail: 'Sprays techniques : silicone, cire de protection pour moules et solvant nettoyant.',
    art: 'consommables',
    tags: ['Silicone', 'Protection des moules', 'Nettoyant'],
    intro:
      'Des sprays techniques en aérosol pour l’entretien de vos moules et de vos équipements : lubrifier, protéger et nettoyer.',
    // Three sprays from the client (2026-12-09). Texts drawn from the can labels, to confirm with the client.
    variants: [
      { slug: 'spray-silicone', name: 'Spray silicone', text: 'Silicone en aérosol.' },
      { slug: 'spray-cire-moule', name: 'Cire de protection pour moules', text: 'Protège les moules contre la corrosion. Séchage rapide, film sec et durable, ne se dissout pas dans l’eau.' },
      { slug: 'spray-solvant-nettoyant', name: 'Solvant nettoyant universel', text: 'Nettoie et dégraisse toutes les surfaces sans laisser de résidu.' },
    ],
    applications: ['Moules et outillages', 'Maintenance', 'Protection des pièces'],
    sectors: ['Plasturgie', 'Emballage industriel', 'Maintenance industrielle'],
    quoteInfo: ['Produit souhaité', 'Conditionnement', 'Quantité'],
    faq: [
      { q: 'Livrez-vous en petites quantités ?', a: 'Oui, contactez-nous pour connaître les conditionnements disponibles.' },
    ],
    related: ['isolants', 'consommables', 'accessoires-regulation'],
    seo: 'Sprays techniques : silicone, cire de protection pour moules, solvant nettoyant universel. Casablanca.',
  },
  {
    slug: 'cartouches-chauffantes',
    title: 'Cartouches chauffantes',
    detail: 'Chauffage localisé des moules, matrices et outillages.',
    art: 'cartouche',
    tags: ['Haute densité', 'Sorties sur mesure'],
    intro:
      'La cartouche chauffante s’insère dans un alésage pour chauffer une pièce métallique de l’intérieur. Compacte et précise, elle est idéale pour les moules, les plateaux de presse et les mâchoires de soudure.',
    variants: [
      { slug: 'haute-densite', name: 'Haute densité', text: 'Pour une puissance élevée dans un petit volume.' },
      { slug: 'sorties-droites-coudees', name: 'Sorties droites ou coudées', text: 'Fils, câbles ou gaines adaptés à l’encombrement de votre machine.' },
      { slug: 'thermocouple-integre', name: 'Avec thermocouple intégré', text: 'Pour mesurer la température au plus près de la chauffe.' },
      // The client has 5 models in this family: 2 names still to come (2026-12-05).
      ...placeholderTypes(4, 5),
    ],
    applications: ['Moules d’injection et de thermoformage', 'Plateaux de presses chauffantes', 'Mâchoires de soudure d’emballage', 'Outillages et matrices'],
    sectors: ['Plasturgie', 'Presses chauffantes', 'Emballage industriel'],
    quoteInfo: ['Diamètre et longueur', 'Type et longueur des sorties', 'Alésage de la pièce', ...standardQuote],
    faq: [
      { q: 'Faut-il un ajustement précis ?', a: 'Oui, un bon ajustement dans l’alésage améliore l’échange de chaleur et la durée de vie de la cartouche.' },
      { q: 'Pouvez-vous fournir de petites quantités ?', a: 'Oui, nous fabriquons à l’unité comme en série.' },
    ],
    related: ['colliers-mica', 'accessoires-regulation', 'resistances-chauffantes'],
    seo: 'Cartouches chauffantes sur mesure pour moules, presses et soudure. Fabrication à Casablanca.',
  },
  {
    // Own product since 2026-12-05 (the client: "the last product is Thermocouples et sondes, 4 types").
    // The 4 model names below are our guesses, to confirm with the client.
    slug: 'thermocouples-sondes',
    title: 'Thermocouples et sondes',
    detail: 'Mesure de la température des moules, fourreaux, bains et fours.',
    art: 'sonde',
    tags: ['Thermocouples', 'Sondes', 'Sur mesure'],
    intro:
      'Le thermocouple ou la sonde mesure la température au plus près de la chauffe et la transmet au régulateur. Nous les fabriquons à la longueur, au diamètre et à la fixation de votre équipement.',
    variants: [
      { slug: 'thermocouples-type-k', name: 'Thermocouples type K', text: 'Couple nickel-chrome / nickel-aluminium. Le plus polyvalent, pour une large plage de températures : fours, étuves, process.' },
      { slug: 'thermocouples-type-j', name: 'Thermocouples type J', text: 'Couple fer / constantan. Très utilisé en plasturgie, sur les moules, fourreaux et buses.' },
      { slug: 'thermocouples-type-pt100', name: 'Sondes PT100', text: 'Sonde à résistance de platine, 100 Ω à 0 °C. Pour une mesure précise et stable dans les bains, cuves et process.' },
      { slug: 'thermocouples-type-pt1000', name: 'Sondes PT1000', text: 'Sonde à résistance de platine, 1 000 Ω à 0 °C. Moins sensible à la longueur du câble que la PT100.' },
    ],
    applications: ['Moules et outillages', 'Fourreaux et buses de presses', 'Bains et cuves', 'Fours et étuves'],
    sectors: ['Plasturgie', 'Traitement de surface', 'Industries à process chauffant'],
    quoteInfo: ['Type de capteur (thermocouple J, K ou sonde PT100, PT1000)', 'Diamètre et longueur de la canne', 'Type de fixation', 'Longueur et type du câble', 'Quantité', 'Photo ou plan de la pièce'],
    faq: [
      { q: 'Pouvez-vous reproduire un thermocouple existant ?', a: 'Oui. Envoyez-nous une photo avec ses dimensions et sa référence, ou apportez la pièce.' },
      { q: 'Fournissez-vous aussi le régulateur ?', a: 'Oui, nous pouvons fournir l’ensemble : élément chauffant, thermocouple ou sonde, et régulateur.' },
    ],
    related: ['cartouches-chauffantes', 'colliers-mica', 'accessoires-regulation'],
    seo: 'Thermocouples et sondes de température sur mesure pour moules, presses, bains et fours. Casablanca.',
  },
  {
    group: 'accessoires',
    slug: 'accessoires-regulation',
    title: 'Accessoires et régulation',
    detail: 'Thermostats, régulateurs, sondes, câbles, prises et bornes.',
    art: 'accessoires',
    tags: ['Thermostats', 'Sondes', 'Câbles'],
    intro:
      'Une résistance a besoin d’être bien raccordée et bien régulée. Nous fournissons les accessoires pour installer, piloter et sécuriser vos éléments chauffants.',
    variants: [
      { slug: 'regulation', name: 'Régulation', text: 'Thermostats, régulateurs de température et sondes.' },
      { slug: 'raccordement', name: 'Raccordement', text: 'Prises, bornes, câbles et gaines haute température.' },
    ],
    applications: ['Régulation de bains et de cuves', 'Contrôle de température des moules', 'Raccordement des résistances', 'Remplacement de pièces'],
    sectors: ['Tous secteurs'],
    quoteInfo: ['Type d’accessoire', 'Plage de température', 'Tension et intensité', 'Quantité'],
    faq: [
      { q: 'Pouvez-vous livrer la résistance avec sa régulation ?', a: 'Oui, nous pouvons fournir l’ensemble : élément chauffant, sonde et régulateur.' },
    ],
    related: ['resistances-blindees', 'cartouches-chauffantes', 'colliers-mica'],
    seo: 'Thermostats, régulateurs, sondes, câbles et accessoires pour résistances chauffantes. Casablanca.',
  },
  {
    group: 'accessoires',
    slug: 'consommables',
    title: 'Consommables',
    detail: 'Anti-adhérent silicone, graisses haute température et alimentaires.',
    art: 'consommables',
    tags: ['Anti-adhérent', 'Graisses'],
    intro:
      'Les consommables pour l’entretien de vos équipements chauffants et de production : produits anti-adhérents et graisses adaptées aux hautes températures et au contact alimentaire.',
    variants: [
      { slug: 'anti-adherent-silicone', name: 'Anti-adhérent au silicone', text: 'Pour faciliter le démoulage et éviter les collages.' },
      { slug: 'graisses-haute-temperature', name: 'Graisses haute température', text: 'Pour les pièces mécaniques exposées à la chaleur.' },
      { slug: 'graisses-alimentaires', name: 'Graisses alimentaires', text: 'Pour les équipements en contact avec les aliments.' },
    ],
    applications: ['Moules et outillages', 'Machines d’emballage', 'Équipements agroalimentaires', 'Maintenance'],
    sectors: ['Plasturgie', 'Métiers de bouche', 'Emballage industriel'],
    quoteInfo: ['Produit souhaité', 'Conditionnement', 'Quantité'],
    faq: [
      { q: 'Livrez-vous en petites quantités ?', a: 'Oui, contactez-nous pour connaître les conditionnements disponibles.' },
    ],
    related: ['accessoires-regulation', 'cartouches-chauffantes', 'colliers-mica'],
    seo: 'Anti-adhérent silicone, graisses haute température et alimentaires. Casablanca.',
  },
]

// Final domain: types still waiting for their name are left out everywhere (pages, cards, sitemap, configurator).
export const productFamilies: Product[] = allFamilies
  .filter((p) => !isIndexable || !p.placeholder)
  .map((p) => ({
    ...p,
    variants: !isIndexable ? p.variants : p.variants.filter((v) => !v.placeholder),
  }))

// The products TRM makes (catalogue grid, home, menu) and the resold accessories.
export const mainFamilies = productFamilies.filter((p) => !p.group)
export const accessoryFamilies = productFamilies.filter((p) => p.group === 'accessoires')

export const getProduct = (slug: string) => productFamilies.find((p) => p.slug === slug)

export const getProductType = (familySlug: string, typeSlug: string) => {
  const family = getProduct(familySlug)
  const type = family?.variants.find((v) => v.slug === typeSlug)
  return family && type ? { family, type } : undefined
}
