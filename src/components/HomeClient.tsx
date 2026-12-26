"use client"
import Link from "next/link"
import { Product } from "@/types"
import { useCart } from "@/store/cart"
import { DEMO_PRODUCTS } from "@/lib/demo"

const TICKERS = ["Livraison partout en Algérie","Paiement à la livraison","Fragrances haut de gamme","Emballage premium","Service personnalisé","Collection exclusive"]

export default function HomeClient({ products }: { products: Product[] }) {
  const list = products.length > 0 ? products : DEMO_PRODUCTS
  const { addItem } = useCart()
  const F = "var(--font-montserrat)"
  const C = "var(--font-cormorant)"

  return (
    <div>
      <section style={{ position:"relative", minHeight:"100vh", display:"flex", alignItems:"flex-end", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"url(/parfums/accueil.jpg) 78% center/cover" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, #080808 0%, rgba(8,8,8,0.55) 50%, rgba(8,8,8,0.1) 100%)" }} />
        <div style={{ position:"relative", zIndex:10, padding:"0 clamp(1.25rem,4vw,2.5rem) clamp(4rem,10vh,8rem)", maxWidth:"900px" }}>
          <p style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.5em", textTransform:"uppercase", color:"#b8973e", marginBottom:"1.75rem" }}>Maison de Parfums · Collection {new Date().getFullYear()}</p>
          <h1 style={{ fontFamily:C, fontSize:"clamp(3.5rem,9vw,7.5rem)", fontWeight:300, lineHeight:1.0, marginBottom:"2rem", color:"#f5f0e8" }}>
            L&apos;Art du<br/><span className="gold-text">Parfum Rare</span>
          </h1>
          <p style={{ fontFamily:F, color:"rgba(245,240,232,0.82)", fontSize:"0.9rem", lineHeight:1.9, maxWidth:"420px", marginBottom:"3rem", fontWeight:300 }}>
            Des fragrances d&apos;exception nées de l&apos;alchimie entre tradition ancestrale et modernité audacieuse.
          </p>
          <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap" }}>
            <Link href="/collection" className="btn-primary"><span>Découvrir la Collection</span></Link>
            <Link href="/collection" className="btn-ghost">Nos Bestsellers</Link>
          </div>
        </div>
        <div style={{ position:"absolute", right:"2.5rem", bottom:"8rem", display:"flex", flexDirection:"column", alignItems:"center", gap:"0.75rem" }} className="hide-mobile">
          <div style={{ height:"50px", width:"1px", background:"linear-gradient(to bottom, transparent, #b8973e)" }} />
          <p style={{ fontFamily:F, fontSize:"0.68rem", letterSpacing:"0.3em", color:"#a39c8f", textTransform:"uppercase", writingMode:"vertical-rl" }}>Scroll</p>
        </div>
      </section>

      <div style={{ background:"#0e0e0e", borderTop:"1px solid #1a1a1a", borderBottom:"1px solid #1a1a1a", padding:"1rem 0", overflow:"hidden" }}>
        <div className="ticker-wrap">
          <div className="ticker-inner">
            {[...TICKERS,...TICKERS,...TICKERS,...TICKERS].map((t,i) => (
              <span key={i} style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#a39c8f", padding:"0 3rem", flexShrink:0 }}>
                <span style={{ color:"#b8973e", marginRight:"1rem" }}>✦</span>{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section style={{ padding:"clamp(4rem,9vw,8rem) clamp(1.25rem,4vw,2.5rem)", maxWidth:"1200px", margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"6rem", alignItems:"center" }} className="grid-2">
        <div>
          <p style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.4em", textTransform:"uppercase", color:"#b8973e", marginBottom:"1.5rem" }}>Notre philosophie</p>
          <h2 style={{ fontFamily:C, fontSize:"clamp(2rem,4vw,3.5rem)", fontWeight:300, lineHeight:1.15, marginBottom:"2rem" }}>Chaque parfum<br/>raconte une histoire</h2>
          <div className="divider-or" style={{ maxWidth:"80px", marginBottom:"2rem" }} />
          <p style={{ fontFamily:F, color:"#a39c8f", fontSize:"0.85rem", lineHeight:2, fontWeight:300, marginBottom:"2rem" }}>Nos maîtres parfumeurs sélectionnent les ingrédients les plus rares aux quatre coins du monde pour créer des fragrances qui éveillent les sens et habitent la mémoire.</p>
          <Link href="/collection" className="btn-ghost">En savoir plus</Link>
        </div>
        <div style={{ position:"relative" }}>
          <img src="/parfums/atelier.jpg" alt="Flacons Nuit Dorée et Lumière de Soie" style={{ width:"100%", aspectRatio:"3/4", objectFit:"cover", display:"block" }} />
          <div style={{ position:"absolute", bottom:"-2rem", left:"clamp(0rem,-2vw,-2rem)", background:"#0e0e0e", border:"1px solid #222", padding:"1.5rem 2rem" }}>
            <p style={{ fontFamily:C, fontSize:"2.5rem", color:"#d4b96a", lineHeight:1 }}>{list.length}</p>
            <p style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.2em", color:"#a39c8f", textTransform:"uppercase", marginTop:"0.25rem" }}>Fragrances exclusives</p>
          </div>
        </div>
      </section>

      <section style={{ padding:"0 clamp(1.25rem,4vw,2.5rem) clamp(4rem,9vw,8rem)" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:"4rem", flexWrap:"wrap", gap:"1rem" }}>
            <div>
              <p style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.4em", textTransform:"uppercase", color:"#b8973e", marginBottom:"1rem" }}>Sélection du moment</p>
              <h2 style={{ fontFamily:C, fontSize:"clamp(2rem,4vw,3rem)", fontWeight:300 }}>Parfums d&apos;Exception</h2>
            </div>
            <Link href="/collection" style={{ fontFamily:F, fontSize:"0.68rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#b8973e", textDecoration:"none" }}>Voir tout →</Link>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,270px),1fr))", gap:"1.5rem" }}>
            {list.map((p) => (
              <div key={p.id} className="card">
                <Link href={"/product/"+p.id} style={{ textDecoration:"none", display:"block" }}>
                  <div className="card-img" style={{ paddingBottom:"125%", position:"relative" }}>
                    <img src={p.image_url} alt={p.name} style={{ position:"absolute", inset:0, height:"100%" }} />
                    <div className="card-img-overlay" />
                    <div style={{ position:"absolute", top:"1.25rem", left:"1.25rem", background:"rgba(8,8,8,0.5)", backdropFilter:"blur(8px)", border:"1px solid rgba(184,151,62,0.25)", padding:"0.25rem 0.75rem" }}>
                      <span style={{ fontFamily:F, color:"#b8973e", fontSize:"0.68rem", letterSpacing:"0.2em", textTransform:"uppercase" }}>{p.category}</span>
                    </div>
                    {p.stock <= 5 && p.stock > 0 && (
                      <div style={{ position:"absolute", top:"1.25rem", right:"1.25rem", background:"rgba(120,40,40,0.7)", backdropFilter:"blur(8px)", padding:"0.25rem 0.75rem" }}>
                        <span style={{ fontFamily:F, color:"#ffcccc", fontSize:"0.68rem" }}>Stock limité</span>
                      </div>
                    )}
                  </div>
                </Link>
                <div style={{ padding:"1.5rem" }}>
                  <Link href={"/product/"+p.id} style={{ textDecoration:"none" }}>
                    <h3 style={{ fontFamily:C, fontSize:"1.5rem", fontWeight:400, color:"#f5f0e8", marginBottom:"0.4rem" }}>{p.name}</h3>
                  </Link>
                  <p style={{ fontFamily:F, color:"#a39c8f", fontSize:"0.7rem", letterSpacing:"0.1em", marginBottom:"1rem" }}>{p.volume_ml}ml · Eau de Parfum</p>
                  <div className="divider-subtle" style={{ marginBottom:"1rem" }} />
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <span style={{ fontFamily:C, fontSize:"1.5rem", color:"#d4b96a" }}>{(p.price/100).toLocaleString("fr-DZ")} <span style={{ fontSize:"0.85rem", color:"#a39c8f" }}>DA</span></span>
                    <button onClick={() => addItem(p)} className="btn-primary" style={{ padding:"0.65rem 1.2rem", fontSize:"0.68rem" }}><span>Ajouter</span></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background:"#0a0a0a", borderTop:"1px solid #1a1a1a", borderBottom:"1px solid #1a1a1a", padding:"5rem 2.5rem" }}>
        <div style={{ maxWidth:"1200px", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:"3rem" }}>
          {[
            {i:"◈", t:"Livraison Nationale", d:"Partout en Algérie, emballage sécurisé et discret"},
            {i:"◇", t:"Paiement à la Livraison", d:"Réglez en espèces à la réception de votre colis"},
            {i:"◉", t:"Qualité Certifiée", d:"Fragrances 100% authentiques et originales"},
            {i:"◈", t:"Coffret Luxe", d:"Emballage premium, idéal pour offrir"},
          ].map((v,idx) => (
            <div key={idx} style={{ textAlign:"center", padding:"1rem" }}>
              <p style={{ fontFamily:C, fontSize:"1.75rem", color:"#b8973e", marginBottom:"1.25rem" }}>{v.i}</p>
              <h3 style={{ fontFamily:C, fontSize:"1.15rem", color:"#f5f0e8", marginBottom:"0.75rem" }}>{v.t}</h3>
              <p style={{ fontFamily:F, color:"#a39c8f", fontSize:"0.75rem", lineHeight:1.8, fontWeight:300 }}>{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ position:"relative", padding:"10rem 2.5rem", textAlign:"center", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"url(/parfums/accueil.jpg) center/cover", opacity:0.22 }} />
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at center, rgba(184,151,62,0.06) 0%, transparent 70%)" }} />
        <div style={{ position:"relative", zIndex:10, maxWidth:"600px", margin:"0 auto" }}>
          <p style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.5em", textTransform:"uppercase", color:"#b8973e", marginBottom:"1.5rem" }}>Collection Exclusive</p>
          <h2 style={{ fontFamily:C, fontSize:"clamp(2.5rem,5vw,4.5rem)", fontWeight:300, lineHeight:1.1, marginBottom:"1.5rem" }}>
            Votre Signature<br/>Olfactive Vous Attend
          </h2>
          <div className="divider-or" style={{ maxWidth:"120px", margin:"0 auto 2.5rem" }} />
          <Link href="/collection" className="btn-primary"><span>Explorer la Collection</span></Link>
        </div>
      </section>
    </div>
  )
}
