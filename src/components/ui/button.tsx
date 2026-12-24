import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'primary' | 'accent' | 'outline' | 'quiet';
const styles: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-hover',
  accent: 'bg-highlight text-ink hover:brightness-95',
  outline: 'border border-control bg-paper text-primary hover:bg-panel',
  quiet: 'bg-transparent text-primary hover:bg-panel',
};
const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-dentora-control px-4 py-2 text-sm font-bold transition-[background-color,transform,filter] duration-150 ease-out active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50';

function buttonClass(variant: Variant, className = '') {
  return `${base} ${styles[variant]} ${className}`;
}

type ButtonProps = ComponentProps<'button'> & { variant?: Variant };
export function Button({ variant = 'primary', type = 'button', className, ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };
export function ButtonLink({ variant = 'primary', className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

type IconButtonProps = Omit<ButtonProps, 'children' | 'aria-label'> & {
  label: string;
  children: ReactNode;
};
export function IconButton({
  label,
  children,
  className = '',
  variant = 'outline',
  ...props
}: IconButtonProps) {
  return (
    <Button aria-label={label} variant={variant} className={`min-w-11 !px-0 ${className}`} {...props}>
      {children}
    </Button>
  );
}
