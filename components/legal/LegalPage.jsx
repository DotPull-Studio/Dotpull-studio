import { legalDraft } from "../../config/company";
import styles from "./LegalPage.module.css";

export function Field({ value }) {
  return value || <mark>À compléter</mark>;
}

export default function LegalPage({ title, children }) {
  return (
    <>
      <div className="hero">
        <div className="wrap block">
          <a className="label" href="/">
            DotPull Studio
          </a>
          <h1>{title}</h1>
        </div>
      </div>
      <div className="wrap block">
        <article className={styles.document}>
          {legalDraft && (
            <p className={styles.notice}>
              Version de travail. Les informations surlignées restent à
              confirmer avant l’ouverture au public.
            </p>
          )}
          {children}
        </article>
      </div>
    </>
  );
}
