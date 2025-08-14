import * as React from 'react';
import { cn } from "./utils/cn";
import { Icon } from "./icon";
import { Typo } from "./typo";

export type ChipProps = {
  variant?: 'warning' | 'success' | 'error' | 'light' | 'dark';
  icon?: string;
  className?: string;
  children: React.ReactNode;
};

export function Chip({
  variant = 'success',
  icon,
  className,
  children,
  ...props
}: ChipProps & React.HTMLAttributes<HTMLDivElement>) {
  const baseStyles = 'inline-flex items-center justify-center whitespace-nowrap overflow-hidden text-ellipsis opacity-100 text-center capitalize gap-1 px-2 h-[24px] rounded-[16px] min-w-[90px] w-fit';
  const variantStyles = {
    warning: 'warning text-white',
    success: 'success text-white',
    error: 'error text-white',
    light: 'neutral-500 text-white',
    dark: 'primary-white text-black',
  };
  return (
    <div
      className={cn(baseStyles, variantStyles[variant], className)}
      style={{
        fontFamily: 'var(--font-display)',
        lineHeight: '24px',
        letterSpacing: '0%',
      }}
      {...props}
    >
      {icon && <Icon name={icon} size={16} />}
      <Typo variant="label-md" bold="semibold">
        {children}
      </Typo>
    </div>
  );
}