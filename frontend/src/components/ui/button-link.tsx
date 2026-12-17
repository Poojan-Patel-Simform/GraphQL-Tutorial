import Link from 'next/link';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';
import { BUTTON_BASE_CLASSES, BUTTON_VARIANT_CLASSES, type ButtonVariant } from './button';

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant };

export const ButtonLink = ({ variant = 'primary', className, ...props }: ButtonLinkProps) => (
  <Link className={cn(BUTTON_BASE_CLASSES, BUTTON_VARIANT_CLASSES[variant], className)} {...props} />
);
