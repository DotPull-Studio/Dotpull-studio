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

export async function sendContact(
  { nom, email, projet, besoin },
  address,
  pass,
) {
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: address, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });

  const result = await transport.sendMail({
    from: { name: "DotPull Studio", address },
    to: address,
    replyTo: email,
    subject: `[DotPull Studio] ${besoin || "Demande de projet"}`,
    text: `Nom : ${nom}\nE-mail : ${email}\n\n${projet}`,
  });
  return result.accepted.includes(address);
}
