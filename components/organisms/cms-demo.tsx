'use client';

import { useEffect, useId, useState } from 'react';
import { CakeSlice, Check, Coffee, Croissant, Crown, Eye, Flower2, Gem, Pencil, RotateCcw, Scissors, Sparkles, type LucideIcon } from 'lucide-react';
import { formatINR } from '@/lib/estimator';
import { trackEvent } from '@/lib/analytics';

/* A simplified, in-browser model of editing a website in a CMS. Nothing is saved or sent anywhere. */

type Photo = { icon: LucideIcon; from: string; to: string; label: string };
type Product = { name: string; price: number; photo: number };
type Content = { name: string; headline: string; offerOn: boolean; offer: string; products: Product[]; color: string; whatsapp: boolean };
type Preset = { id: string; label: string; photos: Photo[]; content: Content };

const COLORS = [
  { value: '#0051FF', label: 'Blue' },
  { value: '#A16207', label: 'Gold' },
  { value: '#0F766E', label: 'Teal' },
  { value: '#BE185D', label: 'Rose' },
];

const PRESETS: Preset[] = [
  {
    id: 'jewellery', label: 'Jewellery shop',
    photos: [
      { icon: Crown, from: '#FDE68A', to: '#D97706', label: 'Necklace photo' },
      { icon: Sparkles, from: '#FEF3C7', to: '#CA8A04', label: 'Earrings photo' },
      { icon: Gem, from: '#E0F2FE', to: '#0284C7', label: 'Ring photo' },
    ],
    content: {
      name: 'Mehta Jewellers', headline: 'Handcrafted gold for every occasion', offerOn: true, offer: 'Festive offer: free cleaning with every purchase',
      products: [{ name: 'Bridal necklace set', price: 185000, photo: 0 }, { name: 'Gold jhumkas', price: 42000, photo: 1 }, { name: 'Diamond ring', price: 65000, photo: 2 }],
      color: '#A16207', whatsapp: true,
    },
  },
  {
    id: 'cafe', label: 'Café',
    photos: [
      { icon: Coffee, from: '#E7D3C1', to: '#7C4A2D', label: 'Coffee photo' },
      { icon: CakeSlice, from: '#FCE7F3', to: '#BE185D', label: 'Cake photo' },
      { icon: Croissant, from: '#FEF3C7', to: '#B45309', label: 'Croissant photo' },
    ],
    content: {
      name: 'The Corner Café', headline: 'Fresh coffee, baked every morning', offerOn: true, offer: 'Combo: any coffee + croissant for ₹199',
      products: [{ name: 'Cappuccino', price: 160, photo: 0 }, { name: 'Chocolate cake slice', price: 180, photo: 1 }, { name: 'Butter croissant', price: 120, photo: 2 }],
      color: '#0F766E', whatsapp: true,
    },
  },
  {
    id: 'salon', label: 'Salon',
    photos: [
      { icon: Scissors, from: '#E0E7FF', to: '#4338CA', label: 'Hair photo' },
      { icon: Sparkles, from: '#FCE7F3', to: '#DB2777', label: 'Facial photo' },
      { icon: Flower2, from: '#DCFCE7', to: '#15803D', label: 'Spa photo' },
    ],
    content: {
      name: 'Glow Salon & Spa', headline: 'Look good, feel better', offerOn: false, offer: 'Bridal packages now open for booking',
      products: [{ name: 'Hair spa', price: 1200, photo: 0 }, { name: 'Signature facial', price: 1800, photo: 1 }, { name: 'Aroma massage', price: 2500, photo: 2 }],
      color: '#BE185D', whatsapp: true,
    },
  },
];

const domain = (name: string) => `www.${name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '') || 'yourbusiness'}.in`;
const same = (a: Content, b: Content) => JSON.stringify(a) === JSON.stringify(b);

const inputCls = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-[#0051FF] focus:ring-2 focus:ring-[#0051FF]/20';
const labelCls = 'mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600';

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="inline-flex items-center gap-3 text-sm font-semibold text-slate-700">
      <span className={`relative h-6 w-11 rounded-full transition ${checked ? 'bg-[#0051FF]' : 'bg-slate-300'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${checked ? 'left-5.5' : 'left-0.5'}`} />
      </span>
      {label}
    </button>
  );
}

function PhotoTile({ photo, className = '' }: { photo: Photo; className?: string }) {
  const Icon = photo.icon;
  return (
    <div role="img" aria-label={photo.label} className={`flex items-center justify-center ${className}`} style={{ background: `linear-gradient(135deg, ${photo.from}, ${photo.to})` }}>
      <Icon aria-hidden="true" className="h-1/3 w-1/3 text-white drop-shadow" strokeWidth={1.6} />
    </div>
  );
}

