import "@fontsource-variable/inter/index.css";
import "./globals.css";
export const metadata = {
  title: "DotPull Studio — Développement web, logiciel et SaaS",
  description:
    "DotPull Studio conçoit des produits SaaS, développe des applications web et des logiciels sur mesure et vous conseille dans vos choix techniques.",
  icons: { icon: "/logo.png" },
};
export default function Layout({ children }) {
  return (
    <html lang="fr">
      <body id="haut">{children}</body>
    </html>
  );
}

