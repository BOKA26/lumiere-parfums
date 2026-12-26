"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"
import { Package, ShoppingBag, TrendingUp, LogOut, Plus, Edit, Trash2, Eye } from "lucide-react"

const TABS = ["Commandes","Produits","Stocks"]

const S_LABELS: Record<string,string> = {pending:"En attente",shipped:"Expédiée",delivered:"Livrée",cancelled:"Annulée"}
const S_COLORS: Record<string,string> = {pending:"#b8973e",shipped:"#4a9eff",delivered:"#5a9a6a",cancelled:"#e74c3c"}
const P_LABELS: Record<string,string> = {pending:"En attente",paid:"Payé à la livraison"}

export default function AdminDashboard({ user }: { user: any }) {
  const [tab, setTab] = useState("Commandes")
  const [orders, setOrders] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [message, setMessage] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [editP, setEditP] = useState<any>(null)
  const [form, setForm] = useState({name:"",description:"",price:"",stock:"",category:"Oriental",volume_ml:"100",image_url:"",notes_top:"",notes_heart:"",notes_base:""})
  const router = useRouter()
  const F = "var(--font-montserrat)"
  const C = "var(--font-cormorant)"

  const appel = async (method:string, body?:object) => {
    const { data } = await supabase.auth.getSession()
    return fetch("/api/orders",{method,headers:{"Content-Type":"application/json",Authorization:`Bearer ${data.session?.access_token||""}`},body:body?JSON.stringify(body):undefined})
  }

  useEffect(() => {
    appel("GET").then(async r=>{if(r.ok)setOrders(await r.json());else setMessage("Commandes illisibles : reconnectez-vous.")}).catch(()=>setMessage("Connexion impossible."))
    supabase.from("products").select("*").then(({data})=>{if(data?.length)setProducts(data)})
  },[])

  const logout = async () => { await supabase.auth.signOut(); router.push("/admin") }

  const modifier = async (id:string,champs:object) => {
    const avant = orders
    setOrders(orders.map(o=>o.id===id?{...o,...champs}:o)); setMessage("")
    const r = await appel("PATCH",{id,...champs}).catch(()=>null)
    if(!r?.ok){setOrders(avant);setMessage("Modification non enregistrée, réessayez.")}
  }
  const updStatus = (id:string,status:string) => modifier(id,{status})
  const updPay = (id:string,payment_status:string) => modifier(id,{payment_status})

  const saveP = async () => {
    const p = {...form,price:Math.round(Number(form.price)*100),stock:parseInt(form.stock),volume_ml:parseInt(form.volume_ml)}
    if(!p.name.trim()||!(p.price>0)||!(p.stock>=0)||!(p.volume_ml>0)){setMessage("Nom, prix, stock et volume sont obligatoires.");return}
    const { data, error } = editP
      ? await supabase.from("products").update(p).eq("id",editP.id).select().single()
      : await supabase.from("products").insert([p]).select().single()
    if(error||!data){setMessage("Produit non enregistré : "+(error?.message||"réessayez."));return}
    setProducts(editP?products.map(pr=>pr.id===editP.id?data:pr):[data,...products])
    setMessage("");setShowForm(false);setEditP(null)
    setForm({name:"",description:"",price:"",stock:"",category:"Oriental",volume_ml:"100",image_url:"",notes_top:"",notes_heart:"",notes_base:""})
  }

  const delP = async (id:string) => {
    if(!confirm("Supprimer ce produit ?"))return
    const { error } = await supabase.from("products").delete().eq("id",id)
    if(error){setMessage("Suppression impossible : "+error.message);return}
    setProducts(products.filter(p=>p.id!==id))
  }

  const startEdit = (p:any) => {
    setEditP(p);setForm({name:p.name,description:p.description||"",price:String(p.price/100),stock:String(p.stock),category:p.category,volume_ml:String(p.volume_ml),image_url:p.image_url||"",notes_top:p.notes_top||"",notes_heart:p.notes_heart||"",notes_base:p.notes_base||""})
    setShowForm(true)
  }

  const totalRev = orders.filter(o=>o.payment_status==="paid").reduce((s,o)=>s+o.total,0)
  const pending = orders.filter(o=>o.status==="pending").length

  const inp = (label:string,key:string,type="text",ph="") => (
    <div style={{marginBottom:"1rem"}}>
      <label style={{display:"block",fontFamily:F,fontSize:"0.68rem",letterSpacing:"0.25em",textTransform:"uppercase",color:"#a39c8f",marginBottom:"0.4rem"}}>{label}</label>
      {key==="category"?(
        <select value={(form as any)[key]} onChange={e=>setForm({...form,[key]:e.target.value})} style={{background:"#0d0d0d",border:"none",borderBottom:"1px solid #2a2a2a",color:"#f5f0e8",padding:"0.75rem 0",fontFamily:F,fontSize:"0.8rem",width:"100%",outline:"none"}}>
          {["Oriental","Floral","Boisé","Aquatique","Chypré","Fruité"].map(c=><option key={c}>{c}</option>)}
        </select>
      ):key==="description"?(
        <textarea value={(form as any)[key]} onChange={e=>setForm({...form,[key]:e.target.value})} rows={2} placeholder={ph} style={{background:"transparent",border:"none",borderBottom:"1px solid #2a2a2a",color:"#f5f0e8",padding:"0.75rem 0",fontFamily:F,fontSize:"0.8rem",width:"100%",outline:"none",resize:"none"}} />
      ):(
        <input type={type} value={(form as any)[key]} onChange={e=>setForm({...form,[key]:e.target.value})} placeholder={ph} style={{background:"transparent",border:"none",borderBottom:"1px solid #2a2a2a",color:"#f5f0e8",padding:"0.75rem 0",fontFamily:F,fontSize:"0.8rem",width:"100%",outline:"none"}} />
      )}
    </div>
  )

  return (
    <div style={{minHeight:"100vh",background:"#080808"}}>
      <div style={{background:"#0d0d0d",borderBottom:"1px solid #1a1a1a",padding:"0 2rem",display:"flex",alignItems:"center",justifyContent:"space-between",height:"60px"}}>
        <p style={{fontFamily:C,color:"#d4b96a",fontSize:"1.25rem",letterSpacing:"0.3em"}}>LUMIÈRE · Admin</p>
        <div style={{display:"flex",alignItems:"center",gap:"1.5rem"}}>
          <span style={{fontFamily:F,fontSize:"0.68rem",color:"#a39c8f",letterSpacing:"0.05em"}}>{user?.email}</span>
          <button onClick={logout} style={{background:"none",border:"1px solid #222",color:"#a39c8f",padding:"0.4rem 0.9rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"0.4rem",fontFamily:F,fontSize:"0.68rem",letterSpacing:"0.15em",textTransform:"uppercase"}}>
            <LogOut size={12}/> Déconnexion
          </button>
        </div>
      </div>

      <div style={{maxWidth:"1400px",margin:"0 auto",padding:"2.5rem 2rem"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1rem",marginBottom:"3rem"}}>
          {[
            {label:"Total Commandes",value:orders.length,color:"#b8973e"},
            {label:"En attente",value:pending,color:"#4a9eff"},
            {label:"Produits actifs",value:products.length,color:"#5a9a6a"},
            {label:"Chiffre d'affaires",value:`${(totalRev/100).toLocaleString("fr-DZ")} DA`,color:"#d4b96a"},
          ].map((s,i)=>(
            <div key={i} style={{background:"#0d0d0d",border:"1px solid #1a1a1a",padding:"1.5rem"}}>
              <p style={{fontFamily:F,fontSize:"0.68rem",color:"#a39c8f",letterSpacing:"0.2em",textTransform:"uppercase",marginBottom:"0.75rem"}}>{s.label}</p>
              <p style={{fontFamily:C,fontSize:"2rem",color:s.color}}>{s.value}</p>
            </div>
          ))}
        </div>

        <div style={{display:"flex",borderBottom:"1px solid #1a1a1a",marginBottom:"2.5rem"}}>
          {TABS.map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{background:"none",border:"none",color:tab===t?"#b8973e":"#444",padding:"0.75rem 1.5rem",cursor:"pointer",fontFamily:F,fontSize:"0.65rem",letterSpacing:"0.2em",textTransform:"uppercase",borderBottom:tab===t?"1px solid #b8973e":"1px solid transparent",transition:"all 0.2s"}}>
              {t}
            </button>
          ))}
        </div>

        {message && <p role="alert" style={{fontFamily:F,color:"#ff8a7a",fontSize:"0.85rem",marginBottom:"1.5rem"}}>{message}</p>}

        {tab==="Commandes" && orders.length===0 && <p style={{fontFamily:F,color:"#a39c8f",fontSize:"0.85rem"}}>Aucune commande pour le moment.</p>}
        {tab==="Commandes" && orders.length>0 && (
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:"0.78rem"}}>
              <thead>
                <tr style={{borderBottom:"1px solid #1a1a1a"}}>
                  {["ID","Client","Téléphone","Ville","Articles","Total","Statut","Paiement","Date"].map(h=>(
                    <th key={h} style={{padding:"0.75rem 1rem",textAlign:"left",fontFamily:F,color:"#a39c8f",fontSize:"0.68rem",letterSpacing:"0.2em",textTransform:"uppercase",whiteSpace:"nowrap"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map(o=>(
                  <tr key={o.id} style={{borderBottom:"1px solid #111"}}>
                    <td style={{padding:"1rem",fontFamily:F,color:"#a39c8f",fontSize:"0.65rem"}}>#{String(o.id).slice(-6)}</td>
                    <td style={{padding:"1rem",fontFamily:C,fontSize:"1.05rem"}}>{o.customer_name}</td>
                    <td style={{padding:"1rem",fontFamily:F,color:"#b8973e",fontSize:"0.78rem"}}>{o.customer_phone}</td>
                    <td style={{padding:"1rem",fontFamily:F,color:"#888",fontSize:"0.78rem"}}>{o.customer_city}</td>
                    <td style={{padding:"1rem",fontFamily:F,color:"#a39c8f",fontSize:"0.72rem"}}>{o.items?.map((i:any)=>`${i.product_name} ×${i.quantity}`).join(", ")}</td>
                    <td style={{padding:"1rem",fontFamily:C,color:"#d4b96a",fontSize:"1rem"}}>{(o.total/100).toLocaleString("fr-DZ")} DA</td>
                    <td style={{padding:"1rem"}}>
                      <select value={o.status} onChange={e=>updStatus(o.id,e.target.value)} style={{background:"#0d0d0d",border:`1px solid ${S_COLORS[o.status]||"#2a2a2a"}`,color:S_COLORS[o.status]||"#888",padding:"0.3rem 0.5rem",fontFamily:F,fontSize:"0.65rem",outline:"none",cursor:"pointer"}}>
                        {Object.entries(S_LABELS).map(([v,l])=><option key={v} value={v}>{l}</option>)}
                      </select>
                    </td>
                    <td style={{padding:"1rem"}}>
                      <select value={o.payment_status} onChange={e=>updPay(o.id,e.target.value)} style={{background:"#0d0d0d",border:"1px solid #2a2a2a",color:o.payment_status==="paid"?"#5a9a6a":"#b8973e",padding:"0.3rem 0.5rem",fontFamily:F,fontSize:"0.65rem",outline:"none",cursor:"pointer"}}>
                        {Object.entries(P_LABELS).map(([v,l])=><option key={v} value={v}>{l}</option>)}
                      </select>
                    </td>
                    <td style={{padding:"1rem",fontFamily:F,color:"#a39c8f",fontSize:"0.65rem",whiteSpace:"nowrap"}}>{new Date(o.created_at).toLocaleDateString("fr-FR")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==="Produits" && (
          <div>
            <div style={{display:"flex",justifyContent:"flex-end",marginBottom:"1.5rem"}}>
              <button onClick={()=>{setShowForm(!showForm);setEditP(null)}} className="btn-primary" style={{padding:"0.75rem 1.5rem",fontSize:"0.68rem",display:"flex",alignItems:"center",gap:"0.5rem"}}>
                <Plus size={13}/><span>Nouveau Produit</span>
              </button>
            </div>
            {showForm && (
              <div style={{background:"#0d0d0d",border:"1px solid #1a1a1a",padding:"2rem",marginBottom:"2rem"}}>
                <h3 style={{fontFamily:C,fontSize:"1.5rem",marginBottom:"1.5rem",color:"#f5f0e8"}}>{editP?"Modifier":"Nouveau Produit"}</h3>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
                  {inp("Nom","name","text","Nom du parfum")}
                  {inp("Catégorie","category")}
                  {inp("Prix (DA)","price","number","8900")}
                  {inp("Stock","stock","number","15")}
                  {inp("Volume ml","volume_ml","number","100")}
                  {inp("Image URL","image_url","url","https://...")}
                  {inp("Notes tête","notes_top","text","Bergamote, Rose")}
                  {inp("Notes cœur","notes_heart","text","Oud, Ambre")}
                  {inp("Notes fond","notes_base","text","Musc, Vanille")}
                </div>
                {inp("Description","description","text","Description du parfum...")}
                <div style={{display:"flex",gap:"1rem",marginTop:"1.5rem"}}>
                  <button onClick={saveP} className="btn-primary" style={{padding:"0.75rem 2rem",fontSize:"0.68rem"}}><span>{editP?"Mettre à jour":"Créer"}</span></button>
                  <button onClick={()=>{setShowForm(false);setEditP(null)}} className="btn-ghost" style={{padding:"0.75rem 1.5rem",fontSize:"0.68rem"}}>Annuler</button>
                </div>
              </div>
            )}
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead>
                <tr style={{borderBottom:"1px solid #1a1a1a"}}>
                  {["Nom","Catégorie","Prix","Volume","Stock","Actions"].map(h=>(
                    <th key={h} style={{padding:"0.75rem 1rem",textAlign:"left",fontFamily:F,color:"#a39c8f",fontSize:"0.68rem",letterSpacing:"0.2em",textTransform:"uppercase"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(p=>(
                  <tr key={p.id} style={{borderBottom:"1px solid #111"}}>
                    <td style={{padding:"1rem",fontFamily:C,fontSize:"1.1rem"}}>{p.name}</td>
                    <td style={{padding:"1rem"}}><span style={{background:"rgba(184,151,62,0.08)",border:"1px solid rgba(184,151,62,0.2)",color:"#b8973e",padding:"0.2rem 0.6rem",fontFamily:F,fontSize:"0.68rem",letterSpacing:"0.1em"}}>{p.category}</span></td>
                    <td style={{padding:"1rem",fontFamily:C,color:"#d4b96a",fontSize:"1rem"}}>{(p.price/100).toLocaleString("fr-DZ")} DA</td>
                    <td style={{padding:"1rem",fontFamily:F,color:"#a39c8f",fontSize:"0.75rem"}}>{p.volume_ml}ml</td>
                    <td style={{padding:"1rem",fontFamily:F,fontWeight:600,color:p.stock>10?"#5a9a6a":p.stock>0?"#b8973e":"#e74c3c"}}>{p.stock}</td>
                    <td style={{padding:"1rem",display:"flex",gap:"0.5rem"}}>
                      <button onClick={()=>startEdit(p)} style={{background:"none",border:"1px solid #2a2a2a",color:"#a39c8f",padding:"0.35rem 0.6rem",cursor:"pointer"}}><Edit size={12}/></button>
                      <button onClick={()=>delP(p.id)} style={{background:"none",border:"1px solid #2a1a1a",color:"#8a4a4a",padding:"0.35rem 0.6rem",cursor:"pointer"}}><Trash2 size={12}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab==="Stocks" && (
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"1.5rem"}}>
            {products.map(p=>(
              <div key={p.id} style={{background:"#0d0d0d",border:`1px solid ${p.stock<=3?"#2a1a1a":p.stock<=10?"#2a2a1a":"#1a1a1a"}`,padding:"1.5rem"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1rem"}}>
                  <div>
                    <h3 style={{fontFamily:C,fontSize:"1.2rem",marginBottom:"0.25rem"}}>{p.name}</h3>
                    <p style={{fontFamily:F,color:"#a39c8f",fontSize:"0.65rem",letterSpacing:"0.1em"}}>{p.category} · {p.volume_ml}ml</p>
                  </div>
                  <span style={{fontFamily:C,fontSize:"2rem",color:p.stock<=3?"#e74c3c":p.stock<=10?"#b8973e":"#5a9a6a"}}>{p.stock}</span>
                </div>
                <div style={{background:"#080808",height:"3px",borderRadius:"2px",overflow:"hidden",marginBottom:"0.75rem"}}>
                  <div style={{height:"100%",width:`${Math.min(100,(p.stock/30)*100)}%`,background:p.stock<=3?"#e74c3c":p.stock<=10?"#b8973e":"#5a9a6a",transition:"width 0.5s ease"}} />
                </div>
                <p style={{fontFamily:F,fontSize:"0.68rem",color:p.stock<=3?"#8a4a4a":p.stock<=10?"#b8973e":"#5a9a6a",letterSpacing:"0.1em"}}>
                  {p.stock===0?"⚠ Rupture de stock":p.stock<=3?"⚠ Stock critique":p.stock<=10?"⚡ Stock faible":"✓ Stock normal"}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
