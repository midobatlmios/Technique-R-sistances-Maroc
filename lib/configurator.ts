// Online configurator: the visitor describes the heating element they need, sees it drawn to
// their dimensions, and sends it as a pre-filled quote request.
//
// The ranges below are only the limits of the sliders (what the drawing can show), not product
// specifications. Anything outside them is handled by the "décrivez-le dans votre demande" note.
//
// Products follow the client's real products (2026-12-05): their 7 in their order, + Thermoplongeur and Thermocouple/sonde.
// Models: the visitor also picks the model, taken from the family's `variants` in lib/products.ts, so a
// model added there shows up here automatically. A model can change the plan, the dimensions or the
// power range (`models`): e.g. the thermoplongeur models of Résistances blindées are drawn as thermoplongeurs.

import { getProduct, type ProductType } from '@/lib/products'

export type ConfigType = 'collier' | 'collier-ceramique' | 'chauffante' | 'barillet' | 'blindee' | 'thermoplongeur' | 'isolants' | 'cartouche' | 'sonde'
export type DrawingKey = 'cartouche' | 'collier' | 'barillet' | 'thermoplongeur' | 'blindee' | 'silicone' | 'isolation' | 'sonde'

export type NumberField = { key: string; label: string; short: string; unit: string; min: number; max: number; step: number; default: number }
export type ChoiceField = { key: string; label: string; options: { value: string; label: string }[]; default: string }
type PowerRange = { min: number; max: number; step: number; default: number }

// What a model changes compared to its product. `choice` is the drawing option it implies (hidden).
export type ModelSettings = {
  dims?: NumberField[]
  power?: PowerRange
  surface?: (v: Record<string, number>) => number
  drawing?: DrawingKey
  choice?: string
  // A visible choice of its own (replaces the product's), e.g. the versions of one thermocouple type.
  options?: ChoiceField
}

export type ConfigDef = {
  type: ConfigType
  name: string
  productSlug: string
  hint: string
  drawing: DrawingKey
  dims: NumberField[]
  choice?: ChoiceField
  // Absent for products that are not electrical (insulation): no "Alimentation" step.
  power?: PowerRange
  // Heated surface in cm² from the dimensions (for the surface load), when it can be computed.
  surface?: (v: Record<string, number>) => number
  models?: Record<string, ModelSettings>
}

const tube = (v: Record<string, number>) => Math.PI * (v.d / 10) * (v.l / 10)
const flat = (v: Record<string, number>) => (v.l / 10) * (v.w / 10)

const straight: ModelSettings = { choice: 'droite' }

// Versions of the thermocouples and probes. Values are the names of the client's photo folders.
// "ph" is the client's own word: no standard meaning found; read as a probe with a connection head
// (to confirm with the client, 2026-12-09).
const thermocoupleVersions: ChoiceField = {
  key: 'version',
  label: 'Version',
  options: [
    { value: 'fil', label: 'À fil' },
    { value: 'ph', label: 'Plongeur à tête' },
    { value: 'raccord-du-fixation', label: 'À raccord de fixation' },
  ],
  default: 'raccord-du-fixation', // the version with photos (2026-12-09)
}
const wireCount: ChoiceField = {
  key: 'fils',
  label: 'Montage',
  options: [
    { value: '2fil', label: '2 fils' },
    { value: '3fil', label: '3 fils' },
    { value: '4fil', label: '4 fils' },
  ],
  default: '3fil',
}

