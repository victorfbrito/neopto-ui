import * as React from 'react';
import { cn } from './utils/cn';

export type TypoProps = {
  variant: string;
  bold?: 'normal' | 'medium' | 'semibold' | 'bold';
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLSpanElement>;

export function Typo({
  variant,
  bold,
  className,
  children,
  ...props
}: TypoProps) {
  const getFontWeightClass = (weight?: string) => {
    switch (weight) {
      case 'normal': return 'font-normal';
      case 'medium': return 'font-medium';
      case 'semibold': return 'font-semibold';
      case 'bold': return 'font-bold';
      default: return '';
    }
  };
  const typoClass = `neo-${variant}`;
  const fontWeightClass = getFontWeightClass(bold);
  const hasTailwindTextColor = className?.includes('text-');
  return (
    <span
      className={cn('neo-typo', typoClass, fontWeightClass, className)}
      style={hasTailwindTextColor ? undefined : { color: 'inherit' }}
      {...props}
    >
      {children}
    </span>
  );
}