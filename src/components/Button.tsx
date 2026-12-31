import { ArrowUpRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties } from 'react';

type Look = { variant?: keyof typeof variants; arrow?: boolean };
type Props = Look & (({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>));

const look = (bg: string, text: string, fill: string, over: string, line = 'transparent') =>
  ({ '--btn-bg': bg, '--btn-text': text, '--btn-fill': fill, '--btn-over': over, '--btn-line': line }) as CSSProperties;

const variants = {
  primary: look('var(--color-brand)', '#fff', '#fff', 'var(--color-brand-dark)', 'var(--color-brand)'),
  outline: look('transparent', 'var(--color-deep)', 'var(--color-brand)', '#fff', 'var(--color-brand)'),
  light: look('#fff', 'var(--color-deep)', 'var(--color-brand)', '#fff'),
  glass: look('rgb(255 255 255 / 0.1)', '#fff', '#fff', 'var(--color-deep)', 'rgb(255 255 255 / 0.45)'),
};

export function Button({ variant = 'primary', arrow = false, className = '', children, ...rest }: Props) {
  const shared = { className: `btn ${arrow ? 'btn-arrow' : ''} ${className}`, style: variants[variant] };
  const content = (
    <>
      <span className="inline-flex flex-1 items-center justify-center gap-2.5">{children}</span>
      {arrow && <span aria-hidden className="btn-disc"><ArrowUpRight size={18} /><ArrowUpRight size={18} /></span>}
    </>
  );
  return rest.href !== undefined ? (
    <a {...rest} {...shared}>{content}</a>
  ) : (
    <button type="button" {...rest} {...shared}>{content}</button>
  );
}