const allDefs: ConfigDef[] = [
  {
    type: 'collier',
    name: 'Collier mica',
    productSlug: 'colliers-mica',
    hint: 'Pour fourreaux, buses et tuyauteries : se serre autour de la pièce.',
    drawing: 'collier',
    dims: [
      { key: 'd', label: 'Diamètre intérieur', short: 'Ø int.', unit: 'mm', min: 25, max: 600, step: 1, default: 60 },
      { key: 'w', label: 'Largeur', short: 'l', unit: 'mm', min: 20, max: 200, step: 1, default: 50 },
    ],
    power: { min: 100, max: 5000, step: 10, default: 600 },
    surface: (v) => Math.PI * (v.d / 10) * (v.w / 10),
  },
  {
    type: 'collier-ceramique',
    name: 'Collier céramique',
    productSlug: 'colliers-ceramique',
    hint: 'Pour les applications plus chaudes : se serre autour du fourreau ou de la buse.',
    drawing: 'collier',
    dims: [
      { key: 'd', label: 'Diamètre intérieur', short: 'Ø int.', unit: 'mm', min: 25, max: 600, step: 1, default: 60 },
      { key: 'w', label: 'Largeur', short: 'l', unit: 'mm', min: 20, max: 200, step: 1, default: 50 },
    ],
    power: { min: 100, max: 5000, step: 10, default: 800 },
    surface: (v) => Math.PI * (v.d / 10) * (v.w / 10),
  },
  {
    type: 'chauffante',
    name: 'Résistance chauffante',
    productSlug: 'resistances-chauffantes',
    hint: 'Formable, fil boudiné, infrarouge, quartz ou silicone : choisissez le modèle.',
    drawing: 'blindee',
    dims: [
      { key: 'd', label: 'Diamètre', short: 'Ø', unit: 'mm', min: 6, max: 16, step: 0.5, default: 8.5 },
      { key: 'l', label: 'Longueur', short: 'L', unit: 'mm', min: 200, max: 3000, step: 10, default: 800 },
    ],
    power: { min: 50, max: 10000, step: 10, default: 1000 },
    surface: tube,
    models: {
      'fil-boudine': straight,
      'emetteurs-infrarouge': straight,
      'tube-quartz': straight,
      'resistances-silicone': {
        drawing: 'silicone',
        dims: [
          { key: 'l', label: 'Longueur', short: 'L', unit: 'mm', min: 50, max: 1500, step: 5, default: 300 },
          { key: 'w', label: 'Largeur', short: 'l', unit: 'mm', min: 50, max: 1000, step: 5, default: 200 },
        ],
        power: { min: 50, max: 3000, step: 10, default: 300 },
        surface: flat,
      },
    },
  },
  {
    type: 'barillet',
    name: 'Résistance barillet',
    productSlug: 'barillets',
    hint: 'Élément compact, quand la place est limitée : standard ou sur mesure.',
    drawing: 'barillet',
    dims: [
      { key: 'd', label: 'Diamètre', short: 'Ø', unit: 'mm', min: 20, max: 200, step: 1, default: 60 },
      { key: 'h', label: 'Hauteur', short: 'H', unit: 'mm', min: 20, max: 300, step: 1, default: 80 },
    ],
    power: { min: 50, max: 5000, step: 10, default: 500 },
  },
  {
    type: 'blindee',
    name: 'Résistance blindée',
    productSlug: 'resistances-blindees',
    hint: 'Élément tubulaire pour l’air, les liquides et les fours. Les thermoplongeurs plongent dans la cuve.',
    drawing: 'blindee',
    dims: [
      { key: 'd', label: 'Diamètre du tube', short: 'Ø', unit: 'mm', min: 6, max: 16, step: 0.5, default: 8.5 },
      { key: 'l', label: 'Longueur développée', short: 'L dév.', unit: 'mm', min: 200, max: 3000, step: 10, default: 800 },
    ],
    power: { min: 100, max: 6000, step: 10, default: 1000 },
    surface: tube,
  },
  {
    type: 'thermoplongeur',
    name: 'Thermoplongeur',
    productSlug: 'thermoplongeurs',
    hint: 'Pour chauffer un liquide directement dans la cuve.',
    drawing: 'thermoplongeur',
    dims: [
      { key: 'l', label: 'Longueur immergée', short: 'L', unit: 'mm', min: 150, max: 2000, step: 10, default: 400 },
      { key: 'n', label: 'Nombre d’épingles', short: 'n', unit: '', min: 1, max: 3, step: 1, default: 3 },
    ],
    power: { min: 500, max: 15000, step: 50, default: 3000 },
    // The model sets the fixation drawn on the plan.
    models: {
      'bouchon-filete': { choice: 'bouchon' },
      'a-bride': { choice: 'bride' },
      'plongeurs-a-poser': { choice: 'bouchon' },
    },
  },
  {
    type: 'isolants',
    name: 'Isolant',
    productSlug: 'isolants',
    hint: 'Spray silicone, talon ou pieds rideaux : choisissez le modèle.',
    drawing: 'isolation',
    dims: [
      { key: 'l', label: 'Longueur', short: 'L', unit: 'mm', min: 100, max: 3000, step: 10, default: 600 },
      { key: 'w', label: 'Largeur', short: 'l', unit: 'mm', min: 50, max: 2000, step: 10, default: 300 },
      { key: 'ep', label: 'Épaisseur', short: 'Ep.', unit: 'mm', min: 1, max: 100, step: 1, default: 10 },
    ],
  },
  {
    type: 'cartouche',
    name: 'Cartouche chauffante',
    productSlug: 'cartouches-chauffantes',
    hint: 'Pour moules, matrices et plateaux : se glisse dans un perçage.',
    drawing: 'cartouche',
    dims: [
      { key: 'd', label: 'Diamètre', short: 'Ø', unit: 'mm', min: 6, max: 30, step: 0.5, default: 12.5 },
      { key: 'l', label: 'Longueur', short: 'L', unit: 'mm', min: 30, max: 1000, step: 5, default: 150 },
    ],
    choice: {
      key: 'sortie',
      label: 'Sortie des fils',
      options: [{ value: 'droite', label: 'Droite' }, { value: 'coudee', label: 'Coudée 90°' }],
      default: 'droite',
    },
    power: { min: 50, max: 3000, step: 10, default: 400 },
    surface: tube,
  },
  {
    type: 'sonde',
    name: 'Thermocouple / sonde',
    productSlug: 'thermocouples-sondes',
    hint: 'Pour mesurer la température au plus près de la chauffe.',
    drawing: 'sonde',
    dims: [
      { key: 'd', label: 'Diamètre de la canne', short: 'Ø', unit: 'mm', min: 1, max: 12, step: 0.5, default: 6 },
      { key: 'l', label: 'Longueur de la canne', short: 'L', unit: 'mm', min: 20, max: 1000, step: 5, default: 100 },
      { key: 'c', label: 'Longueur du câble', short: 'Câble', unit: 'mm', min: 100, max: 5000, step: 50, default: 1000 },
    ],
    // Not a heating element: no "Alimentation" step. Each model has its own versions (client's folders,
    // 2026-12-09: public/produits/thermocouples-sondes/<type>/<version>/), which also set the plan's fixation.
    models: {
      'thermocouples-type-k': { options: thermocoupleVersions },
      'thermocouples-type-j': { options: thermocoupleVersions },
      'thermocouples-type-pt100': { options: wireCount },
      'thermocouples-type-pt1000': { options: wireCount },
    },
  },
]

