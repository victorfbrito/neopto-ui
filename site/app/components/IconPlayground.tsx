'use client'
import * as React from 'react'
import { Icon } from '@neopto/ui'

const defaults = [
  'home', 'search', 'favorite', 'info', 'check_circle', 'cancel', 'warning', 'error',
  'edit', 'delete', 'add', 'close', 'chevron_right', 'arrow_back', 'shopping_cart'
]

export default function IconPlayground() {
  const [fill, setFill] = React.useState<0 | 1>(0)
  const [weight, setWeight] = React.useState<100 | 200 | 300 | 400 | 500 | 600 | 700>(300)
  const [grade, setGrade] = React.useState<-25 | 0 | 200>(0)
  const [size, setSize] = React.useState(24)

  return (
    <div style={{ display:'grid', gap: 16 }}>
      <div style={{ display:'flex', gap: 16, flexWrap: 'wrap', alignItems:'center' }}>
        <label style={{ display:'flex', alignItems:'center', gap:8 }}>
          Fill
          <select value={fill} onChange={e => setFill(Number(e.target.value) as 0|1)}>
            <option value={0}>0 (Outline)</option>
            <option value={1}>1 (Filled)</option>
          </select>
        </label>
        <label style={{ display:'flex', alignItems:'center', gap:8 }}>
          Weight
          <input
            type="range"
            min={100}
            max={700}
            step={100}
            value={weight}
            onChange={e => {
              const value = Number(e.target.value) as 100 | 200 | 300 | 400 | 500 | 600 | 700
              setWeight(value)
            }}
          />
          <span style={{ minWidth: 28, textAlign:'right' }}>{weight}</span>
        </label>
        <label style={{ display:'flex', alignItems:'center', gap:8 }}>
          Grade
          <select value={grade} onChange={e => setGrade(Number(e.target.value) as -25 | 0 | 200)}>
            <option value={-25}>-25</option>
            <option value={0}>0</option>
            <option value={200}>200</option>
          </select>
          <span style={{ minWidth: 28, textAlign:'right' }}>{grade}</span>
        </label>
        <label style={{ display:'flex', alignItems:'center', gap:8 }}>
          Size
          <input type="range" min={16} max={64} step={1} value={size} onChange={e => setSize(Number(e.target.value))} />
          <span style={{ minWidth: 28, textAlign:'right' }}>{size}px</span>
        </label>
      </div>

      <div style={{ display:'grid', gap: 12, gridTemplateColumns:'repeat(auto-fit, minmax(140px, 1fr))' }}>
        {defaults.map((name) => (
          <div key={name} style={{ display:'flex', alignItems:'center', gap:12, border:'1px solid rgba(0,0,0,.08)', borderRadius:12, padding:'10px 12px' }}>
            <Icon name={name} size={size} fill={fill} weight={weight} grade={grade} />
            <div style={{ fontSize: 12, color: 'rgb(107 114 128)' }}>{name}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
