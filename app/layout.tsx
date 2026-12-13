import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import WhatsAppButton from "@/app/components/layout/WhatsAppButton";
import ScrollInit from "@/app/components/ui/ScrollInit";
import { SOCIAL_LINKS } from "@/lib/social";

const pjs = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lumina-cg.com"),
  title: {
    default: "LUMINA Creative Group | Agence numérique",
    template: "%s | LUMINA Creative Group",
  },
  description:
    "Nous auditons, concevons, construisons et maintenons les outils numériques des écoles, des administrations et des entreprises. Éditeur de LUMINA Education.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "LUMINA Creative Group",
    url: "https://lumina-cg.com",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LUMINA Creative Group",
  url: "https://lumina-cg.com",
  logo: "https://lumina-cg.com/icon-512.png",
  email: "contact@lumina-cg.com",
  // Téléphones uniquement dans contactPoint : un « telephone » au premier niveau
  // fait aussi classer le bloc en LocalBusiness par Google, qui réclame alors une adresse.
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+242 06 912 13 11", email: "contact@lumina-cg.com", contactType: "customer service" },
    { "@type": "ContactPoint", telephone: "+242 06 739 38 74", contactType: "customer service" },
  ],
  sameAs: SOCIAL_LINKS.map(({ href }) => href),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={pjs.variable}>
      <body className="font-sans bg-surface text-ink antialiased">
        <script
          type="application/ld+json"
          // JSON-LD statique, sans donnée utilisateur ; « < » échappé par précaution.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main-content" className="skip-link">Aller au contenu principal</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollInit />
      </body>
    </html>
  );
}
