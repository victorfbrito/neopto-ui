
import * as React from 'react';
import { cn } from './utils/cn';

export type LinkProps = {
  className?: string;
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function Link({ className, children, ...props }: LinkProps) {
  return (
    <a className={cn('underline', className)} {...props}>
      {children}
    </a>
  );
}