function Preview({ c, photos, live }: { c: Content; photos: Photo[]; live: boolean }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_60px_-30px_rgba(11,17,30,0.35)]">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /><span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="ml-2 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs font-semibold text-slate-500">{domain(c.name)}</span>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${live ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>{live ? 'Live' : 'Preview'}</span>
      </div>
      {c.offerOn && c.offer.trim() && (
        <div className="px-4 py-2 text-center text-xs font-bold text-white" style={{ background: c.color }}>{c.offer}</div>
      )}
      <div className="flex items-center justify-between px-5 py-4">
        <span className="truncate text-base font-black tracking-tight" style={{ color: c.color }}>{c.name || 'Your business'}</span>
        <span className="hidden gap-4 text-xs font-semibold text-slate-500 sm:flex"><span>Home</span><span>Shop</span><span>Contact</span></span>
      </div>
      <div className="px-5 pb-6 pt-2">
        <h3 className="max-w-md text-2xl font-bold leading-tight tracking-tight text-[#0B111E] sm:text-3xl">{c.headline || 'Your headline'}</h3>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {c.products.map((p, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-slate-200">
              <PhotoTile photo={photos[p.photo]} className="aspect-square" />
              <div className="p-2.5">
                <p className="line-clamp-2 text-xs font-bold leading-snug text-slate-900 sm:text-sm">{p.name || 'Product'}</p>
                <p className="text-xs font-bold sm:text-sm" style={{ color: c.color }}>{formatINR(p.price || 0)}</p>
              </div>
            </div>
          ))}
        </div>
        {c.whatsapp && (
          <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white">Order on WhatsApp</span>
        )}
      </div>
    </div>
  );
}

