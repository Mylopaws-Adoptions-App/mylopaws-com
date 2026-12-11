'use client';

import { useEffect, useState } from 'react';
import { inr } from '@/lib/shop-core';

/**
 * Phones: once the main buy box has scrolled off the top of the screen, a slim bar pins to the bottom with the
 * price and Add to cart. It presses the real button, so size, quantity and prescription rules stay in one place.
 */
export function StickyBuy({ title, price }: { title: string; price: number }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const box = document.querySelector('.pb');
    if (!box || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(box);
    return () => io.disconnect();
  }, []);
  const press = () => {
    const btn = document.querySelector<HTMLButtonElement>('.pb .btn-primary');
    if (btn) btn.click(); else document.querySelector('.pb')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  return (
    <div className={`sticky-buy${show ? ' on' : ''}`} aria-hidden={!show}>
      <div className="sticky-buy-t"><span>{title}</span><b>{inr(price)}</b></div>
      <button type="button" className="btn btn-primary" onClick={press} tabIndex={show ? 0 : -1}>Add to cart</button>
    </div>
  );
}
