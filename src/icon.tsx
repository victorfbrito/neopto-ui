'use client'
import * as React from 'react'

export type IconProps = {
  name: string
  size?: number
  fill?: 0 | 1
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700
  grade?: -25 | 0 | 200
  className?: string
  title?: string
}

export function Icon({
  name,
  size = 24,
  fill = 0,
  weight = 300,
  grade = 0,
  className,
  title
}: IconProps) {
  // Check if className contains a color utility (text- or color-)
  const hasColorClass = className?.match(/(?:text-|color-)[^\s]+/);
  const style = {
    fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${size}`,
    fontSize: size,
    lineHeight: 1,
    display: 'inline-block',
    verticalAlign: 'middle',
    ...(hasColorClass ? {} : { color: 'inherit' }),
  };
  return (
    <span
      className={`material-symbols-rounded${className ? ' ' + className : ''}`}
      style={style}
      aria-hidden={title ? undefined : true}
      title={title}
    >
      {name}
    </span>
  )
}
