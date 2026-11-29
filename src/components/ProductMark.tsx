import type { CatalogProduct } from '@/data/projects';
import { useTheme } from '@/hooks/useTheme';

/** Shared catalog mark; colors and path are generated from reviewed sources. */
export function ProductMark({ product, className = 'h-12 w-12' }: { product: CatalogProduct; className?: string }) {
  const { resolved } = useTheme();
  const bg = resolved === 'light' ? product.palette.lightBackground : product.palette.darkBackground;
  const ink = resolved === 'light' ? product.palette.lightAccent : product.palette.darkAccent;
  return <svg className={className+' shrink-0'} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <rect width="64" height="64" rx="14" fill={bg}/>
    <path d={product.glyph} fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
