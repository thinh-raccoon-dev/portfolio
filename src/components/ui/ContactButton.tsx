import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface ContactButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label?: string;
  children?: ReactNode;
}

export function ContactButton({
  label = 'Contact Me',
  href = '#contact',
  className = '',
  children,
  ...rest
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`ms-contact-pill inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      {...rest}
    >
      {children ?? label}
    </a>
  );
}
