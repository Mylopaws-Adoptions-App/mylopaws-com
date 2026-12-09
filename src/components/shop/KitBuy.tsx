'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { inr } from '@/lib/shop-core';
import { useCart } from './CartProvider';
import { ecommerce } from '@/lib/track';

export type KitOption = { handle: string; label: string; title: string; price: number; img: string; hint?: string; goods?: number };
const CONSULT = 650; // the vet consult's usual price on the site

/** Size picker + Add to cart / Buy now for the Adoption Kit and e-book landing pages (stays on the page). */
export function KitBuy({ options, category, start = 0, cta = 'Buy now', list }: { options: KitOption[]; category: string; start?: number; cta?: string; list: string }) {
  const { add } = useCart();
  const router = useRouter();
  const [i, setI] = useState(Math.min(start, options.length - 1));
  const o = options[i];
  useEffect(() => {
    ecommerce('view_item', [{ item_id: o.handle, item_name: o.title, item_brand: 'Mylopaws', item_category: category, item_variant: o.label, price: o.price, quantity: 1 }], { item_list_name: list });
  }, [o.handle, o.title, o.label, o.price, category, list]);
  if (!o) return null;
  const put = () => add({ handle: o.handle, title: o.title, price: o.price, mrp: o.price, img: o.img, rx: false, brand: 'Mylopaws', category, pack: options.length > 1 ? `${o.label} size` : null, qty: 1 });
  return (
    <div className="kb">
      {options.length > 1 && (
        <div className="kb-sizes" role="radiogroup" aria-label="Size">
          <span className="pb-lab">Size</span>
          <div className="chiprow wrapchips">
            {options.map((x, n) => (
              <button key={x.handle} type="button" role="radio" aria-checked={n === i} aria-pressed={n === i} className="chip" onClick={() => setI(n)}>{x.label}</button>
            ))}
          </div>
          {o.hint && <p className="muted small kb-hint">{o.hint}</p>}
        </div>
      )}
      <div className="pb-price"><b>{inr(o.price)}</b><small>Inclusive of all taxes · free delivery across India</small></div>
      <div className="kb-row">
        <button type="button" className="btn btn-primary" onClick={() => { put(); router.push('/shopping/cart/'); }}>{cta}</button>
        <button type="button" className="btn btn-ghost" onClick={put}>Add to cart</button>
      </div>
      {o.goods ? (
        <div className="save-box" aria-label="What you save">
          <div><span>Products at MRP{options.length > 1 ? ` (${o.label})` : ''}</span><b>{inr(o.goods)}</b></div>
          <div><span>Vet video consult</span><b>{inr(CONSULT)}</b></div>
          <div><span>Pawprints of Love e-book</span><b>Included</b></div>
          <div><span>Delivery across India</span><b>Free</b></div>
          <div className="tot"><span>Kit price</span><b>{inr(o.price)}</b></div>
          {o.goods + CONSULT > o.price && <p className="save-line">You save <b>{inr(o.goods + CONSULT - o.price)}</b> ({Math.round((1 - o.price / (o.goods + CONSULT)) * 100)}%) compared with buying these separately and booking a consult.</p>}
        </div>
      ) : null}
    </div>
  );
}
