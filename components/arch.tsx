import type { ReactNode } from 'react'

/*
  Moroccan pointed horseshoe arch, used to crop a photo.
  The same outline is drawn a few pixels outside the photo as a thin red line.
  Shape in 0–1 units: straight sides, a slight inward step where the arch springs
  (the "horseshoe"), then two curves meeting in a point at the top.
*/
const ARCH =
  'M0.04,1 V0.42 C0,0.37 0,0.27 0.06,0.19 C0.16,0.07 0.33,0.02 0.5,0 C0.67,0.02 0.84,0.07 0.94,0.19 C1,0.27 1,0.37 0.96,0.42 V1 Z'

// Same path in a 100×100 viewBox for the outline, left open at the bottom.
const ARCH_100 = ARCH.replace(' Z', '').replace(/\d*\.?\d+/g, (n) => String(Math.round(parseFloat(n) * 10000) / 100))

export function Arch({ id, children }: { id: string; children: ReactNode }) {
  return (
    <div className="arch">
      <svg className="arch-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
      </svg>
      <svg className="arch-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={ARCH_100} vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="arch-photo" style={{ clipPath: `url(#${id})` }}>
        {children}
      </div>
    </div>
  )
}
