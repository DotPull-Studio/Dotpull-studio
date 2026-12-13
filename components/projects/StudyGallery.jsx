"use client";
import { useState } from "react";
import styles from "./StudyGallery.module.css";

export default function StudyGallery({
  name,
  desktop,
  mobile,
  focus,
  caption,
}) {
  const views = [
    { label: "Vue détaillée", src: focus, description: caption },
    {
      label: "Ordinateur",
      src: desktop,
      description: "Accueil de " + name + " sur ordinateur.",
    },
    ...(mobile
      ? [
          {
            label: "Mobile",
            src: mobile,
            description: "Accueil de " + name + " sur mobile.",
          },
        ]
      : []),
  ];
  const [index, setIndex] = useState(0);
  const current = views[index];
  return (
    <figure className={styles.gallery}>
      <div role="group" aria-label="Choisir une capture">
        {views.map((view, i) => (
          <button
            type="button"
            key={view.src}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {view.label}
          </button>
        ))}
      </div>
      <a
        href={current.src}
        aria-label={"Agrandir la capture. " + current.description}
      >
        <img src={current.src} alt={current.description} />
      </a>
      <figcaption aria-live="polite">{current.description}</figcaption>
    </figure>
  );
}
