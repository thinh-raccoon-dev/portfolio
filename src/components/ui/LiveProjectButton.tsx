import type { AnchorHTMLAttributes, ReactNode } from 'react';

export interface LiveProjectButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label?: string;
  children?: ReactNode;
}

export function LiveProjectButton({
  label = 'Live Project',
  className = '',
  children,
  ...rest
}: LiveProjectButtonProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA] px-7 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D7E2EA]/12 sm:px-9 sm:py-3.5 sm:text-sm md:text-base ${className}`}
      {...rest}
    >
      {children ?? label}
    </a>
  );
}
