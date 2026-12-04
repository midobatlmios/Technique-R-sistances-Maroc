// Online configurator: the visitor describes the heating element they need, sees it drawn to
// their dimensions, and sends it as a pre-filled quote request.
//
// The ranges below are only the limits of the sliders (what the drawing can show), not product
// specifications. Anything outside them is handled by the "décrivez-le dans votre demande" note.

export type ConfigType = 'cartouche' | 'collier' | 'thermoplongeur' | 'blindee' | 'silicone'

export type NumberField = { key: string; label: string; short: string; unit: string; min: number; max: number; step: number; default: number }
export type ChoiceField = { key: string; label: string; options: { value: string; label: string }[]; default: string }

export type ConfigDef = {
  type: ConfigType
  name: string
  productSlug: string
  hint: string
  dims: NumberField[]
  choice?: ChoiceField
  power: { min: number; max: number; step: number; default: number }
  // Heated surface in cm² from the dimensions (for the surface load), when it can be computed.
  surface?: (v: Record<string, number>) => number
}

export const configDefs: ConfigDef[] = [
  {
    type: 'cartouche',
    name: 'Cartouche chauffante',
    productSlug: 'cartouches-chauffantes',
    hint: 'Pour moules, matrices et plateaux : se glisse dans un perçage.',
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
    surface: (v) => Math.PI * (v.d / 10) * (v.l / 10),
  },
  {
    type: 'collier',
    name: 'Collier chauffant',
    productSlug: 'colliers-chauffants',
    hint: 'Pour fourreaux, buses et tuyauteries : se serre autour de la pièce.',
    dims: [
      { key: 'd', label: 'Diamètre intérieur', short: 'Ø int.', unit: 'mm', min: 25, max: 600, step: 1, default: 60 },
      { key: 'w', label: 'Largeur', short: 'l', unit: 'mm', min: 20, max: 200, step: 1, default: 50 },
    ],
    choice: {
      key: 'isolant',
      label: 'Isolant',
      options: [{ value: 'mica', label: 'Mica' }, { value: 'ceramique', label: 'Céramique' }],
      default: 'mica',
    },
    power: { min: 100, max: 5000, step: 10, default: 600 },
    surface: (v) => Math.PI * (v.d / 10) * (v.w / 10),
  },
  {
    type: 'thermoplongeur',
    name: 'Thermoplongeur',
    productSlug: 'thermoplongeurs',
    hint: 'Pour chauffer un liquide directement dans la cuve.',
    dims: [
      { key: 'l', label: 'Longueur immergée', short: 'L', unit: 'mm', min: 150, max: 2000, step: 10, default: 400 },
      { key: 'n', label: 'Nombre d’épingles', short: 'n', unit: '', min: 1, max: 3, step: 1, default: 3 },
    ],
    choice: {
      key: 'raccord',
      label: 'Fixation',
      options: [
        { value: 'bouchon', label: 'Bouchon fileté' },
        { value: 'bride', label: 'Bride' },
      ],
      default: 'bouchon',
    },
    power: { min: 500, max: 15000, step: 50, default: 3000 },
  },
  {
    type: 'blindee',
    name: 'Résistance blindée',
    productSlug: 'resistances-blindees-ailettes',
    hint: 'Élément tubulaire pour l’air, les liquides et les fours.',
    dims: [
      { key: 'd', label: 'Diamètre du tube', short: 'Ø', unit: 'mm', min: 6, max: 16, step: 0.5, default: 8.5 },
      { key: 'l', label: 'Longueur développée', short: 'L dév.', unit: 'mm', min: 200, max: 3000, step: 10, default: 800 },
    ],
    choice: {
      key: 'forme',
      label: 'Forme',
      options: [
        { value: 'droite', label: 'Droite' },
        { value: 'u', label: 'En U' },
        { value: 'w', label: 'En W' },
      ],
      default: 'u',
    },
    power: { min: 100, max: 6000, step: 10, default: 1000 },
    surface: (v) => Math.PI * (v.d / 10) * (v.l / 10),
  },
  {
    type: 'silicone',
    name: 'Résistance silicone',
    productSlug: 'resistances-silicone',
    hint: 'Tapis souple qui se colle sur une surface plane ou une cuve.',
    dims: [
      { key: 'l', label: 'Longueur', short: 'L', unit: 'mm', min: 50, max: 1500, step: 5, default: 300 },
      { key: 'w', label: 'Largeur', short: 'l', unit: 'mm', min: 50, max: 1000, step: 5, default: 200 },
    ],
    power: { min: 50, max: 3000, step: 10, default: 300 },
    surface: (v) => (v.l / 10) * (v.w / 10),
  },
]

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
  voltage: string
  power: number
  quantity: number
}

