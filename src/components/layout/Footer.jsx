import { company } from "@/config/company";
import styles from "./Footer.module.css";
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <div>
            <a href="/" className={styles.brand}>
              <img src="/logo.png" width="46" height="46" alt="" />
              DotPull Studio
            </a>
            <p>Développement web, outils SaaS et conseil technique.</p>
          </div>
          <div>
            <strong>Le studio</strong>
            <a href="/studio/">Notre histoire</a>
            <a href="/studio/#approche">Notre approche</a>
            <a href="/realisations/">Nos réalisations</a>
            <a href="/#guides">Guides pratiques</a>
          </div>
          <div>
            <strong>Nos activités</strong>
            <a href="/#lola">Lola · Outil SaaS</a>
            <a href="/services/developpement-web-logiciel/">
              Développement web
            </a>
            <a href="/services/conseil-accompagnement/">Conseil technique</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© DotPull Studio</span>
          <a href="/mentions-legales/">Mentions légales</a>
          <a href="/confidentialite/">Confidentialité et cookies</a>
          {company.mediator && company.mediatorUrl && (
            <a href="/mentions-legales/#mediation">
              Médiation de la consommation
            </a>
          )}
          <a href="#haut">Haut de page</a>
        </div>
      </div>
    </footer>
  );
}
