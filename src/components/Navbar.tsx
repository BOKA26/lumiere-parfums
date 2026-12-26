"use client"
import Link from "next/link"
import { useState } from "react"
import { useCart } from "@/store/cart"
import { ShoppingBag, Menu, X } from "lucide-react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const itemCount = useCart(s => s.itemCount())
  const F = "var(--font-montserrat)"
  const C = "var(--font-cormorant)"

  return (
    <>
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, height:"72px", background:"rgba(8,8,8,0.88)", backdropFilter:"blur(24px)", borderBottom:"1px solid rgba(255,255,255,0.04)", display:"flex", alignItems:"center", padding:"0 clamp(1.25rem,4vw,2.5rem)", justifyContent:"space-between" }}>
        <Link href="/" style={{ fontFamily:C, fontSize:"1.4rem", color:"#d4b96a", letterSpacing:"0.45em", textDecoration:"none", fontWeight:400 }}>LUMIÈRE</Link>
        <div style={{ display:"flex", gap:"3rem", alignItems:"center" }} className="hide-mobile">
          {[["/" ,"Accueil"],["/collection","Collection"],["/cart","Panier"]].map(([href,label]) => (
            <Link key={label} href={href} style={{ fontFamily:F, fontSize:"0.68rem", fontWeight:500, letterSpacing:"0.25em", textTransform:"uppercase", color:"rgba(245,240,232,0.65)", textDecoration:"none" }}>{label}</Link>
          ))}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:"2rem" }}>
          <Link href="/cart" style={{ position:"relative", color:"rgba(245,240,232,0.75)", display:"flex" }} aria-label="Panier">
            <ShoppingBag size={19} strokeWidth={1.5} />
            {itemCount > 0 && <span style={{ position:"absolute", top:"-6px", right:"-6px", background:"#b8973e", color:"#080808", borderRadius:"50%", width:"16px", height:"16px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.68rem", fontWeight:700, fontFamily:F }}>{itemCount}</span>}
          </Link>
          <button aria-label={open?"Fermer le menu":"Ouvrir le menu"} onClick={() => setOpen(!open)} style={{ background:"none", border:"none", color:"rgba(245,240,232,0.75)", cursor:"pointer", display:"none", alignItems:"center" }} className="show-mobile">
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>
      {open && (
        <div style={{ position:"fixed", inset:0, zIndex:99, background:"#080808", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"2.5rem" }}>
          <p style={{ fontFamily:C, fontSize:"1.5rem", color:"#d4b96a", letterSpacing:"0.45em", marginBottom:"2rem" }}>LUMIÈRE</p>
          {[["/" ,"Accueil"],["/collection","Collection"],["/cart","Panier"]].map(([href,label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} style={{ fontFamily:C, fontSize:"2.5rem", fontWeight:300, color:"rgba(245,240,232,0.85)", textDecoration:"none" }}>{label}</Link>
          ))}
        </div>
      )}
    </>
  )
}