// A configurator product whose family is hidden (placeholder family on the final domain) is left out too.
export const configDefs: ConfigDef[] = allDefs.filter((d) => getProduct(d.productSlug))

export const voltages = [
  { value: '230 V mono', volts: 230, phases: 1 },
  { value: '400 V tri', volts: 400, phases: 3 },
  { value: '24 V', volts: 24, phases: 1 },
  { value: 'Autre', volts: 0, phases: 1 },
] as const

export type Config = {
  type: ConfigType
  values: Record<string, number>
  choice: string
  model: string
  voltage: string
  power: number
  quantity: number
}

export const getDef = (type: string) => configDefs.find((d) => d.type === type)

// Models (product types) offered for a configurator product.
export const getModels = (def: ConfigDef): ProductType[] => getProduct(def.productSlug)?.variants ?? []

// The product's settings with those of the chosen model applied (dimensions, power, plan).
export function resolveDef(c: Pick<Config, 'type' | 'model'>): ConfigDef {
  const base = getDef(c.type) ?? configDefs[0]
  const m = base.models?.[c.model]
  if (!m) return base
  const { choice: _choice, options, ...rest } = m
  return { ...base, ...rest, ...(options ? { choice: options } : {}) }
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

// Applies a model: its plan, dimensions and power range (values kept when the field stays the same).
export function withModel(c: Config, model: string): Config {
  const base = getDef(c.type) ?? configDefs[0]
  if (!getModels(base).some((m) => m.slug === model)) return c
  const def = resolveDef({ type: c.type, model })
  const prev = resolveDef(c)
  const values = Object.fromEntries(
    def.dims.map((f) => {
      const same = prev.dims.find((p) => p.key === f.key && p.label === f.label)
      return [f.key, same && c.values[f.key] !== undefined ? clamp(c.values[f.key], f.min, f.max) : f.default]
    }),
  )
  const samePower = prev.power && def.power && prev.power.max === def.power.max && prev.power.min === def.power.min
  const choice = base.models?.[model]?.choice ?? (def.choice ? (def.choice.options.some((o) => o.value === c.choice) ? c.choice : def.choice.default) : '')
  return { ...c, model, values, choice, power: def.power ? (samePower ? c.power : def.power.default) : 0 }
}

export function withChoice(c: Config, choice: string): Config {
  return { ...c, choice }
}

export function defaultConfig(type: ConfigType = configDefs[0].type): Config {
  const def = getDef(type) ?? configDefs[0]
  const blank: Config = {
    type: def.type,
    values: Object.fromEntries(def.dims.map((f) => [f.key, f.default])),
    choice: def.choice?.default ?? '',
    model: '',
    voltage: voltages[0].value,
    power: def.power?.default ?? 0,
    quantity: 1,
  }
  const first = getModels(def)[0]?.slug
  return first ? withModel(blank, first) : blank
}

// Links made before the catalogue was reorganised (2026-12-05).
const legacyTypes: Record<string, { type: ConfigType; model?: string }> = {
  silicone: { type: 'chauffante', model: 'resistances-silicone' },
  isolation: { type: 'isolants' },
}

// Rebuilds a configuration from URL parameters, ignoring anything invalid.
export function configFromParams(input: Record<string, string | string[] | undefined>): Config {
  let params = input
  const one = (k: string) => (typeof params[k] === 'string' ? (params[k] as string) : undefined)
  // Thermoplongeur models briefly lived under Résistance blindée (?type=blindee&m=thermoplongeurs-a-bride).
  const blindeeThermo = one('type') === 'blindee' ? one('m')?.match(/^thermoplongeurs-(bouchon-filete|a-bride|a-poser)$/) : null
  if (blindeeThermo) {
    params = { ...params, type: 'thermoplongeur', m: blindeeThermo[1] === 'a-poser' ? 'plongeurs-a-poser' : blindeeThermo[1] }
  }
  const legacy = legacyTypes[one('type') ?? '']
  const base = getDef(legacy?.type ?? one('type') ?? '') ?? configDefs[0]
  let config = defaultConfig(base.type)
  const oldThermo = one('type') === 'thermoplongeur' && !one('m') && one('opt') === 'bride' ? 'a-bride' : undefined
  const model = one('m') ?? oldThermo ?? legacy?.model
  if (model) config = withModel(config, model)
  const def = resolveDef(config)
  for (const f of def.dims) {
    const n = Number(one(f.key))
    if (Number.isFinite(n) && one(f.key)) config.values[f.key] = clamp(n, f.min, f.max)
  }
  const choice = one('opt')
  if (def.choice && choice && def.choice.options.some((o) => o.value === choice)) config.choice = choice
  const voltage = one('u')
  if (voltage && voltages.some((v) => v.value === voltage)) config.voltage = voltage
  const power = Number(one('p'))
  if (def.power && Number.isFinite(power) && one('p')) config.power = clamp(power, def.power.min, def.power.max)
  const qty = Number(one('q'))
  if (Number.isInteger(qty) && qty > 0) config.quantity = Math.min(qty, 100000)
  return config
}

export function configToParams(c: Config): URLSearchParams {
  const p = new URLSearchParams({ type: c.type })
  for (const [k, v] of Object.entries(c.values)) p.set(k, String(v))
  if (c.model) p.set('m', c.model)
  if (c.choice && resolveDef(c).choice) p.set('opt', c.choice)
  if (resolveDef(c).power) {
    p.set('u', c.voltage)
    p.set('p', String(c.power))
  }
  p.set('q', String(c.quantity))
  return p
}

export const formatNumber = (n: number, digits = 1) =>
  n.toLocaleString('fr-FR', { maximumFractionDigits: digits, minimumFractionDigits: 0 })

// Values derived from the configuration (plain physics, shown as indications).
export function computed(c: Config) {
  const def = resolveDef(c)
  const v = voltages.find((x) => x.value === c.voltage)
  const current = def.power && v && v.volts ? c.power / (v.volts * (v.phases === 3 ? Math.sqrt(3) : 1)) : undefined
  const surface = def.surface?.(c.values)
  const load = def.power && surface ? c.power / surface : undefined
  return { def, current, load }
}

export function describe(c: Config) {
  const def = resolveDef(c)
  const dims = def.dims.map((f) => `${f.short} ${formatNumber(c.values[f.key])}${f.unit ? ` ${f.unit}` : ''}`).join(' × ')
  const option = def.choice?.options.find((o) => o.value === c.choice)?.label
  const model = getModels(def).find((m) => m.slug === c.model)
  return { def, dims, option, model }
}

// Pre-filled quote request on the contact page.
export function quoteHref(c: Config) {
  const { def, dims, option, model } = describe(c)
  const lines = [
    `Configuration en ligne : ${def.name}`,
    model && `Modèle : ${model.name}`,
    `Dimensions : ${dims}`,
    option && `${def.choice?.label} : ${option}`,
    def.power
      ? `Tension : ${c.voltage} · Puissance : ${formatNumber(c.power, 0)} W · Quantité : ${c.quantity}`
      : `Quantité : ${c.quantity}`,
    '',
    'Application (ce qui est chauffé, température visée) : ',
  ].filter((l): l is string => typeof l === 'string')
  const params = new URLSearchParams({
    produit: def.productSlug,
    dimensions: dims + (option ? ` · ${option}` : ''),
    quantite: String(c.quantity),
    message: lines.join('\n'),
  })
  if (def.power) {
    params.set('tension', c.voltage)
    params.set('puissance', `${formatNumber(c.power, 0)} W`)
  }
  return `/contact?${params.toString()}#devis`
}

export function whatsappText(c: Config) {
  const { def, dims, option, model } = describe(c)
  return [
    `Bonjour, je souhaite un devis pour : ${def.name}${model ? ` (${model.name})` : ''}`,
    `Dimensions : ${dims}${option ? ` · ${option}` : ''}`,
    def.power
      ? `Tension : ${c.voltage} · Puissance : ${formatNumber(c.power, 0)} W · Quantité : ${c.quantity}`
      : `Quantité : ${c.quantity}`,
  ].join('\n')
}
