import assert from "node:assert/strict";
import test from "node:test";
import nodemailer from "nodemailer";
import {
  parseContact,
  sendContact,
  smtpDiagnostic,
} from "../src/server/contact.js";

const auth = { user: "sender@example.org", pass: "test" };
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
  const transport = t.mock.method(nodemailer, "createTransport", () => ({
    sendMail,
  }));
  const message = parseContact({ ...request, to: "other@example.org" });
  assert.equal(await sendContact(message, inbox, auth), true);
  const [options] = transport.mock.calls[0].arguments;
  assert.equal(options.host, "smtp.mail.ovh.net");
  assert.equal(options.port, 465);
  assert.equal(options.secure, true);
  assert.deepEqual(options.auth, auth);
  const [mail] = sendMail.mock.calls[0].arguments;
  assert.equal(mail.to, inbox);
  assert.equal(mail.from.address, auth.user);
  assert.equal(mail.replyTo, request.email);
  assert.ok(mail.text.includes(request.projet));
});

test("Un refus SMTP ne produit pas de confirmation", async (t) => {
  t.mock.method(nodemailer, "createTransport", () => ({
    sendMail: async () => ({ accepted: [] }),
  }));
  assert.equal(await sendContact(request, "studio@example.org", auth), false);
});

test("Une panne DNS bascule une seule fois vers le serveur de secours OVH", async (t) => {
  const inbox = "studio@example.org";
  const hosts = [];
  t.mock.method(console, "warn", () => {});
  t.mock.method(nodemailer, "createTransport", ({ host }) => ({
    async sendMail() {
      hosts.push(host);
      if (hosts.length === 1)
        throw Object.assign(new Error(), { code: "EDNS" });
      return { accepted: [inbox] };
    },
  }));
  assert.equal(await sendContact(request, inbox, auth), true);
  assert.deepEqual(hosts, ["smtp.mail.ovh.net", "ssl0.ovh.net"]);
});

test("Aucune réémission après un refus d’accès ou un délai de livraison incertain", async (t) => {
  for (const error of [
    { code: "EAUTH", responseCode: 535, response: "private" },
    { code: "ETIMEDOUT", timeoutType: "SOCKET_TIMEOUT" },
  ]) {
    const sendMail = t.mock.fn(async () => {
      throw error;
    });
    const transport = t.mock.method(nodemailer, "createTransport", () => ({
      sendMail,
    }));
    await assert.rejects(
      sendContact(request, "studio@example.org", auth),
      (e) => e === error,
    );
    assert.equal(sendMail.mock.callCount(), 1);
    transport.mock.restore();
  }
});

test("Les diagnostics ne contiennent ni données du visiteur ni réponse SMTP brute", () => {
  assert.equal(
    smtpDiagnostic({
      code: "EAUTH",
      responseCode: 535,
      response: request.email,
    }),
    "EAUTH-535",
  );
  assert.equal(
    smtpDiagnostic({ code: request.email, responseCode: "secret" }),
    "UNKNOWN",
  );
});