export const getDef = (type: string) => configDefs.find((d) => d.type === type)

export function defaultConfig(type: ConfigType = 'cartouche'): Config {
  const def = getDef(type) ?? configDefs[0]
  return {
    type: def.type,
    values: Object.fromEntries(def.dims.map((f) => [f.key, f.default])),
    choice: def.choice?.default ?? '',
    voltage: voltages[0].value,
    power: def.power.default,
    quantity: 1,
  }
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

// Rebuilds a configuration from URL parameters, ignoring anything invalid.
export function configFromParams(params: Record<string, string | string[] | undefined>): Config {
  const one = (k: string) => (typeof params[k] === 'string' ? (params[k] as string) : undefined)
  const def = getDef(one('type') ?? '') ?? configDefs[0]
  const config = defaultConfig(def.type)
  for (const f of def.dims) {
    const n = Number(one(f.key))
    if (Number.isFinite(n) && one(f.key)) config.values[f.key] = clamp(n, f.min, f.max)
  }
  const choice = one('opt')
  if (def.choice && choice && def.choice.options.some((o) => o.value === choice)) config.choice = choice
  const voltage = one('u')
  if (voltage && voltages.some((v) => v.value === voltage)) config.voltage = voltage
  const power = Number(one('p'))
  if (Number.isFinite(power) && one('p')) config.power = clamp(power, def.power.min, def.power.max)
  const qty = Number(one('q'))
  if (Number.isInteger(qty) && qty > 0) config.quantity = Math.min(qty, 100000)
  return config
}

export function configToParams(c: Config): URLSearchParams {
  const p = new URLSearchParams({ type: c.type })
  for (const [k, v] of Object.entries(c.values)) p.set(k, String(v))
  if (c.choice) p.set('opt', c.choice)
  p.set('u', c.voltage)
  p.set('p', String(c.power))
  p.set('q', String(c.quantity))
  return p
}

export const formatNumber = (n: number, digits = 1) =>
  n.toLocaleString('fr-FR', { maximumFractionDigits: digits, minimumFractionDigits: 0 })

// Values derived from the configuration (plain physics, shown as indications).
export function computed(c: Config) {
  const def = getDef(c.type) ?? configDefs[0]
  const v = voltages.find((x) => x.value === c.voltage)
  const current = v && v.volts ? c.power / (v.volts * (v.phases === 3 ? Math.sqrt(3) : 1)) : undefined
  const surface = def.surface?.(c.values)
  const load = surface ? c.power / surface : undefined
  return { def, current, load }
}

export function describe(c: Config) {
  const def = getDef(c.type) ?? configDefs[0]
  const dims = def.dims.map((f) => `${f.short} ${formatNumber(c.values[f.key])}${f.unit ? ` ${f.unit}` : ''}`).join(' × ')
  const option = def.choice?.options.find((o) => o.value === c.choice)?.label
  return { def, dims, option }
}

// Pre-filled quote request on the contact page.
export function quoteHref(c: Config) {
  const { def, dims, option } = describe(c)
  const lines = [
    `Configuration en ligne : ${def.name}`,
    `Dimensions : ${dims}`,
    option && `${def.choice?.label} : ${option}`,
    `Tension : ${c.voltage} · Puissance : ${formatNumber(c.power, 0)} W · Quantité : ${c.quantity}`,
    '',
    'Application (ce qui est chauffé, température visée) : ',
  ].filter((l): l is string => typeof l === 'string')
  const params = new URLSearchParams({
    produit: def.productSlug,
    dimensions: dims + (option ? ` · ${option}` : ''),
    tension: c.voltage,
    puissance: `${formatNumber(c.power, 0)} W`,
    quantite: String(c.quantity),
    message: lines.join('\n'),
  })
  return `/contact?${params.toString()}#devis`
}

export function whatsappText(c: Config) {
  const { def, dims, option } = describe(c)
  return [
    `Bonjour, je souhaite un devis pour : ${def.name}`,
    `Dimensions : ${dims}${option ? ` · ${option}` : ''}`,
    `Tension : ${c.voltage} · Puissance : ${formatNumber(c.power, 0)} W · Quantité : ${c.quantity}`,
  ].join('\n')
}
