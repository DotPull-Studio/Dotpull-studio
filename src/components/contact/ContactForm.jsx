"use client";
import { useEffect, useState } from "react";
import { company } from "@/config/company";

export default function ContactForm({ need, sending, setSending }) {
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");
  const [reference, setReference] = useState("");
  useEffect(() => setReady(true), []);
  useEffect(() => setStatus(""), [need]);

  async function sendEmail(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");
    setReference("");
    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, besoin: need?.title }),
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.sent === true) {
        form.reset();
        setStatus("sent");
      } else {
        setReference(
          result?.code || response.headers.get("x-nf-request-id") || "",
        );
        setStatus(
          response.status === 429
            ? "limited"
            : response.status === 400
              ? "invalid"
              : "failed",
        );
      }
    } catch {
      setStatus("failed");
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={sendEmail}
      method="post"
      aria-describedby="contact-info"
      aria-busy={sending}
      onChange={() => setStatus("")}
    >
      <input hidden name="website" tabIndex={-1} autoComplete="off" />
      <label>
        Votre nom
        <input
          name="nom"
          autoComplete="name"
          required
          maxLength="80"
          pattern=".*\S.*"
          disabled={sending}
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
          disabled={sending}
        />
      </label>
      <label>
        {need?.title || "Votre projet"}
        <textarea
          name="projet"
          rows="5"
          required
          maxLength="1000"
          disabled={sending}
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
        Tous les champs sont obligatoires. DotPull Studio utilise vos
        coordonnées et votre message pour répondre à votre demande.{" "}
        <a href="/confidentialite/#contact-donnees">
          Données personnelles et droits
        </a>
      </small>
      <button className="btn" type="submit" disabled={!ready || sending}>
        {sending ? "Envoi en cours…" : "Envoyer l’e-mail"}
      </button>
      <noscript>Activez JavaScript ou écrivez à {company.email}.</noscript>
      <small role="status">
        {status === "sent" && "Merci, votre message a été envoyé."}
      </small>
      {status === "invalid" && (
        <small role="alert">
          Vérifiez votre nom, votre adresse e-mail et votre message.
        </small>
      )}
      {status === "limited" && (
        <small role="alert">
          Trop de tentatives. Réessayez dans une minute.
        </small>
      )}
      {status === "failed" && (
        <small role="alert">
          L’envoi n’a pas pu être confirmé. Réessayez ou écrivez directement à{" "}
          <a href={`mailto:${company.email}`}>{company.email}</a>.
          {reference && <> Référence&nbsp;: {reference}.</>}
        </small>
      )}
    </form>
  );
}
