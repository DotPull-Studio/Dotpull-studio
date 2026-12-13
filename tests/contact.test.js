import assert from "node:assert/strict";
import test from "node:test";
import nodemailer from "nodemailer";
import { parseContact, sendContact } from "../src/server/contact.js";

const request = {
  nom: "Camille",
  email: "camille@example.org",
  projet: "Création d’un portfolio",
};

test("Le formulaire refuse les demandes incomplètes ou indésirables", () => {
  for (const invalid of [
    { nom: " " },
    { email: "adresse invalide" },
    { projet: "x".repeat(1001) },
    { website: "spam" },
    { besoin: "Sujet libre" },
  ]) {
    assert.equal(parseContact({ ...request, ...invalid }), null);
  }
});

test("Le studio reçoit la demande et peut répondre au visiteur", async (t) => {
  const inbox = "studio@example.org";
  const sendMail = t.mock.fn(async () => ({ accepted: [inbox] }));
  t.mock.method(nodemailer, "createTransport", () => ({ sendMail }));
  const message = parseContact({ ...request, to: "other@example.org" });
  assert.equal(await sendContact(message, inbox, "test"), true);
  const [mail] = sendMail.mock.calls[0].arguments;
  assert.equal(mail.to, inbox);
  assert.equal(mail.replyTo, request.email);
  assert.ok(mail.text.includes(request.projet));
});

test("Un refus SMTP ne produit pas de confirmation", async (t) => {
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => ({ accepted: [] }),
  }));
  assert.equal(await sendContact(request, "studio@example.org", "test"), false);
});
