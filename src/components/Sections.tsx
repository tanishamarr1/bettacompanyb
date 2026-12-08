import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ShoppingBag, ArrowRight, MessageCircle } from "lucide-react";
import * as Acc from "@radix-ui/react-accordion";
import { LOGO, cn, wa } from "../lib/utils";

const NAV = [["Inicio", "#inicio"], ["Nosotros", "#nosotros"], ["Catálogo", "#catalogo"], ["Comercial", "#comercial"], ["Contacto", "#contacto"]];

export function Navbar({ count, openCart }: { count: number; openCart: () => void }) {
  const [sc, setSc] = useState(false); const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSc(scrollY > 20); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  return (
    <header className={cn("sticky top-0 z-30 border-b transition-colors", sc ? "border-white/10 bg-black/80 backdrop-blur-xl" : "border-transparent bg-transparent")}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#inicio" aria-label="Betta Company, inicio"><img src={LOGO} alt="Betta Company" width={44} height={44} className="rounded-full" /></a>
        <nav className="hidden gap-7 text-sm text-neutral-300 md:flex" aria-label="Principal">{NAV.map(([n, h]) => <a key={h} href={h} className="transition hover:text-accent">{n}</a>)}</nav>
        <div className="flex items-center gap-2">
          <button onClick={openCart} className="flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-bold text-black"><ShoppingBag size={16} />Pedido ({count})</button>
          <button className="rounded-full border border-white/15 p-2 md:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-black md:hidden" aria-label="Móvil">
          {NAV.map(([n, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block px-5 py-4 text-lg">{n}</a>)}
        </motion.nav>)}</AnimatePresence>
    </header>);
}

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }} className="order-2 grid gap-5 md:order-1">
          <h1 className="text-5xl font-extrabold tracking-tight md:text-7xl">Betta Company</h1>
          <p className="max-w-md text-lg text-neutral-300">Líquidos y desechables para adultos. Catálogo claro, atención directa por WhatsApp y trato profesional.</p>
          <div className="flex flex-wrap gap-3"><a href="#nosotros" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-black transition hover:brightness-110">Conocer la empresa <ArrowRight size={16} /></a>
            <a href="#catalogo" className="rounded-full border border-white/20 px-6 py-3 transition hover:border-accent">Ver catálogo</a></div>
          <p className="text-xs text-neutral-500">Productos con nicotina. Venta exclusiva a mayores de 18 años.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }} className="order-1 grid place-items-center md:order-2">
          <img src={LOGO} alt="Logo de Betta Company" width={384} height={384} fetchPriority="high" className="aspect-square w-64 rounded-full shadow-[0_0_80px_-10px_rgba(57,255,106,.35)] ring-1 ring-white/10 md:w-96" />
        </motion.div>
      </div>
    </section>);
}

const INFO = ["Atención directa por WhatsApp", "Venta solo a mayores de 18 años", "Consultas para comercios y mayoristas", "Nota 75 · Betta Ice · Brutal · Betta POD", "Confirma stock y entrega por WhatsApp"];
export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-neutral-950 py-3" aria-label="Información de la empresa">
      <div className="flex w-max gap-12 whitespace-nowrap text-sm text-neutral-300 motion-safe:animate-marquee">
        {[...INFO, ...INFO].map((t, i) => <span key={i} aria-hidden={i >= INFO.length} className="flex items-center gap-12">{t}<span className="text-accent">●</span></span>)}
      </div>
    </div>);
}

