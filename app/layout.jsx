import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Contact from "../components/contact/Contact";
import { siteUrl } from "../lib/seo";
export const metadata = { metadataBase: siteUrl, icons: { icon: "/logo.png" } };
export default function Layout({ children }) {
  return (
    <html lang="fr">
      <body id="haut">
        <a href="#contenu" className="skip">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">
          {children}
          <Contact />
        </main>
        <Footer />
      </body>
    </html>
  );
}
