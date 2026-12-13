"use client";
import { useState } from "react";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

const needs = [
  {
    title: "Créer un site",
    example:
      "Je souhaite présenter mes photos en ligne et ajouter de nouvelles séries moi-même.",
  },
  {
    title: "Refondre un site",
    example:
      "Sur mobile, mes clients ont du mal à trouver le menu et à réserver une table.",
  },
  {
    title: "Développer une application web",
    example:
      "Je voudrais que mes clients puissent suivre leurs commandes sans avoir à m’appeler.",
  },
  {
    title: "Obtenir un conseil",
    example:
      "J’hésite entre deux outils de gestion. Comment choisir celui qui convient à mon activité ?",
  },
];

export default function Contact() {
  const [need, setNeed] = useState(null);
  return (
    <section id="contact">
      <div className="wrap split block">
        <div>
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
                aria-pressed={need === item}
                onClick={() => setNeed(need === item ? null : item)}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <ContactForm need={need} />
      </div>
    </section>
  );
}