const TODO = (t: string) => <span className="rounded border border-dashed border-amber-400/50 px-1.5 text-amber-300">[Completar: {t}]</span>;
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-80px" }, transition: { duration: .6 } } as const;
const HISTORY = [
  "BETTA COMPANY nace de una visión: construir una marca con identidad propia, una imagen diferenciada y una propuesta comercial enfocada en la calidad, la innovación y la evolución constante.",
  "Desde sus inicios, la idea fue desarrollar una empresa que fuera más allá de ofrecer productos: crear una experiencia de marca reconocible, moderna y profesional, capaz de conectar con sus clientes a través de una atención cercana y una identidad visual auténtica.",
  "Con el paso del tiempo, BETTA COMPANY ha apostado por fortalecer su presencia, ampliar su catálogo y desarrollar nuevos canales de comunicación, manteniendo siempre el compromiso con la organización, la transparencia y el servicio.",
  "Hoy, BETTA COMPANY representa una visión de crecimiento, evolución y diferenciación. Una marca que mira hacia el futuro, que busca innovar constantemente y que trabaja para construir relaciones comerciales basadas en la confianza.",
];
const PILLARS = [
  ["Nuestra filosofía", "Creemos que una marca se construye con identidad, consistencia y dedicación. Cada detalle importa: desde la presentación hasta la experiencia que ofrecemos."],
  ["Nuestra misión", "Desarrollar una experiencia comercial moderna y profesional, ofreciendo información clara, atención de calidad y una identidad que nos distinga."],
  ["Nuestra visión", "Consolidarnos como una marca reconocida por su identidad, profesionalismo y evolución constante."],
];
const VALUES = ["Identidad", "Profesionalismo", "Transparencia", "Responsabilidad", "Innovación", "Compromiso"];
export function About() {
  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-5 py-20">
      <motion.div {...fade} className="grid max-w-3xl gap-4"><h2 className="text-3xl font-bold md:text-4xl">Nuestra historia</h2>
        {HISTORY.map((t) => <p key={t} className="leading-7 text-neutral-300">{t}</p>)}</motion.div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">{PILLARS.map(([t, d]) => (
        <motion.article key={t} {...fade} className="rounded-2xl border border-white/10 bg-neutral-950 p-6"><h3 className="mb-2 font-semibold text-accent">{t}</h3><p className="leading-7 text-neutral-300">{d}</p></motion.article>))}</div>
      <motion.div {...fade} className="mt-12"><h3 className="mb-4 text-xl font-semibold">Nuestros valores</h3>
        <ul className="flex flex-wrap gap-3">{VALUES.map((v) => <li key={v} className="rounded-full border border-white/15 px-5 py-2 text-sm">{v}</li>)}</ul></motion.div>
      <motion.div {...fade} className="mt-12 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-2">
        <p className="text-neutral-300"><b>Qué hacemos.</b> Comercializamos líquidos y desechables de vapeo bajo las marcas Nota 75, Betta Ice, Brutal y Betta POD.</p>
        <p className="text-neutral-300"><b>Atención al cliente.</b> Atendemos pedidos y consultas de forma directa por WhatsApp.</p></motion.div>
    </section>);
}

const FAQ = [["¿Cómo hago un pedido?", "Agrega productos al carrito y toca “Enviar pedido”. Se abre WhatsApp con tu lista lista para confirmar disponibilidad y entrega."],
  ["¿Cómo se paga y cuánto tarda la entrega?", "Lo confirmamos por WhatsApp según tu zona."], ["¿Qué significan 80mg y 3mg?", "Es la concentración de nicotina del líquido: 80mg es alta y 3mg es baja."], ["¿Quién puede comprar?", "Solo mayores de 18 años."]];
export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-20"><h2 className="mb-6 text-3xl font-bold">Preguntas frecuentes</h2>
      <Acc.Root type="single" collapsible className="divide-y divide-white/10 rounded-2xl border border-white/10">
        {FAQ.map(([q, a]) => (
          <Acc.Item key={q} value={q}><Acc.Header><Acc.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium">{q}<span className="text-accent transition group-data-[state=open]:rotate-45">+</span></Acc.Trigger></Acc.Header>
            <Acc.Content className="acc overflow-hidden"><p className="px-5 pb-4 text-neutral-400">{a}</p></Acc.Content></Acc.Item>))}
      </Acc.Root></section>);
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-neutral-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div className="grid content-start gap-3">
          <img src={LOGO} alt="Betta Company" width={56} height={56} className="rounded-full" loading="lazy" />
          <p className="text-sm text-neutral-400">Líquidos y desechables para adultos. Productos con nicotina.</p>
        </div>
        <div className="grid content-start gap-2 text-sm">
          <b>Navegación</b>
          {NAV.map(([n, h]) => (
            <a key={h} href={h} className="text-neutral-400 hover:text-accent">{n}</a>
          ))}
        </div>
        <div className="grid content-start gap-2 text-sm">
          <b>Contacto</b>
          <a className="inline-flex items-center gap-2 text-neutral-400 hover:text-accent" href={wa("Hola")} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={14} />WhatsApp
          </a>
          <a className="text-neutral-400 hover:text-accent" href="https://www.instagram.com/bettacompanyb/" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a className="text-neutral-400 hover:text-accent" href="https://www.tiktok.com/@bettacompany" target="_blank" rel="noopener noreferrer">
            TikTok
          </a>
          <a className="text-neutral-400 hover:text-accent" href="mailto:contacto@bettacompany.com">
            contacto@bettacompany.com
          </a>
          <a className="text-neutral-400 hover:text-accent" href="tel:+18090000000">
            +1 (809) 000-0000
          </a>
          <span className="text-neutral-400">Santo Domingo, República Dominicana</span>
          <div className="mt-1 flex gap-3 text-xs text-neutral-500">
            <a href="#privacidad" className="hover:text-accent">Política de privacidad</a>
            <span>•</span>
            <a href="#terminos" className="hover:text-accent">Términos y condiciones</a>
          </div>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-neutral-500">
        Venta solo a mayores de 18 años. © {new Date().getFullYear()} Betta Company®. Todos los derechos reservados.
      </p>
    </footer>
  );
}
