'use client'
import * as React from 'react'

function rgbToHex(rgb: string) {
  // supports "rgb(r, g, b)" or "rgba(r, g, b, a)"
  const m = rgb.match(/rgba?\((\d+)[, ]+(\d+)[, ]+(\d+)/i)
  if (!m) return rgb
  const r = Number(m[1]).toString(16).padStart(2, '0')
  const g = Number(m[2]).toString(16).padStart(2, '0')
  const b = Number(m[3]).toString(16).padStart(2, '0')
  return '#' + r + g + b
}

export default function ColorSwatch({
  token,    // CSS var name without the leading --, e.g. "primary-accent"
  label,
  notes
}: {
  token: string
  label?: string
  notes?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [rgb, setRgb] = React.useState('')
  const [hex, setHex] = React.useState('')

  React.useEffect(() => {
    if (!ref.current) return
    const el = ref.current
    const bg = getComputedStyle(el).backgroundColor
    setRgb(bg)
    setHex(rgbToHex(bg))
  }, [])

  const boxStyle: React.CSSProperties = {
    width: 96, height: 64,
    borderRadius: 12,
    border: '1px solid rgba(0,0,0,0.08)',
    backgroundColor: `rgb(var(--${token}))`
  }

  const textStyle: React.CSSProperties = {
    fontSize: 12,
    color: 'rgb(107 114 128)' // neutral-500-ish
  }

  const labelStyle: React.CSSProperties = { fontSize: 14, fontWeight: 500 }

  return (
    <div style={{display:'flex', gap:12, alignItems:'center', padding:'10px 12px', border:'1px solid rgba(0,0,0,0.08)', borderRadius:12}}>
      <div ref={ref} style={boxStyle} />
      <div>
        <div style={labelStyle}>{label ?? token}</div>
        <div style={textStyle}>var(--{token})</div>
        <div style={textStyle}>{hex} {rgb ? `(${rgb})` : ''}</div>
        {notes ? <div style={{...textStyle, marginTop:4}}>{notes}</div> : null}
      </div>
    </div>
  )
}
