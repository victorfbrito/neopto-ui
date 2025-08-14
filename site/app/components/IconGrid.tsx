'use client'
import * as React from 'react'
import { Icon } from '@neopto/ui'

export default function IconGrid({ icons }: { icons: string[] }) {
  const [q, setQ] = React.useState('')
  const [size, setSize] = React.useState(24)
  const filtered = React.useMemo(
    () => icons.filter((n) => n.toLowerCase().includes(q.toLowerCase())),
    [q, icons]
  )

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <input
          type="search"
          placeholder="Search icons…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ flex: 1, height: 36, padding: '0 12px', borderRadius: 10, border: '1px solid rgba(0,0,0,.12)' }}
        />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
          Size
          <input
            type="range"
            min={16}
            max={48}
            step={2}
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
          />
          <span style={{ width: 28, textAlign: 'right' }}>{size}px</span>
        </label>
      </div>

      <div
        style={{
          display: 'grid',
          gap: 12,
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))'
        }}
      >
        {filtered.map((name) => (
          <Swatch key={name} name={name} size={size} />
        ))}
      </div>
    </div>
  )
}

function Swatch({ name, size }: { name: string; size: number }) {
  const [copied, setCopied] = React.useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(name)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {}
  }

  return (
    <button
      onClick={copy}
      title="Click to copy name"
      style={{
        textAlign: 'left',
        borderRadius: 12,
        border: '1px solid rgba(0,0,0,.08)',
        padding: 12,
        background: 'transparent',
        cursor: 'pointer'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Icon name={name} size={size} aria-label={name} />
        <div style={{ fontSize: 12, color: 'rgb(107 114 128)' }}>
          {copied ? 'Copied!' : name}
        </div>
      </div>
    </button>
  )
}
