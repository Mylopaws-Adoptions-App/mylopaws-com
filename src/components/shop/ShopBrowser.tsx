'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search } from '../Icons';
import { Card, CONCERNS, imgSrc, inr, productPath } from '@/lib/shop-core';
import { ProductCard } from './ProductCard';
import { track } from '@/lib/track';
import { logSearch } from '@/lib/shop-search';

type Sort = 'featured' | 'low' | 'high' | 'save';
const PAGE = 24;
const SORTS: Record<Sort, string> = { featured: 'Popular first', low: 'Price: low to high', high: 'Price: high to low', save: 'Biggest savings' };
/** Lowercase, no punctuation: "Anti-Tick" and "anti tick" match the same way. */
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const WA = 'https://wa.me/919071091699?text=';

/**
 * Catalogue with search and filters.
 * Mobile: a slim sticky bar (search + Filters button) so results stay visible above the keyboard; live
 * suggestions while typing; Enter / "See all" closes the keyboard and jumps to the results; filters live in
 * a bottom sheet. Desktop keeps the full filter row.
 */
export function ShopBrowser({ items, concernCounts }: { items: Card[]; concernCounts: [string, number][] }) {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get('q') ?? '');
  const [pet, setPet] = useState<string>(sp.get('pet') ?? 'all');
  const [concern, setConcern] = useState<string>(sp.get('concern') ?? 'all');
  const [cat, setCat] = useState<string>('all');
  const [brand, setBrand] = useState<string>(sp.get('brand') ?? 'all');
  const [sort, setSort] = useState<Sort>('featured');
  const [rxOnly, setRxOnly] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [focused, setFocused] = useState(false);
  const [sheet, setSheet] = useState(false);
  const first = useRef(true);
  const countRef = useRef(0);
  const lastLogged = useRef('');
  const inputRef = useRef<HTMLInputElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const cats = useMemo(() => [...new Set(items.map((p) => p.c ?? 'Other'))].sort(), [items]);
  const brands = useMemo(() => [...new Set(items.map((p) => p.b).filter(Boolean) as string[])].sort(), [items]);
  const hay = useMemo(() => new Map(items.map((p) => [p.h, norm(`${p.t} ${p.b ?? ''} ${p.c ?? ''} ${p.pk ?? ''} ${p.cn.map((c) => CONCERNS[c]?.label ?? c).join(' ')}`)])), [items]);

  const shown = useMemo(() => {
    const words = norm(q).split(' ').filter(Boolean);
    const out = items.filter((p) =>
      (pet === 'all' || p.pt === pet || p.pt === 'both') &&
      (concern === 'all' || p.cn.includes(concern)) &&
      (cat === 'all' || p.c === cat) &&
      (brand === 'all' || p.b === brand) &&
      (!rxOnly || p.rx) &&
      words.every((w) => hay.get(p.h)!.includes(w)));
    const price = (p: Card) => p.p ?? Infinity;
    const sv = (p: Card) => (p.p && p.m ? p.m - p.p : 0);
    if (sort === 'low') out.sort((a, b) => price(a) - price(b));
    else if (sort === 'high') out.sort((a, b) => (b.p ?? 0) - (a.p ?? 0));
    else if (sort === 'save') out.sort((a, b) => sv(b) - sv(a));
    else if (words.length) {
      // searching: titles that start with the term first, then the usual order
      const w0 = words[0];
      const starts = (p: Card) => (norm(p.t).startsWith(w0) || norm(p.b ?? '').startsWith(w0) ? 0 : 1);
      out.sort((a, b) => starts(a) - starts(b) || Number(b.best) - Number(a.best) || a.r - b.r || a.t.localeCompare(b.t));
    } else out.sort((a, b) => Number(b.best) - Number(a.best) || Number(b.f) - Number(a.f) || a.r - b.r || a.t.localeCompare(b.t));
    return out;
  }, [items, hay, q, pet, concern, cat, brand, sort, rxOnly]);

  countRef.current = shown.length;
  const fireSearch = (term: string) => { const t = term.trim(); if (!t || t === lastLogged.current) return; lastLogged.current = t; logSearch(t, countRef.current); };
  useEffect(() => {
    if (!q.trim()) { lastLogged.current = ''; return; }
    const t = setTimeout(() => fireSearch(q), 800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  useEffect(() => { setLimit(PAGE); }, [q, pet, concern, cat, brand, sort, rxOnly]);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = setTimeout(() => track('filter_apply', { pet, concern, category: cat, brand, sort, rx_only: rxOnly, search: q || undefined, results: shown.length }), 600);
    return () => clearTimeout(t);
  }, [pet, concern, cat, brand, sort, rxOnly, q, shown.length]);
  // the sheet takes the whole screen: stop the page behind it from scrolling, close on Escape
  useEffect(() => {
    if (!sheet) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setSheet(false);
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', esc); };
  }, [sheet]);

  const pickConcern = (c: string) => { setConcern(c); if (c !== 'all') track('concern_select', { concern: c }); };
  const filterCount = [pet !== 'all', concern !== 'all', cat !== 'all', brand !== 'all', rxOnly].filter(Boolean).length;
  const active = filterCount > 0 || !!q;
  const reset = () => { setQ(''); setPet('all'); setConcern('all'); setCat('all'); setBrand('all'); setRxOnly(false); };

  /** Bring the bar to the top of the screen so suggestions and results have room above the keyboard. */
  const dock = () => {
    const bar = barRef.current;
    if (!bar || window.innerWidth > 760) return;
    const header = document.querySelector('.site-header') as HTMLElement | null;
    const top = bar.getBoundingClientRect().top - (header?.offsetHeight ?? 0);
    if (top > 2) window.scrollTo({ top: window.scrollY + top, behavior: 'smooth' });
  };
  /** Close the keyboard and show the result grid just under the bar. */
  const showResults = () => {
    inputRef.current?.blur();
    setFocused(false);
    fireSearch(q);
    requestAnimationFrame(() => {
      const el = resultsRef.current, bar = barRef.current;
      if (!el) return;
      const offset = (bar?.getBoundingClientRect().bottom ?? 120) + 8;
      window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - offset, behavior: 'smooth' });
    });
  };

  const suggest = focused && q.trim().length >= 2;
  const filters = (
    <>
      <label className="sf"><span>Pet</span><select value={pet} onChange={(e) => setPet(e.target.value)}><option value="all">Dogs & cats</option><option value="dog">Dogs</option><option value="cat">Cats</option></select></label>
      <label className="sf"><span>Category</span><select value={cat} onChange={(e) => setCat(e.target.value)}><option value="all">All categories</option>{cats.map((c) => <option key={c}>{c}</option>)}</select></label>
      <label className="sf"><span>Brand</span><select value={brand} onChange={(e) => setBrand(e.target.value)}><option value="all">All brands</option>{brands.map((b) => <option key={b}>{b}</option>)}</select></label>
      <label className="sf"><span>Sort</span><select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>{(Object.keys(SORTS) as Sort[]).map((k) => <option key={k} value={k}>{SORTS[k]}</option>)}</select></label>
    </>
  );

  return (
    <div id="catalogue">
      <div className={`shop-bar${focused ? ' is-typing' : ''}`} ref={barRef}>
        <div className="wrap">
          <div className="sb-row">
            <label className="shop-search">
              <Search />
              <span className="sr-only">Search the shop</span>
              <input
                ref={inputRef} type="search" inputMode="search" enterKeyHint="search" autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
                placeholder="Search products, brands, concerns" value={q}
                onChange={(e) => setQ(e.target.value)}
                onFocus={() => { clearTimeout(blurTimer.current); setFocused(true); dock(); }}
                onBlur={() => { blurTimer.current = setTimeout(() => setFocused(false), 150); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); showResults(); } }}
              />
              {q && <button type="button" className="sb-clear" aria-label="Clear search" onMouseDown={(e) => e.preventDefault()} onClick={() => { setQ(''); inputRef.current?.focus(); }}>×</button>}
            </label>
            {focused ? (
              <button type="button" className="sb-btn sb-cancel" onMouseDown={(e) => e.preventDefault()} onClick={showResults}>Done</button>
            ) : (
              <button type="button" className="sb-btn sb-filter" onClick={() => setSheet(true)} aria-haspopup="dialog">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                Filters{filterCount ? <b>{filterCount}</b> : null}
              </button>
            )}
          </div>

          {/* live status under the search box (mobile), so you always see what happened */}
          {(q || filterCount > 0) && !suggest && (
            <div className="sb-status" aria-live="polite">
              <span><b>{shown.length}</b> {shown.length === 1 ? 'product' : 'products'}{q ? <> for &ldquo;{q.trim()}&rdquo;</> : null}</span>
              <button type="button" className="linkbtn" onClick={reset}>Clear all</button>
            </div>
          )}

          {suggest && (
            <div className="sb-suggest" role="listbox" aria-label="Matching products">
              {shown.length === 0 ? (
                <div className="sb-none">No match for &ldquo;{q.trim()}&rdquo;. <a href={WA + encodeURIComponent(`Hi Mylopaws, do you have ${q.trim()}?`)}>Ask us on WhatsApp</a>, we usually source it in a day or two.</div>
              ) : (
                <>
                  {shown.slice(0, 5).map((p) => (
                    <Link key={p.h} href={productPath(p.h)} className="sb-item" role="option" aria-selected={false} onMouseDown={(e) => e.preventDefault()} onClick={() => track('search_suggestion_click', { search: q, item_id: p.h })}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={imgSrc(p.i)} alt="" width={44} height={44} loading="lazy" />
                      <span className="sb-t"><small>{p.b}</small>{p.t}</span>
                      {p.p ? <b>{inr(p.p)}</b> : null}
                    </Link>
                  ))}
                  <button type="button" className="sb-all" onMouseDown={(e) => e.preventDefault()} onClick={showResults}>See all {shown.length} result{shown.length === 1 ? '' : 's'} →</button>
                </>
              )}
            </div>
          )}

          <div className="shop-filters">{filters}</div>
        </div>
      </div>

      <div className="wrap">
        <div className="chiprow shop-concerns" role="group" aria-label="Shop by concern">
          <button className="chip" aria-pressed={concern === 'all'} onClick={() => pickConcern('all')}>All concerns</button>
          {concernCounts.map(([c, n]) => (
            <button key={c} className="chip" aria-pressed={concern === c} onClick={() => pickConcern(c)}>{CONCERNS[c]?.label ?? c}<small>{n}</small></button>
          ))}
        </div>
        <div className="shop-meta" ref={resultsRef}>
          <span>{shown.length} product{shown.length === 1 ? '' : 's'}{q ? <> for &ldquo;{q.trim()}&rdquo;</> : null}</span>
          <label className="chk"><input type="checkbox" checked={rxOnly} onChange={(e) => setRxOnly(e.target.checked)} /> Prescription medicines only</label>
          {active && <button type="button" className="linkbtn" onClick={reset}>Clear filters</button>}
        </div>
        {shown.length === 0 ? (
          <div className="empty">
            <p>Nothing matches{q ? <> &ldquo;{q.trim()}&rdquo;</> : null} yet.</p>
            <p>Check the spelling, try a brand or a concern like &ldquo;ticks&rdquo;, or <a href={WA + encodeURIComponent(`Hi Mylopaws, I'm looking for ${q.trim() || 'a product'}.`)}>message us on WhatsApp</a>. We usually source it within a day or two.</p>
            {active && <button type="button" className="btn btn-ghost" onClick={reset}>Clear search and filters</button>}
          </div>
        ) : (
          <>
            <div className="sp-grid">{shown.slice(0, limit).map((p) => <ProductCard key={p.h} p={p} list="Shop" />)}</div>
            {shown.length > limit && <div className="more-row"><button type="button" className="btn btn-ghost" onClick={() => setLimit((l) => l + PAGE * 2)}>Show more ({shown.length - limit} left)</button></div>}
          </>
        )}
      </div>

      {sheet && (
        <div className="sheet-wrap" onClick={() => setSheet(false)}>
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Filters" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-head">
              <h3>Filters</h3>
              <button type="button" className="sheet-x" aria-label="Close filters" onClick={() => setSheet(false)}>×</button>
            </div>
            <div className="sheet-body">
              {filters}
              <div className="sf"><span>Concern</span>
                <div className="chiprow wrapchips">
                  <button className="chip" aria-pressed={concern === 'all'} onClick={() => pickConcern('all')}>All</button>
                  {concernCounts.map(([c, n]) => <button key={c} className="chip" aria-pressed={concern === c} onClick={() => pickConcern(c)}>{CONCERNS[c]?.label ?? c}<small>{n}</small></button>)}
                </div>
              </div>
              <label className="chk"><input type="checkbox" checked={rxOnly} onChange={(e) => setRxOnly(e.target.checked)} /> Prescription medicines only</label>
            </div>
            <div className="sheet-foot">
              <button type="button" className="btn btn-ghost" onClick={reset} disabled={!active}>Clear all</button>
              <button type="button" className="btn btn-primary" onClick={() => { setSheet(false); showResults(); }}>Show {shown.length} product{shown.length === 1 ? '' : 's'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
