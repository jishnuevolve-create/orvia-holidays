import { company } from '../config/company.ts';

/** Official artwork: the colour version, or the white version supplied for dark backgrounds. */
export function Logo({ onDark = false, className }: { onDark?: boolean; className: string }) {
  const { color, white, width, height } = company.logo;
  return <img src={onDark ? white : color} width={width} height={height} alt={company.legalName} className={`w-auto ${className}`} />;
}
