"use client"
import { useState } from "react"
import Link from "next/link"
import { Product } from "@/types"
import { useCart } from "@/store/cart"
import { ArrowLeft, Minus, Plus, ShoppingBag } from "lucide-react"

export default function ProductClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  const F = "var(--font-montserrat)"
  const C = "var(--font-cormorant)"

  const handle = () => { addItem(product, qty); setAdded(true); setTimeout(() => setAdded(false), 2000) }

  return (
    <div style={{ paddingTop:"72px", minHeight:"100vh" }}>
      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"4rem 2.5rem" }}>
        <Link href="/collection" style={{ display:"inline-flex", alignItems:"center", gap:"0.5rem", fontFamily:F, fontSize:"0.68rem", letterSpacing:"0.2em", textTransform:"uppercase", color:"#a39c8f", textDecoration:"none", marginBottom:"3rem" }}>
          <ArrowLeft size={13} strokeWidth={1.5} /> Retour à la collection
        </Link>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"6rem", alignItems:"start" }} className="grid-2">
          <div style={{ position:"sticky", top:"92px" }}>
            <div style={{ position:"relative", overflow:"hidden", background:"#111" }}>
              <img src={product.image_url} alt={product.name} style={{ width:"100%", aspectRatio:"3/4", objectFit:"cover", display:"block" }} />
              <div style={{ position:"absolute", top:"1.25rem", left:"1.25rem", background:"rgba(8,8,8,0.55)", backdropFilter:"blur(8px)", border:"1px solid rgba(184,151,62,0.3)", padding:"0.3rem 0.9rem" }}>
                <span style={{ fontFamily:F, color:"#b8973e", fontSize:"0.68rem", letterSpacing:"0.2em", textTransform:"uppercase" }}>{product.category}</span>
              </div>
            </div>
          </div>

          <div>
            <p style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.4em", textTransform:"uppercase", color:"#b8973e", marginBottom:"1.25rem" }}>Lumière Parfums</p>
            <h1 style={{ fontFamily:C, fontSize:"clamp(2.5rem,4vw,3.75rem)", fontWeight:300, lineHeight:1.05, marginBottom:"0.75rem" }}>{product.name}</h1>
            <p style={{ fontFamily:F, color:"#a39c8f", fontSize:"0.72rem", letterSpacing:"0.15em", marginBottom:"2rem" }}>{product.volume_ml}ml · Eau de Parfum</p>
            <div className="divider-or" style={{ maxWidth:"80px", marginBottom:"2rem" }} />
            <p style={{ fontFamily:F, color:"#a39c8f", fontSize:"0.88rem", lineHeight:2, marginBottom:"2.5rem", fontWeight:300 }}>{product.description}</p>

            <div style={{ background:"#0d0d0d", border:"1px solid #1a1a1a", padding:"1.75rem", marginBottom:"2.5rem" }}>
              <p style={{ fontFamily:F, fontSize:"0.68rem", letterSpacing:"0.3em", textTransform:"uppercase", color:"#a39c8f", marginBottom:"1.25rem" }}>Pyramide Olfactive</p>
              {[
                {label:"Tête", value:product.notes_top, dot:"○"},
                {label:"Cœur", value:product.notes_heart, dot:"●"},
                {label:"Fond", value:product.notes_base, dot:"◉"},
              ].map(n => (
                <div key={n.label} style={{ display:"flex", gap:"1.5rem", marginBottom:"0.85rem", alignItems:"baseline" }}>
                  <span style={{ fontFamily:F, color:"#b8973e", fontSize:"0.65rem", letterSpacing:"0.1em", minWidth:"90px" }}>{n.dot} Notes de {n.label}</span>
                  <span style={{ fontFamily:C, color:"#aaa", fontSize:"1rem", letterSpacing:"0.05em" }}>{n.value}</span>
                </div>
              ))}
            </div>

            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"2rem" }}>
              <span style={{ fontFamily:C, fontSize:"2.25rem", color:"#d4b96a" }}>{(product.price/100).toLocaleString("fr-DZ")} <span style={{ fontSize:"1rem", color:"#a39c8f" }}>DA</span></span>
              <span style={{ fontFamily:F, fontSize:"0.68rem", letterSpacing:"0.1em", color:product.stock>5?"#5a8a6a":product.stock>0?"#b8973e":"#8a4a4a" }}>
                {product.stock>5?"✓ En stock":product.stock>0?`⚠ ${product.stock} restants`:"✗ Épuisé"}
              </span>
            </div>

            <div style={{ display:"flex", gap:"1rem", alignItems:"center", marginBottom:"1.5rem" }}>
              <div style={{ display:"flex", alignItems:"center", border:"1px solid #2a2a2a" }}>
                <button onClick={() => setQty(Math.max(1,qty-1))} style={{ background:"none", border:"none", color:"#f5f0e8", padding:"0.85rem 1rem", cursor:"pointer" }}><Minus size={13} strokeWidth={1.5} /></button>
                <span style={{ padding:"0 1.25rem", fontFamily:F, fontSize:"0.85rem", minWidth:"50px", textAlign:"center" }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock,qty+1))} style={{ background:"none", border:"none", color:"#f5f0e8", padding:"0.85rem 1rem", cursor:"pointer" }}><Plus size={13} strokeWidth={1.5} /></button>
              </div>
              <button onClick={handle} disabled={product.stock===0} className="btn-primary" style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:"0.5rem" }}>
                <ShoppingBag size={15} strokeWidth={1.5} />
                <span>{added?"Ajouté ✓":"Ajouter au Panier"}</span>
              </button>
            </div>

            <Link href="/cart" className="btn-ghost" style={{ width:"100%", display:"block", textAlign:"center" }}>Commander Maintenant →</Link>

            <div style={{ marginTop:"2rem", padding:"1.25rem", background:"rgba(184,151,62,0.04)", border:"1px solid rgba(184,151,62,0.1)", fontFamily:F, fontSize:"0.7rem", color:"#a39c8f", lineHeight:2, letterSpacing:"0.05em" }}>
              💰 Paiement à la livraison · 🚚 Livraison partout en Algérie · 📦 Emballage luxe
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