export function CmsDemo() {
  const id = useId();
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const preset = PRESETS.find((p) => p.id === presetId)!;
  const [draft, setDraft] = useState<Content>(preset.content);
  const [published, setPublished] = useState<Content>(preset.content);
  const [toast, setToast] = useState(false);
  const [view, setView] = useState<'edit' | 'preview'>('edit');
  const [edited, setEdited] = useState(false);
  const dirty = !same(draft, published);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(false), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const choosePreset = (p: Preset) => { setPresetId(p.id); setDraft(p.content); setPublished(p.content); setToast(false); };
  const set = (patch: Partial<Content>) => {
    if (!edited) { setEdited(true); trackEvent('cms_demo_edit', { preset: presetId }); }
    setDraft((d) => ({ ...d, ...patch }));
  };
  const setProduct = (i: number, patch: Partial<Product>) => set({ products: draft.products.map((p, k) => (k === i ? { ...p, ...patch } : p)) });
  const publish = () => { setPublished(draft); setToast(true); setView('preview'); trackEvent('cms_demo_publish', { preset: presetId }); };

  return (
    <div>
      {/* Business type */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Pick a business type">
        <span className="mr-1 text-sm font-semibold text-slate-600">Try it as a:</span>
        {PRESETS.map((p) => (
          <button key={p.id} type="button" onClick={() => choosePreset(p)} aria-pressed={p.id === presetId}
            className={`rounded-full border px-4 py-2 text-sm font-bold transition ${p.id === presetId ? 'border-[#0051FF] bg-[#0051FF] text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-[#0051FF]'}`}>
            {p.label}
          </button>
        ))}
      </div>

      {/* Mobile switch */}
      <div className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 lg:hidden" role="tablist" aria-label="Editor or website">
        {(['edit', 'preview'] as const).map((v) => (
          <button key={v} type="button" role="tab" aria-selected={view === v} onClick={() => setView(v)}
            className={`inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold transition ${view === v ? 'bg-white text-[#0B111E] shadow' : 'text-slate-600'}`}>
            {v === 'edit' ? <><Pencil aria-hidden="true" className="h-4 w-4" /> Edit content</> : <><Eye aria-hidden="true" className="h-4 w-4" /> See website</>}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
        {/* ── Editor ── */}
        <div className={`${view === 'edit' ? 'block' : 'hidden'} rounded-2xl border border-slate-200 bg-[#F8F9FC] lg:block`}>
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
            <p className="text-sm font-bold text-[#0B111E]">Content editor</p>
            <p aria-live="polite" className={`text-xs font-bold ${dirty ? 'text-amber-700' : 'text-green-700'}`}>
              {dirty ? '● Unpublished changes' : '✓ Published'}
            </p>
          </div>

          <div className="space-y-5 p-5">
            <div>
              <label htmlFor={`${id}-name`} className={labelCls}>Business name</label>
              <input id={`${id}-name`} className={inputCls} value={draft.name} maxLength={40} onChange={(e) => set({ name: e.target.value })} />
            </div>
            <div>
              <label htmlFor={`${id}-head`} className={labelCls}>Headline</label>
              <input id={`${id}-head`} className={inputCls} value={draft.headline} maxLength={70} onChange={(e) => set({ headline: e.target.value })} />
            </div>
            <div className="space-y-2.5">
              <Toggle checked={draft.offerOn} onChange={(v) => set({ offerOn: v })} label="Show offer banner" />
              {draft.offerOn && (
                <>
                  <label htmlFor={`${id}-offer`} className="sr-only">Offer text</label>
                  <input id={`${id}-offer`} className={inputCls} value={draft.offer} maxLength={70} onChange={(e) => set({ offer: e.target.value })} />
                </>
              )}
            </div>

            <fieldset className="space-y-3">
              <legend className={labelCls}>Products &amp; prices</legend>
              {draft.products.map((p, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-3">
                  <div className="grid grid-cols-[minmax(0,1fr)_7.5rem] gap-2">
                    <div>
                      <label htmlFor={`${id}-p${i}`} className="sr-only">Product {i + 1} name</label>
                      <input id={`${id}-p${i}`} className={inputCls} value={p.name} maxLength={30} onChange={(e) => setProduct(i, { name: e.target.value })} />
                    </div>
                    <div className="relative">
                      <label htmlFor={`${id}-pr${i}`} className="sr-only">Product {i + 1} price in rupees</label>
                      <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">₹</span>
                      <input id={`${id}-pr${i}`} className={`${inputCls} pl-7`} type="number" inputMode="numeric" min={0} max={9999999} value={p.price}
                        onChange={(e) => setProduct(i, { price: Math.max(0, Math.min(9999999, Number(e.target.value) || 0)) })} />
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2" role="radiogroup" aria-label={`Photo for product ${i + 1}`}>
                    <span className="text-xs font-semibold text-slate-500">Photo:</span>
                    {preset.photos.map((ph, k) => (
                      <button key={k} type="button" role="radio" aria-checked={p.photo === k} aria-label={ph.label} onClick={() => setProduct(i, { photo: k })}
                        className={`overflow-hidden rounded-lg ring-offset-2 transition ${p.photo === k ? 'ring-2 ring-[#0051FF]' : 'opacity-70 hover:opacity-100'}`}>
                        <PhotoTile photo={ph} className="h-9 w-9" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </fieldset>

            <div>
              <p className={labelCls} id={`${id}-color`}>Brand colour</p>
              <div className="flex gap-2" role="radiogroup" aria-labelledby={`${id}-color`}>
                {COLORS.map((c) => (
                  <button key={c.value} type="button" role="radio" aria-checked={draft.color === c.value} aria-label={c.label} onClick={() => set({ color: c.value })}
                    className={`h-9 w-9 rounded-full ring-offset-2 transition ${draft.color === c.value ? 'ring-2 ring-[#0B111E]' : ''}`} style={{ background: c.value }} />
                ))}
              </div>
            </div>
            <Toggle checked={draft.whatsapp} onChange={(v) => set({ whatsapp: v })} label="Show WhatsApp order button" />
          </div>

          <div className="flex items-center gap-3 border-t border-slate-200 px-5 py-4">
            <button type="button" onClick={publish} disabled={!dirty}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0051FF] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0041CC] disabled:cursor-not-allowed disabled:bg-slate-300">
              <Check aria-hidden="true" className="h-4 w-4" /> Publish
            </button>
            <button type="button" onClick={() => choosePreset(preset)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-[#0051FF]">
              <RotateCcw aria-hidden="true" className="h-4 w-4" /> Reset
            </button>
          </div>
        </div>

        {/* ── Website ── */}
        <div className={`${view === 'preview' ? 'block' : 'hidden'} lg:sticky lg:top-28 lg:block`}>
          <Preview c={draft} photos={preset.photos} live={!dirty} />
          <p className="mt-3 text-center text-xs text-slate-500">
            {dirty ? 'You’re seeing a live preview. Press Publish to put it on the website.' : 'This is what visitors see.'}
          </p>
        </div>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-28 z-50 flex justify-center px-4">
        {toast && (
          <p className="pointer-events-auto rounded-xl bg-[#0B111E] px-5 py-3.5 text-sm font-semibold text-white shadow-2xl">
            <span className="text-[#4ADE80]">✓</span> Published. Your website is updated, no developer needed.
          </p>
        )}
      </div>
    </div>
  );
}
