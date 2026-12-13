"use client";
import { useEffect, useState } from "react";
import { company } from "../../config/company";
const address = company.email || "contact@dotpull.example";
export default function ContactForm({ need }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [prepared, setPrepared] = useState(false);
  useEffect(() => setPrepared(false), [need]);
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
      "?subject=" +
      encodeURIComponent(need?.title || "Demande de projet") +
      "&body=" +
      encodeURIComponent(body);
  }
  return (
    <form
      onSubmit={prepareEmail}
      method="post"
      aria-describedby="contact-info"
      onChange={() => setPrepared(false)}
    >
      {!company.email && (
        <p className="demo">
          <strong>Formulaire de démonstration.</strong> Utilisez des données
          fictives. Le brouillon est destiné à une adresse de test. Ne l’envoyez
          pas.
        </p>
      )}
      <label>
        Votre nom
        <input
          name="nom"
          autoComplete={company.email ? "name" : "off"}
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
          autoComplete={company.email ? "email" : "off"}
          required
          maxLength="150"
        />
      </label>
      <label>
        {need?.title || "Votre projet"}
        <textarea
          name="projet"
          rows="5"
          required
          maxLength="1000"
          onInput={(e) =>
            e.currentTarget.setCustomValidity(
              e.currentTarget.value.trim()
                ? ""
                : "Décrivez votre projet en quelques mots.",
            )
          }
          placeholder={
            need?.example ||
            "Que souhaitez-vous créer ou améliorer, et pour qui ?"
          }
        />
      </label>
      <small id="contact-info">
        Tous les champs sont requis pour créer un brouillon dans votre
        messagerie. Si vous l’envoyez, DotPull Studio utilise vos coordonnées et
        votre message pour répondre à votre demande.{" "}
        <a href="/confidentialite/#contact-donnees">
          Données personnelles et droits
        </a>
      </small>
      <button className="btn" disabled={!ready}>
        Préparer l’e-mail
      </button>
      <noscript>Activez JavaScript pour préparer le brouillon.</noscript>
      <small role="status">
        {prepared
          ? (company.email
              ? "Destinataire du brouillon — "
              : "Adresse fictive de test — ") + address
          : ""}
      </small>
    </form>
  );
}
