'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { formatNumber, resolveDef, type Config, type DrawingKey } from '@/lib/configurator'

// Live technical drawing of the configured heating element, on a dark "plan" background.
// Proportions follow the entered dimensions (log scale, so 30 mm and 1000 mm both fit),
// and the dimension lines show the real values.

const OUT = '#d6d6d1' // outlines
const BODY = '#1d1d1d'
const BODY2 = '#2b2b2b'
const DIM = '#8c8c87'
const W = 640
const H = 400

const logMap = (v: number, min: number, max: number, a: number, b: number) =>
  a + (Math.log(Math.max(v, min) / min) / Math.log(max / min)) * (b - a)
const linMap = (v: number, min: number, max: number, a: number, b: number) => a + ((v - min) / (max - min)) * (b - a)

const HEAT = '#ff4a4c' // heating wire (brand red, readable on the dark plan)

// Text scale: labels are drawn larger on phones, where the plan is shown at half size.
const TextScale = createContext(1)

function Label({ x: wanted, y, text }: { x: number; y: number; text: string }) {
  const k = useContext(TextScale)
  const w = text.length * 7.4 * k + 16
  const x = Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, wanted)) // keep it inside the plan
  const h = 22 * k
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={3} fill="#0d0d0d" stroke={DIM} strokeWidth={1} />
      <text x={x} y={y + 4.5 * k} textAnchor="middle" className="cfg-dim-text" style={{ fontSize: 13 * k }}>{text}</text>
    </g>
  )
}

// Horizontal dimension line between x1 and x2 at height y, with extension lines from `from`.
function HDim({ x1, x2, y, from, label }: { x1: number; x2: number; y: number; from: number; label: string }) {
  const dir = y > from ? 1 : -1
  return (
    <g>
      <path d={`M${x1} ${from + dir * 6} V${y + dir * 8} M${x2} ${from + dir * 6} V${y + dir * 8}`} stroke={DIM} strokeWidth={1} />
      <path d={`M${x1} ${y} H${x2}`} stroke={DIM} strokeWidth={1.2} markerStart="url(#cfg-arrow)" markerEnd="url(#cfg-arrow)" />
      <Label x={(x1 + x2) / 2} y={y} text={label} />
    </g>
  )
}

function VDim({ y1, y2, x, from, label }: { y1: number; y2: number; x: number; from: number; label: string }) {
  const dir = x > from ? 1 : -1
  return (
    <g>
      <path d={`M${from + dir * 6} ${y1} H${x + dir * 8} M${from + dir * 6} ${y2} H${x + dir * 8}`} stroke={DIM} strokeWidth={1} />
      <path d={`M${x} ${y1} V${y2}`} stroke={DIM} strokeWidth={1.2} markerStart="url(#cfg-arrow)" markerEnd="url(#cfg-arrow)" />
      <Label x={x} y={(y1 + y2) / 2} text={label} />
    </g>
  )
}

const mm = (n: number) => `${formatNumber(n)} mm`

