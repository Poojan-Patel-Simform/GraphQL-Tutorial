import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export const BUTTON_VARIANT_CLASSES = {
  primary: 'bg-primary text-primary-foreground hover:opacity-90',
  secondary: 'border border-border bg-card text-foreground hover:bg-muted',
  destructive: 'bg-destructive text-destructive-foreground hover:opacity-90',
  ghost: 'text-foreground hover:bg-muted',
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANT_CLASSES;

export const BUTTON_BASE_CLASSES =
  'inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant };

export const Button = ({ variant = 'primary', className, type = 'button', ...props }: ButtonProps) => (
  <button type={type} className={cn(BUTTON_BASE_CLASSES, BUTTON_VARIANT_CLASSES[variant], className)} {...props} />
);
