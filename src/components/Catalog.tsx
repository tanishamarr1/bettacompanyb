import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, Plus, Minus, X, SearchX } from "lucide-react";
import { PRODUCTS, key, type Product } from "../data/products";
import { cn, money, wa } from "../lib/utils";

export type Cart = Record<string, number>;
const TABS = ["Todo", "Desechable", "Líquido"] as const;

function Card({ p, add }: { p: Product; add: (p: Product) => void }) {
  return (
    <motion.article layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} whileHover={{ y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 transition-colors hover:border-accent/50">
      <div className="relative aspect-square overflow-hidden bg-black">
        <img src={p.image} alt={`${p.brand} ${p.name}`} width={400} height={400} loading="lazy" decoding="async" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
        {p.soldOut && <span className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs ring-1 ring-white/15">Agotado</span>}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs text-accent">{p.brand}</p>
        <h3 className="line-clamp-2 min-h-12 font-semibold leading-6">{p.name}</h3>
        <p className="text-xs text-neutral-500">{p.soldOut ? "Agotado por ahora" : "Stock sujeto a confirmación"}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="leading-tight"><b className="text-xl">{money(p.price)}</b><br /><s className="text-xs text-neutral-500">{money(p.was)}</s></div>
          {p.soldOut
            ? <a href={wa(`Hola, avísame cuando llegue: ${key(p)}`)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold">Avísame</a>
            : <motion.button whileTap={{ scale: .94 }} onClick={() => add(p)} className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-black"><Plus size={15} />Agregar</motion.button>}
        </div>
      </div>
    </motion.article>);
}

export function Catalog({ add }: { add: (p: Product) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Todo"); const [q, setQ] = useState(""); const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 350); return () => clearTimeout(t); }, []);
  const list = useMemo(() => PRODUCTS.filter((p) => (tab === "Todo" || p.type === tab) && key(p).toLowerCase().includes(q.trim().toLowerCase())), [tab, q]);
  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="mb-6 text-3xl font-bold">Catálogo</h2>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" role="group" aria-label="Filtrar por tipo">{TABS.map((t) => (
          <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)} className={cn("rounded-full border px-5 py-2 text-sm transition", tab === t ? "border-white bg-white text-black" : "border-white/15 text-neutral-400 hover:border-white/40")}>{t}</button>))}</div>
        <label className="relative"><span className="sr-only">Buscar sabor o marca</span><Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor o marca" className="w-64 rounded-full border border-white/15 bg-neutral-950 py-2.5 pl-10 pr-4" /></label>
      </div>
      {loading ? <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4" aria-busy="true">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-80 animate-pulse rounded-2xl bg-neutral-900" />)}</div>
        : list.length === 0 ? <div className="grid place-items-center gap-3 py-16 text-neutral-400"><SearchX /><p>No encontramos ese producto. Escríbenos y lo consultamos.</p></div>
        : <motion.div layout className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"><AnimatePresence mode="popLayout">{list.map((p) => <Card key={key(p)} p={p} add={add} />)}</AnimatePresence></motion.div>}
    </section>);
}

export function CartDrawer({ cart, open, close, change }: { cart: Cart; open: boolean; close: () => void; change: (p: Product, d: number) => void }) {
  const items = PRODUCTS.filter((p) => cart[key(p)]).map((p) => ({ p, q: cart[key(p)] }));
  const total = items.reduce((s, i) => s + i.p.price * i.q, 0); const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (!open) return; btn.current?.focus(); const f = (e: KeyboardEvent) => e.key === "Escape" && close(); addEventListener("keydown", f); document.body.style.overflow = "hidden"; return () => { removeEventListener("keydown", f); document.body.style.overflow = ""; }; }, [open, close]);
  const msg = "Hola, quiero pedir:\n" + items.map((i) => `- ${i.q}x ${key(i.p)} (${money(i.p.price * i.q)})`).join("\n") + `\nTotal: ${money(total)}`;
  return (
    <AnimatePresence>{open && (<>
      <motion.div className="fixed inset-0 z-40 bg-black/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
      <motion.aside role="dialog" aria-modal="true" aria-label="Tu pedido" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-md flex-col gap-4 overflow-auto border-l border-white/10 bg-neutral-950 p-6">
        <div className="flex items-center justify-between"><h2 className="text-xl font-bold">Tu pedido</h2><button ref={btn} onClick={close} aria-label="Cerrar" className="rounded-full p-2 hover:bg-white/10"><X /></button></div>
        {items.length === 0 ? <p className="text-neutral-400">Aún no has agregado productos.</p> : (
          <ul className="grid gap-4">{items.map(({ p, q }) => (
            <li key={key(p)} className="grid grid-cols-[1fr_auto_auto] items-center gap-3">
              <span className="text-sm">{p.name}<small className="block text-neutral-500">{p.brand}</small></span>
              <span className="flex items-center gap-2"><button aria-label="Quitar uno" onClick={() => change(p, -1)} className="rounded-full border border-white/15 p-1.5"><Minus size={14} /></button><b className="w-5 text-center">{q}</b><button aria-label="Agregar uno" onClick={() => change(p, 1)} className="rounded-full border border-white/15 p-1.5"><Plus size={14} /></button></span>
              <b>{money(p.price * q)}</b></li>))}</ul>)}
        <div className="mt-auto flex justify-between border-t border-white/10 pt-4 text-lg"><span>Total</span><b>{money(total)}</b></div>
        {items.length > 0 && <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent py-3 text-center font-bold text-black">Enviar pedido por WhatsApp</a>}
      </motion.aside></>)}</AnimatePresence>);
}
