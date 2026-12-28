import Image from 'next/image';

/**
 * Product photo. Photos in Supabase storage are full-size PNG/JPG (up to 460 KB), so they go through Vercel's image
 * resizer; the ones in /shop/p are already small WebP files and are used as they are.
 */
export function ShopImg({ src, alt, size, sizes, main, className }: { src: string; alt: string; size: number; sizes?: string; main?: boolean; className?: string }) {
  const remote = src.includes('.supabase.co/storage/');
  return <Image src={src} alt={alt} width={size} height={size} sizes={remote ? sizes : undefined} unoptimized={!remote} priority={main} draggable={false} className={className} />;
}
