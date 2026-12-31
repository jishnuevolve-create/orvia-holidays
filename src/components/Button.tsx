import { ArrowRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';

type Look = { variant?: 'primary' | 'outline' | 'light'; arrow?: boolean };
type Props = Look & (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

const variants = {
  primary: 'bg-brand text-white shadow-soft hover:bg-deep',
  outline: 'bg-white/70 text-deep ring-1 ring-inset ring-brand/40 hover:bg-sky hover:ring-brand',
  light: 'bg-white text-deep hover:bg-sky',
};

export function Button({ variant = 'primary', arrow = false, className = '', children, ...rest }: Props) {
  const classes = `group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform] duration-300 active:scale-[0.98] disabled:opacity-70 ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden size={18} className="transition-transform duration-300 group-hover/btn:translate-x-1" />}
    </>
  );
  return rest.href !== undefined ? (
    <a className={classes} {...rest}>{content}</a>
  ) : (
    <button type="button" className={classes} {...rest}>{content}</button>
  );
}
