"use client";
import { useState } from "react";
const address = "contact@dotpull.example";
export default function ContactForm() {
  const [prepared, setPrepared] = useState(false);
  function prepareEmail(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body =
      data.get("projet").trim() +
      "\n\n" +
      data.get("nom") +
      "\n" +
      data.get("email");
    setPrepared(true);
    location.href =
      "mailto:" +
      address +
      "?subject=Demande%20de%20projet&body=" +
      encodeURIComponent(body);
  }
  return (
    <form onSubmit={prepareEmail}>
      <label>
        Votre nom
        <input
          name="nom"
          autoComplete="name"
          required
          maxLength="80"
          pattern=".*\S.*"
        />
      </label>
      <label>
        Votre e-mail
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength="150"
        />
      </label>
      <label>
        Votre projet
        <textarea name="projet" rows="4" required maxLength="1000"></textarea>
      </label>
      <button className="btn">Préparer l’e-mail</button>
      <small role="status">
        {prepared
          ? "Adresse fictive de test — " + address
          : "Votre messagerie s’ouvrira avec un brouillon. Adresse de démonstration uniquement."}
      </small>
    </form>
  );
}

