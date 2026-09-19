import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "LUMIÈRE | Parfums de Luxe",
  description: "Découvrez notre collection exclusive de parfums haut de gamme.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${cormorant.variable} ${montserrat.variable} antialiased`} style={{ background: '#0a0a0a', color: '#f5f0e8', fontFamily: 'var(--font-montserrat), sans-serif' }}>
        <Navbar />
        <main>{children}</main>
        <footer style={{ borderTop: '1px solid #2a2a2a', padding: '3rem 0', marginTop: '5rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '1.75rem', color: '#c9a96e', marginBottom: '0.5rem', letterSpacing: '0.3em' }}>LUMIÈRE</p>
            <p style={{ fontSize: '0.65rem', color: '#666', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Maison de Parfums · Fondée 2024</p>
            <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, #c9a96e, transparent)', margin: '1.5rem auto', maxWidth: '300px' }}></div>
            <p style={{ fontSize: '0.75rem', color: '#444' }}>© 2024 Lumière Parfums. Tous droits réservés. · Paiement à la livraison uniquement</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
