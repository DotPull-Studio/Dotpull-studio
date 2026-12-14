import nodemailer from "nodemailer";
import { needs } from "../content/contact.js";

export function parseContact(data) {
  if (!data || data.website) return null;
  const { nom, email, projet, besoin } = data;
  if (
    ![nom, email, projet].every((v) => typeof v === "string" && v.trim()) ||
    nom.length > 80 ||
    email.length > 150 ||
    projet.length > 1000 ||
    /[\r\n\0]/.test(nom) ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(
      email,
    ) ||
    (besoin && !needs.some(({ title }) => title === besoin))
  )
    return null;

  return { nom: nom.trim(), email, projet: projet.trim(), besoin };
}

// Les réponses SMTP brutes peuvent contenir des adresses et des données privées.
export function smtpDiagnostic(error) {
  const codes = [
    "EAUTH",
    "ENOAUTH",
    "EOTP",
    "EDNS",
    "ECONNECTION",
    "ESOCKET",
    "ETLS",
    "ETIMEDOUT",
    "EENVELOPE",
    "EMESSAGE",
    "EPROTOCOL",
    "ESTREAM",
  ];
  const code = codes.includes(error?.code) ? error.code : "UNKNOWN";
  const status = error?.responseCode;
  return Number.isInteger(status) && status >= 400 && status < 600
    ? `${code}-${status}`
    : code;
}

function canRetryConnection(error) {
  // Ne jamais réessayer après une authentification ou une livraison incertaine.
  return (
    error?.code === "EDNS" ||
    (error?.code === "ETIMEDOUT" &&
      ["CONNECT_TIMEOUT", "GREETING_TIMEOUT"].includes(error.timeoutType)) ||
    (error?.command === "CONN" &&
      ["ECONNREFUSED", "ENETUNREACH", "EHOSTUNREACH"].includes(
        error.originalCode,
      ))
  );
}

async function deliver(host, mail, auth) {
  const transport = nodemailer.createTransport({
    host,
    name: "dotpull-studio.fr",
    port: 465,
    secure: true,
    auth,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });

  const result = await transport.sendMail(mail);
  return result.accepted.includes(mail.to);
}

export async function sendContact(
  { nom, email, projet, besoin },
  recipient,
  auth,
) {
  const mail = {
    from: { name: "DotPull Studio", address: auth.user },
    to: recipient,
    replyTo: email,
    subject: `[DotPull Studio] ${besoin || "Demande de projet"}`,
    text: `Nom : ${nom}\nE-mail : ${email}\n\n${projet}`,
  };
  try {
    return await deliver("smtp.mail.ovh.net", mail, auth);
  } catch (error) {
    if (!canRetryConnection(error)) throw error;
    console.warn("[contact] SMTP secours", smtpDiagnostic(error));
    return deliver("ssl0.ovh.net", mail, auth);
  }
}
