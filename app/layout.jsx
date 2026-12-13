import "@fontsource-variable/inter/index.css";
import "./globals.css";
import Header from "../components/layout/Header";
import Contact from "../components/contact/Contact";
import { siteUrl } from "../lib/seo";
export const metadata = { metadataBase: siteUrl, icons: { icon: "/logo.png" } };
export default function Layout({ children }) {
  return (
    <html lang="fr">
      <body id="haut">
        <Header />
        <main>
          {children}
          <Contact />
        </main>
        <footer className="wrap bar">
          © DotPull Studio<a href="#haut">Haut de page</a>
        </footer>
      </body>
    </html>
  );
}
