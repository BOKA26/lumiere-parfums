import type { Metadata } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';

const cormorant = Cormorant_Garamond({ variable: '--font-cormorant', subsets: ['latin'], weight: ['300','400','500','600','700'] });
const montserrat = Montserrat({ variable: '--font-montserrat', subsets: ['latin'], weight: ['300','400','500','600'] });

export const metadata: Metadata = {
  title: 'LUMIÈRE | Maison de Parfums',
  description: "Parfums d’exception, livrés partout en Algérie et payés à la livraison. Découvrez la collection Lumière.",
  keywords: "parfums luxe, fragrances haut de gamme, parfumerie, Algérie",
  openGraph: { title: 'LUMIÈRE | Maison de Parfums', description: 'Parfums d’exception, livrés partout en Algérie et payés à la livraison.', type: 'website', locale: 'fr_FR' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='fr'>
      <body className={`${cormorant.variable} ${montserrat.variable}`}>
        <Navbar />
        <main>{children}</main>
        <footer style={{ background:'#080808', borderTop:'1px solid #1a1a1a', padding:'4rem 0 2rem' }}>
          <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'0 2rem' }}>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:'3rem', marginBottom:'3rem' }}>
              <div>
                <p style={{ fontFamily:'var(--font-cormorant)', fontSize:'1.75rem', color:'#d4b96a', letterSpacing:'0.4em', marginBottom:'1rem' }}>LUMIÈRE</p>
                <p style={{ fontFamily:'var(--font-montserrat)', fontSize:'0.7rem', color:'#a39c8f', lineHeight:1.8, fontWeight:300 }}>Maison de parfums fondée sur l'art olfactif et l'excellence artisanale.</p>
              </div>
              <div>
                <p style={{ fontFamily:'var(--font-montserrat)', fontSize:'0.6rem', letterSpacing:'0.3em', color:'#a39c8f', textTransform:'uppercase', marginBottom:'1rem' }}>Navigation</p>
                {['Accueil', 'Collection', 'Panier'].map(l => (
                  <a key={l} href={l==='Accueil'?'/':l==='Collection'?'/collection':'/cart'} style={{ display:'block', fontFamily:'var(--font-montserrat)', fontSize:'0.8rem', color:'#888', textDecoration:'none', marginBottom:'0.6rem', transition:'color .2s' }}>{l}</a>
                ))}
              </div>
              <div>
                <p style={{ fontFamily:'var(--font-montserrat)', fontSize:'0.6rem', letterSpacing:'0.3em', color:'#a39c8f', textTransform:'uppercase', marginBottom:'1rem' }}>Contact</p>
                <p style={{ fontFamily:'var(--font-montserrat)', fontSize:'0.8rem', color:'#888', fontWeight:300, lineHeight:1.8 }}>contact@lumiere-parfums.dz</p>
                <p style={{ fontFamily:'var(--font-montserrat)', fontSize:'0.8rem', color:'#888', fontWeight:300 }}>Paiement à la livraison</p>
              </div>
            </div>
            <div className='divider-subtle' style={{ marginBottom:'2rem' }} />
            <p style={{ fontFamily:'var(--font-montserrat)', fontSize:'0.65rem', color:'#a39c8f', textAlign:'center', letterSpacing:'0.1em' }}>
              © {new Date().getFullYear()} Lumière Parfums · Tous droits réservés · Algérie
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