function cartouche(c: Config, heat: string): ReactNode {
  const { d, l } = c.values
  const len = logMap(l, 30, 1000, 170, 440)
  const h = linMap(d, 6, 30, 30, 92)
  const bent = c.choice === 'coudee'
  const lead = bent ? 46 : 96
  const x0 = (W - len - lead) / 2 + 14
  const cy = 170
  const zig: string[] = [`M${x0 + 12} ${cy}`]
  for (let x = x0 + 18, k = 0; x < x0 + len - 22; x += 9, k++) zig.push(`L${x} ${cy + (k % 2 ? 1 : -1) * h * 0.26}`)
  const wires = [-0.2, 0.2].map((o, i) => {
    const y = cy + o * h
    if (!bent) return `M${x0 + len} ${y} H${x0 + len + lead}`
    const x = x0 + len + 14 + i * 12
    return `M${x0 + len} ${y} H${x} V${cy + h / 2 + 96}`
  })
  return (
    <>
      <rect x={x0} y={cy - h / 2} width={len} height={h} rx={5} fill={BODY} stroke={OUT} strokeWidth={2} />
      <rect x={x0 + len - 16} y={cy - h / 2} width={16} height={h} fill={BODY2} stroke={OUT} strokeWidth={2} />
      <path className="cfg-heat" d={zig.join(' ')} fill="none" stroke={heat} strokeWidth={2.2} strokeLinejoin="round" />
      {wires.map((p, i) => <path key={i} d={p} fill="none" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" />)}
      <HDim x1={x0} x2={x0 + len} y={cy + h / 2 + 46} from={cy + h / 2} label={`L = ${mm(l)}`} />
      <VDim y1={cy - h / 2} y2={cy + h / 2} x={x0 - 40} from={x0} label={`Ø ${formatNumber(d)}`} />
    </>
  )
}

function collier(c: Config, heat: string): ReactNode {
  const { d, w } = c.values
  const rx = logMap(d, 25, 600, 72, 172)
  const ry = rx * 0.3
  const hgt = logMap(w, 20, 200, 42, 128)
  const cx = 310
  const top = 172 - hgt / 2
  const ceramic = c.choice === 'ceramique' || c.type === 'collier-ceramique'
  const angles = ceramic ? [-1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2] : [-1.05, -0.35, 0.35, 1.05]
  const by = top + ry + hgt / 2 - 12
  return (
    <>
      <path d={`M${cx - rx} ${top} v${hgt} A${rx} ${ry} 0 0 0 ${cx + rx} ${top + hgt} V${top}`} fill={BODY} stroke={OUT} strokeWidth={2} />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={BODY2} stroke={OUT} strokeWidth={2} />
      <ellipse cx={cx} cy={top} rx={rx - 12} ry={ry - 3.6} fill="#0b0b0b" stroke={OUT} strokeWidth={1.5} />
      {angles.map((a) => {
        const x = cx + rx * Math.sin(a)
        const y = top + ry * Math.cos(a)
        return ceramic ? (
          <path key={a} d={`M${x} ${y + 3} v${hgt - 6}`} stroke={OUT} strokeWidth={1.3} opacity={0.7} />
        ) : (
          <path key={a} className="cfg-heat" d={`M${x} ${y + 8} v${hgt - 16}`} stroke={heat} strokeWidth={2.4} strokeLinecap="round" />
        )
      })}
      {ceramic &&
        [0.33, 0.66].map((k) => (
          <path key={k} className="cfg-heat" d={`M${cx - rx + 2} ${top + hgt * k} A${rx} ${ry} 0 0 0 ${cx + rx - 2} ${top + hgt * k}`} fill="none" stroke={heat} strokeWidth={2.4} />
        ))}
      <rect x={cx - 17} y={by} width={34} height={26} rx={2} fill={BODY2} stroke={OUT} strokeWidth={2} />
      <circle cx={cx - 7} cy={by + 13} r={3} fill={OUT} />
      <circle cx={cx + 7} cy={by + 13} r={3} fill={OUT} />
      <path d={`M${cx - 7} ${by + 26} l-8 60 M${cx + 7} ${by + 26} l8 60`} stroke={OUT} strokeWidth={2.5} strokeLinecap="round" />
      <HDim x1={cx - rx + 12} x2={cx + rx - 12} y={top - ry - 30} from={top} label={`Ø int. ${mm(d)}`} />
      <VDim y1={top} y2={top + hgt} x={cx + rx + 40} from={cx + rx} label={mm(w)} />
    </>
  )
}

// Barillet: upright cylinder with heating bands, a base collar and two terminals on top.
function barillet(c: Config, heat: string): ReactNode {
  const { d, h } = c.values
  // Rounded so the server and the browser produce exactly the same coordinates (no hydration mismatch).
  const r = (n: number) => Math.round(n * 10) / 10
  const rx = r(logMap(d, 20, 200, 60, 140))
  const ry = r(rx * 0.28)
  const hgt = r(logMap(h, 20, 300, 70, 190))
  const cx = 300
  const top = r(182 - hgt / 2)
  const bands = Math.max(2, Math.min(5, Math.round(hgt / 40)))
  const collar = r(rx * 0.6)
  return (
    <>
      <path d={`M${cx - collar} ${top + hgt} v22 A${collar} ${r(collar * 0.28)} 0 0 0 ${cx + collar} ${top + hgt + 22} V${top + hgt}`} fill={BODY2} stroke={OUT} strokeWidth={2} />
      <path d={`M${cx - rx} ${top} v${hgt} A${rx} ${ry} 0 0 0 ${cx + rx} ${top + hgt} V${top}`} fill={BODY} stroke={OUT} strokeWidth={2} />
      {Array.from({ length: bands }, (_, i) => {
        const y = r(top + (hgt * (i + 1)) / (bands + 1))
        return <path key={i} className="cfg-heat" d={`M${cx - rx + 3} ${y} A${rx} ${ry} 0 0 0 ${cx + rx - 3} ${y}`} fill="none" stroke={heat} strokeWidth={2.4} />
      })}
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill={BODY2} stroke={OUT} strokeWidth={2} />
      {[-0.32, 0.32].map((k) => (
        <g key={k}>
          <path d={`M${cx + rx * k} ${top - 2} v-30`} stroke={OUT} strokeWidth={4} strokeLinecap="round" />
          <circle cx={cx + rx * k} cy={top - 36} r={4} fill={heat} />
        </g>
      ))}
      <HDim x1={cx - rx} x2={cx + rx} y={top + hgt + ry + 58} from={top + hgt} label={`Ø ${mm(d)}`} />
      <VDim y1={top} y2={top + hgt} x={cx + rx + 44} from={cx + rx} label={`H = ${mm(h)}`} />
    </>
  )
}

function thermoplongeur(c: Config, heat: string): ReactNode {
  const { l, n } = c.values
  const cx = 270
  const flange = c.choice === 'bride'
  const b = flange ? 74 : 78
  const len = logMap(l, 150, 2000, 110, 236)
  const pins = Math.round(n)
  const offsets = Array.from({ length: pins }, (_, i) => (i - (pins - 1) / 2) * 36)
  const half = Math.max(...offsets.map(Math.abs)) + 10
  const wave = Array.from({ length: 14 }, (_, i) => `${i ? 'q' : 'M'}${i ? '10 -5 20 0' : `${cx - 140} ${b + 20}`}`).join(' ')
  return (
    <>
      <rect x={cx - 150} y={b + 20} width={300} height={len + 20} fill="rgba(80, 140, 220, .07)" />
      <path d={wave} fill="none" stroke="#5b8fd6" strokeWidth={1.5} opacity={0.8} />
      <text x={cx - 146} y={b + 40} className="cfg-note">Niveau du liquide</text>
      <rect x={cx - 46} y={20} width={92} height={flange ? 40 : 30} rx={4} fill={BODY2} stroke={OUT} strokeWidth={2} />
      {flange ? (
        <>
          <rect x={cx - 92} y={60} width={184} height={14} rx={2} fill={BODY} stroke={OUT} strokeWidth={2} />
          {[-76, -50, 50, 76].map((x) => <circle key={x} cx={cx + x} cy={67} r={3} fill="#0b0b0b" stroke={OUT} strokeWidth={1.2} />)}
        </>
      ) : (
        <path d={`M${cx - 58} 50 h116 l12 14 -12 14 h-116 l-12 -14z`} fill={BODY} stroke={OUT} strokeWidth={2} />
      )}
      {offsets.map((o) => {
        const p = `M${cx + o - 9} ${b} V${b + len - 9} A9 9 0 0 0 ${cx + o + 9} ${b + len - 9} V${b}`
        return (
          <g key={o}>
            <path d={p} fill="none" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
            <path d={p} fill="none" stroke={BODY} strokeWidth={4.5} strokeLinecap="round" />
            <path className="cfg-heat" d={p} fill="none" stroke={heat} strokeWidth={2.2} strokeLinecap="round" />
          </g>
        )
      })}
      <VDim y1={b} y2={b + len} x={cx + half + 150} from={cx + half} label={`L = ${mm(l)}`} />
    </>
  )
}

function blindee(c: Config, heat: string): ReactNode {
  const { d, l } = c.values
  const sw = linMap(d, 6, 16, 8, 18)
  const cy = 170
  let path: string
  let ends: { x: number; y: number; dir: -1 | 1 }[]
  let dim: ReactNode
  let topLeg = { x: 0, y: 0 }
  if (c.choice === 'droite') {
    const len = logMap(l, 200, 3000, 200, 430)
    const xs = (W - len) / 2
    path = `M${xs} ${cy} H${xs + len}`
    ends = [{ x: xs, y: cy, dir: -1 }, { x: xs + len, y: cy, dir: 1 }]
    dim = <HDim x1={xs} x2={xs + len} y={cy + sw / 2 + 50} from={cy + sw / 2} label={`L dév. = ${mm(l)}`} />
    topLeg = { x: xs + len * 0.7, y: cy - sw / 2 }
  } else {
    const legs = c.choice === 'w' ? 4 : 2 // U by default; W only in the home preview
    const r = legs === 2 ? 38 : 22
    const leg = logMap(l / legs, 200 / legs, 3000 / legs, 140, 370)
    const xs = (W - leg - r) / 2 - 10
    const right = xs + leg
    const left = xs + 26
    const ys = Array.from({ length: legs }, (_, i) => cy + (i - (legs - 1) / 2) * 2 * r)
    path = `M${xs} ${ys[0]} H${right}`
    for (let i = 1; i < legs; i++) {
      const goingRight = i % 2 === 0
      path += goingRight
        ? ` A${r} ${r} 0 0 0 ${left} ${ys[i]} H${i === legs - 1 ? xs : right}`
        : ` A${r} ${r} 0 0 1 ${right} ${ys[i]} H${i === legs - 1 ? xs : left}`
    }
    ends = [{ x: xs, y: ys[0], dir: -1 }, { x: xs, y: ys[legs - 1], dir: -1 }]
    const last = ys[legs - 1] + r + sw / 2 + 52
    dim = <Label x={(xs + right) / 2} y={last} text={`Longueur développée : ${mm(l)}`} />
    topLeg = { x: xs + leg * 0.6, y: ys[0] - sw / 2 }
  }
  return (
    <>
      <path d={path} fill="none" stroke={OUT} strokeWidth={sw + 3.5} strokeLinejoin="round" />
      <path d={path} fill="none" stroke={BODY2} strokeWidth={sw} strokeLinejoin="round" />
      <path className="cfg-heat" d={path} fill="none" stroke={heat} strokeWidth={2.2} strokeLinejoin="round" />
      {ends.map((e, i) => (
        <g key={i}>
          <rect x={e.dir < 0 ? e.x - 14 : e.x} y={e.y - sw / 2 - 5} width={14} height={sw + 10} rx={1.5} fill={BODY} stroke={OUT} strokeWidth={2} />
          <path d={`M${e.x + e.dir * 14} ${e.y} h${e.dir * 22}`} stroke={OUT} strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}
      <path d={`M${topLeg.x} ${topLeg.y - 4} l18 -40 h22`} fill="none" stroke={DIM} strokeWidth={1} />
      <Label x={topLeg.x + 64} y={topLeg.y - 44} text={`Ø ${formatNumber(d)} mm`} />
      {dim}
    </>
  )
}

function silicone(c: Config, heat: string): ReactNode {
  const { l, w } = c.values
  const wp = logMap(l, 50, 1500, 170, 420)
  const hp = logMap(w, 50, 1000, 100, 220)
  const x0 = (W - wp) / 2 - 20
  const y0 = 165 - hp / 2
  const loops = Math.max(3, Math.round((wp - 36) / 26))
  const step = (wp - 36) / loops
  let zig = `M${x0 + 18} ${y0 + 18}`
  for (let i = 0; i < loops; i++) {
    const x = x0 + 18 + i * step
    zig += ` V${i % 2 ? y0 + 18 : y0 + hp - 18} H${x + step}`
  }
  zig += ` V${loops % 2 ? y0 + 18 : y0 + hp - 18}`
  return (
    <>
      <rect x={x0} y={y0} width={wp} height={hp} rx={10} fill="#241a16" stroke={OUT} strokeWidth={2} />
      <rect x={x0 + 9} y={y0 + 9} width={wp - 18} height={hp - 18} rx={6} fill="none" stroke={DIM} strokeWidth={1} strokeDasharray="4 4" />
      <path className="cfg-heat" d={zig} fill="none" stroke={heat} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={x0 + wp - 6} y={y0 + hp - 40} width={20} height={22} rx={2} fill={BODY2} stroke={OUT} strokeWidth={2} />
      <path d={`M${x0 + wp + 14} ${y0 + hp - 29} h20 q14 0 14 14 v30`} fill="none" stroke={OUT} strokeWidth={4} strokeLinecap="round" />
      <HDim x1={x0} x2={x0 + wp} y={y0 + hp + 44} from={y0 + hp} label={`L = ${mm(l)}`} />
      <VDim y1={y0} y2={y0 + hp} x={x0 - 40} from={x0} label={mm(w)} />
    </>
  )
}

// Insulation mat: quilted panel with stitching and fastening straps (not heated: no red wire).
function isolation(c: Config): ReactNode {
  const { l, w } = c.values
  const wp = logMap(l, 100, 3000, 180, 420)
  const hp = logMap(w, 50, 2000, 90, 220)
  const x0 = (W - wp) / 2 - 10
  const y0 = 165 - hp / 2
  const cols = Math.max(2, Math.round(wp / 70))
  const rows = Math.max(1, Math.round(hp / 70))
  const stitches: string[] = []
  for (let i = 1; i < cols; i++) stitches.push(`M${x0 + (i * wp) / cols} ${y0 + 6} V${y0 + hp - 6}`)
  for (let j = 1; j < rows; j++) stitches.push(`M${x0 + 6} ${y0 + (j * hp) / rows} H${x0 + wp - 6}`)
  const straps = [0.25, 0.75].map((t) => y0 + hp * t)
  return (
    <>
      <rect x={x0} y={y0} width={wp} height={hp} rx={12} fill={BODY2} stroke={OUT} strokeWidth={2} />
      <rect x={x0 + 7} y={y0 + 7} width={wp - 14} height={hp - 14} rx={8} fill="none" stroke={DIM} strokeWidth={1} strokeDasharray="5 4" />
      <path d={stitches.join(' ')} fill="none" stroke={DIM} strokeWidth={1} strokeDasharray="5 4" />
      {straps.map((y) => (
        <g key={y}>
          <rect x={x0 + wp - 4} y={y - 7} width={34} height={14} rx={3} fill={BODY} stroke={OUT} strokeWidth={1.5} />
          <rect x={x0 + wp + 22} y={y - 10} width={12} height={20} rx={2} fill="none" stroke={OUT} strokeWidth={1.5} />
        </g>
      ))}
      <HDim x1={x0} x2={x0 + wp} y={y0 + hp + 44} from={y0 + hp} label={`L = ${mm(l)}`} />
      <VDim y1={y0} y2={y0 + hp} x={x0 - 40} from={x0} label={mm(w)} />
    </>
  )
}

// Thermocouple / probe: sheath with the measuring tip, the fixation set by the model, and the cable.
function sonde(c: Config, heat: string): ReactNode {
  const { d, l, c: cable } = c.values
  const r = (n: number) => Math.round(n * 10) / 10
  const len = r(logMap(l, 20, 1000, 120, 300))
  const h = r(linMap(d, 1, 12, 6, 26))
  // Version chosen (lib/configurator.ts) → fixation drawn. PT100/PT1000 (2, 3 or 4 wires) have a head.
  const fixOf: Record<string, string> = { fil: 'souple', ph: 'tete', 'raccord-du-fixation': 'visser' }
  const fix = fixOf[c.choice] ?? (c.choice.endsWith('fil') ? 'tete' : c.choice)
  const fixW = fix === 'souple' ? 0 : fix === 'tete' ? 60 : fix === 'baionnette' ? 30 : 40
  const tail = r(logMap(cable, 100, 5000, 60, 150))
  const x0 = r((W - len - fixW - tail) / 2)
  const cy = 170
  const xe = x0 + len
  let fitting: ReactNode = null
  if (fix === 'visser') {
    fitting = (
      <>
        {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${xe + 2 + i * 4} ${cy - h / 2 - 6} l4 ${h + 12}`} stroke={OUT} strokeWidth={1.2} />)}
        <path d={`M${xe + 20} ${cy - 20} h14 l6 20 -6 20 h-14z`} fill={BODY} stroke={OUT} strokeWidth={2} />
      </>
    )
  } else if (fix === 'baionnette') {
    fitting = (
      <>
        <path d={`M${xe - 50} ${cy} c4 -16 8 16 12 0 s8 16 12 0 s8 16 12 0 s8 16 12 0`} fill="none" stroke={OUT} strokeWidth={1.6} />
        <rect x={xe} y={cy - 16} width={30} height={32} rx={3} fill={BODY} stroke={OUT} strokeWidth={2} />
        <path d={`M${xe + 6} ${cy - 16} v-8 M${xe + 24} ${cy + 16} v8`} stroke={OUT} strokeWidth={3} strokeLinecap="round" />
      </>
    )
  } else if (fix === 'tete') {
    fitting = (
      <>
        <rect x={xe} y={cy - 8} width={14} height={16} fill={BODY2} stroke={OUT} strokeWidth={2} />
        <rect x={xe + 14} y={cy - 26} width={46} height={52} rx={8} fill={BODY} stroke={OUT} strokeWidth={2} />
        <circle cx={xe + 37} cy={cy} r={8} fill={BODY2} stroke={OUT} strokeWidth={1.5} />
      </>
    )
  }
  const xc = xe + fixW
  return (
    <>
      <rect x={x0} y={r(cy - h / 2)} width={len} height={h} rx={h / 2} fill={BODY2} stroke={OUT} strokeWidth={2} />
      <circle className="cfg-heat" cx={x0 + h / 2 + 3} cy={cy} r={Math.max(2.5, h / 4)} fill={heat} />
      {fitting}
      <path d={`M${xc} ${cy} c${r(tail * 0.4)} 0 ${r(tail * 0.4)} 70 ${tail} 80`} fill="none" stroke={OUT} strokeWidth={4} strokeLinecap="round" />
      <text x={xc + tail} y={cy + 104} textAnchor="end" className="cfg-note">Câble {mm(cable)}</text>
      <HDim x1={x0} x2={xe} y={cy + h / 2 + 50} from={cy + h / 2} label={`L = ${mm(l)}`} />
      <path d={`M${x0 + len * 0.4} ${cy - h / 2 - 4} l18 -40 h22`} fill="none" stroke={DIM} strokeWidth={1} />
      <Label x={x0 + len * 0.4 + 64} y={cy - h / 2 - 44} text={`Ø ${formatNumber(d)} mm`} />
    </>
  )
}

const drawings: Record<DrawingKey, (c: Config, heat: string) => ReactNode> = { cartouche, collier, barillet, thermoplongeur, blindee, silicone, isolation, sonde }

export function ConfigDrawing({ config, compact = false }: { config: Config; compact?: boolean }) {
  const def = resolveDef(config)
  const heat = HEAT
  return (
    <svg
      className="cfg-svg"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Plan indicatif : ${def.name}`}
    >
      <defs>
        <marker id="cfg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 1 L9 5 L0 9z" fill={DIM} />
        </marker>
      </defs>
      <TextScale.Provider value={compact ? 1.7 : 1}>{drawings[def.drawing](config, heat)}</TextScale.Provider>
      {!compact && (
      <g className="cfg-title-block">
        <rect x={W - 214} y={H - 66} width={200} height={54} fill="#0d0d0d" stroke={DIM} strokeWidth={1} />
        <path d={`M${W - 214} ${H - 44} h200 M${W - 120} ${H - 44} v32`} stroke={DIM} strokeWidth={1} />
        <text x={W - 206} y={H - 50} className="cfg-tb-title">TRM · {def.name}</text>
        <text x={W - 206} y={H - 24} className="cfg-note">Plan indicatif</text>
        <text x={W - 112} y={H - 24} className="cfg-note">Échelle libre</text>
      </g>
      )}
    </svg>
  )
}
