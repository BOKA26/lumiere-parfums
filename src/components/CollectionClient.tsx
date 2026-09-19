"use client"
import { useState } from "react"
import Link from "next/link"
import { Product } from "@/types"
import { useCart } from "@/store/cart"

const IMGS = [
  "https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=90",
  "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=90",
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=90",
  "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=90",
  "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=800&q=90",
  "https://images.unsplash.com/photo-1566977776052-6e61e35bf9be?w=800&q=90",
]

const DEMO: Product[] = [
  {id:"1",name:"Nuit Dorée",description:"",price:8900,image_url:IMGS[0],category:"Oriental",stock:15,notes_top:"",notes_heart:"",notes_base:"",volume_ml:100,created_at:""},
  {id:"2",name:"Lumière de Soie",description:"",price:7500,image_url:IMGS[1],category:"Floral",stock:22,notes_top:"",notes_heart:"",notes_base:"",volume_ml:75,created_at:""},
  {id:"3",name:"Forêt Secrète",description:"",price:9500,image_url:IMGS[2],category:"Boisé",stock:8,notes_top:"",notes_heart:"",notes_base:"",volume_ml:100,created_at:""},
  {id:"4",name:"Désert d'Or",description:"",price:11200,image_url:IMGS[3],category:"Oriental",stock:5,notes_top:"",notes_heart:"",notes_base:"",volume_ml:50,created_at:""},
  {id:"5",name:"Aurore Marine",description:"",price:6800,image_url:IMGS[4],category:"Aquatique",stock:18,notes_top:"",notes_heart:"",notes_base:"",volume_ml:75,created_at:""},
  {id:"6",name:"Velours Noir",description:"",price:13500,image_url:IMGS[5],category:"Chypré",stock:3,notes_top:"",notes_heart:"",notes_base:"",volume_ml:100,created_at:""},
]

const CATS = ["Tous","Oriental","Floral","Boisé","Aquatique","Chypré"]

export default function CollectionClient({ products }: { products: Product[] }) {
  const list = products.length > 0 ? products : DEMO
  const [cat, setCat] = useState("Tous")
  const [sort, setSort] = useState("default")
  const { addItem } = useCart()
  const F = "var(--font-montserrat)"
  const C = "var(--font-cormorant)"

  let filtered = cat === "Tous" ? list : list.filter(p => p.category === cat)
  if (sort === "asc") filtered = [...filtered].sort((a,b) => a.price - b.price)
  if (sort === "desc") filtered = [...filtered].sort((a,b) => b.price - a.price)

  return (
    <div style={{ paddingTop:"72px", minHeight:"100vh" }}>
      <div style={{ position:"relative", padding:"6rem 2.5rem 4rem", textAlign:"center", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"url(https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1600&q=70) center/cover", filter:"brightness(0.08)" }} />
        <div style={{ position:"relative", zIndex:10 }}>
          <p style={{ fontFamily:F, fontSize:"0.6rem", letterSpacing:"0.5em", textTransform:"uppercase", color:"#b8973e", marginBottom:"1.25rem" }}>Lumière Parfums</p>
          <h1 style={{ fontFamily:C, fontSize:"clamp(2.5rem,5vw,4.5rem)", fontWeight:300, marginBottom:"1rem" }}>Notre Collection</h1>
          <div className="divider-or" style={{ maxWidth:"100px", margin:"1.5rem auto" }} />
          <p style={{ fontFamily:F, color:"#555", fontSize:"0.75rem", letterSpacing:"0.1em" }}>{filtered.length} fragrance{filtered.length > 1 ? "s" : ""} disponibles</p>
        </div>
      </div>

      <div style={{ maxWidth:"1200px", margin:"0 auto", padding:"2rem 2.5rem 6rem" }}>
        <div style={{ display:"flex", gap:"1rem", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", marginBottom:"3rem" }}>
          <div style={{ display:"flex", gap:"0.5rem", flexWrap:"wrap" }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)} style={{ padding:"0.5rem 1.5rem", fontFamily:F, fontSize:"0.62rem", letterSpacing:"0.2em", textTransform:"uppercase", cursor:"pointer", transition:"all 0.25s", background:cat===c?"#b8973e":"transparent", color:cat===c?"#080808":"#666", border:`1px solid ${cat===c?"#b8973e":"#2a2a2a"}` }}>{c}</button>
            ))}
          </div>
          <select onChange={e => setSort(e.target.value)} style={{ width:"auto", padding:"0.5rem 1rem", fontFamily:F, fontSize:"0.7rem", background:"#111", border:"1px solid #2a2a2a", color:"#888", outline:"none" }}>
            <option value="default">Par défaut</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:"1.5rem" }}>
          {filtered.map(p => (
            <div key={p.id} className="card">
              <Link href={"/product/"+p.id} style={{ textDecoration:"none", display:"block" }}>
                <div className="card-img" style={{ paddingBottom:"120%", position:"relative" }}>
                  <img src={p.image_url || IMGS[0]} alt={p.name} style={{ position:"absolute", inset:0, height:"100%" }} />
                  <div className="card-img-overlay" />
                  <div style={{ position:"absolute", top:"1rem", left:"1rem", background:"rgba(8,8,8,0.5)", backdropFilter:"blur(8px)", border:"1px solid rgba(184,151,62,0.25)", padding:"0.2rem 0.7rem" }}>
                    <span style={{ fontFamily:F, color:"#b8973e", fontSize:"0.55rem", letterSpacing:"0.2em", textTransform:"uppercase" }}>{p.category}</span>
                  </div>
                  {p.stock === 0 && (
                    <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.65)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <span style={{ fontFamily:F, color:"#fff", fontSize:"0.7rem", letterSpacing:"0.3em" }}>ÉPUISÉ</span>
                    </div>
                  )}
                </div>
              </Link>
              <div style={{ padding:"1.25rem" }}>
                <Link href={"/product/"+p.id} style={{ textDecoration:"none" }}>
                  <h3 style={{ fontFamily:C, fontSize:"1.4rem", fontWeight:400, color:"#f5f0e8", marginBottom:"0.3rem" }}>{p.name}</h3>
                </Link>
                <p style={{ fontFamily:F, color:"#444", fontSize:"0.68rem", letterSpacing:"0.1em", marginBottom:"1rem" }}>{p.volume_ml}ml · Eau de Parfum</p>
                <div className="divider-subtle" style={{ marginBottom:"1rem" }} />
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <span style={{ fontFamily:C, fontSize:"1.4rem", color:"#d4b96a" }}>{(p.price/100).toLocaleString("fr-DZ")} <span style={{ fontSize:"0.8rem", color:"#444" }}>DA</span></span>
                  <button onClick={() => addItem(p)} disabled={p.stock===0} className="btn-primary" style={{ padding:"0.55rem 1.1rem", fontSize:"0.58rem", opacity:p.stock===0?0.35:1 }}><span>{p.stock===0?"Épuisé":"Ajouter"}</span></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
