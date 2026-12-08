import { useCallback, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Loader, AgeGate } from "./components/Gate";
import { About, Faq, Footer, Hero, Marquee, Navbar } from "./components/Sections";
import { Catalog, CartDrawer, type Cart } from "./components/Catalog";
import { Contact } from "./components/Forms";
import { key, type Product } from "./data/products";
import { wa } from "./lib/utils";

export default function App() {
  const [loading, setLoading] = useState(true); const [cart, setCart] = useState<Cart>({}); const [open, setOpen] = useState(false);
  const [age, setAge] = useState(() => { try { return sessionStorage.getItem("age18") === "1"; } catch { return false; } });
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1300); return () => clearTimeout(t); }, []);
  const change = useCallback((p: Product, d: number) => setCart((c) => { const n = { ...c, [key(p)]: Math.max(0, (c[key(p)] ?? 0) + d) }; if (!n[key(p)]) delete n[key(p)]; return n; }), []);
  const close = useCallback(() => setOpen(false), []);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return (<>
    <Loader show={loading} />
    {!loading && !age && <AgeGate ok={() => { try { sessionStorage.setItem("age18", "1"); } catch {} setAge(true); }} />}
    <Navbar count={count} openCart={() => setOpen(true)} />
    <main><Hero /><Marquee /><About /><Catalog add={(p) => change(p, 1)} /><Faq /><Contact /></main>
    <Footer />
    <a href={wa("Hola, tengo una consulta")} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="fixed bottom-4 right-4 z-20 grid h-14 w-14 place-items-center rounded-full bg-accent text-black shadow-lg"><MessageCircle /></a>
    <CartDrawer cart={cart} open={open} close={close} change={change} />
  </>);
}
