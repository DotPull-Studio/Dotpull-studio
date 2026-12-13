"use client";
import { useState } from "react";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";
import { needs } from "@/content/contact";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [need, setNeed] = useState(null);
  return (
    <section id="contact" className={styles.contact}>
      <div className="wrap split block">
        <div className={styles.intro}>
          <div className="label">Contact</div>
          <h2>Parlons de votre projet.</h2>
          <p>
            Pas besoin de cahier des charges. Quelques mots sur votre activité
            et ce que vous souhaitez améliorer suffisent pour commencer.
          </p>
          <div className={styles.choices} role="group" aria-labelledby="needs">
            <h3 id="needs">Quel est votre besoin ?</h3>
            {needs.map((item) => (
              <button
                type="button"
                key={item.title}
                disabled={sending}
                aria-pressed={need === item}
                onClick={() => setNeed(need === item ? null : item)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <ContactForm need={need} sending={sending} setSending={setSending} />
      </div>
    </section>
  );
}
