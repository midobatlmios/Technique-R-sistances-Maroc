/*
  Moroccan zellige, drawn as fine lines: the khatam (8-point star) "star and
  cross" tiling, outlines only, at a large scale. A few stars in each repeat are
  picked out in the accent colour. Colours come from CSS variables on the SVG
  (--zl-line, --zl-accent; see "Moroccan zellige" in globals.css).
*/

type Pt = [number, number]

const DIAMOND: Pt[] = [[20, 0], [40, 20], [20, 40], [0, 20]]
const SQUARE: Pt[] = [[5.858, 5.858], [34.142, 5.858], [34.142, 34.142], [5.858, 34.142]]
const STAR: Pt[] = [
  [20, 0], [25.858, 5.858], [34.142, 5.858], [34.142, 14.142],
  [40, 20], [34.142, 25.858], [34.142, 34.142], [25.858, 34.142],
  [20, 40], [14.142, 34.142], [5.858, 34.142], [5.858, 25.858],
  [0, 20], [5.858, 14.142], [5.858, 5.858], [14.142, 5.858],
]

const pts = (list: Pt[], k = 1, dx = 0, dy = 0) =>
  list.map(([x, y]) => `${(dx + 20 + (x - 20) * k).toFixed(2)},${(dy + 20 + (y - 20) * k).toFixed(2)}`).join(' ')

// Repeat of 4 × 4 stars; these cells are drawn in the accent colour.
const GRID = 4
const ACCENTS = new Set(['1,0', '3,2'])

function StarCell({ col, row }: { col: number; row: number }) {
  const dx = col * 40
  const dy = row * 40
  const accent = ACCENTS.has(`${col},${row}`)
  return (
    <g className={accent ? 'zl-accent' : 'zl-line'}>
      <polygon points={pts(DIAMOND, 1, dx, dy)} />
      <polygon points={pts(SQUARE, 1, dx, dy)} />
      <polygon points={pts(STAR, 0.42, dx, dy)} />
    </g>
  )
}

type Props = {
  /** Unique id for the SVG pattern on the page. */
  id: string
  /** Width of one star in px. */
  tile?: number
  className?: string
}

export function ZelligeLines({ id, tile = 140, className = '' }: Props) {
  const cells = []
  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) cells.push(<StarCell key={`${col}-${row}`} col={col} row={row} />)
  }
  return (
    <svg className={`zellige-lines ${className}`.trim()} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={id} width={tile * GRID} height={tile * GRID} patternUnits="userSpaceOnUse">
          <g transform={`scale(${tile / 40})`} strokeWidth={40 / tile} fill="none" strokeLinejoin="round">{cells}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** A single 8-point star, for small ornaments (inherits currentColor). */
export function KhatamStar({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <polygon points={pts(STAR)} fill="currentColor" />
    </svg>
  )
}
