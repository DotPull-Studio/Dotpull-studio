import styles from "./Tools.module.css";

const tools = [
  {
    name: "Odoo",
    logo: "/outils/odoo.png",
    description: "Gestion d’entreprise (ERP)",
  },
  {
    name: "Salesforce",
    logo: "/outils/salesforce.svg",
    description: "Gestion de la relation client (CRM)",
  },
];

export default function Tools() {
  return (
    <section className={styles.panel} aria-labelledby="outils">
      <div>
        <h3 id="outils">
          Relier votre application web à vos outils de gestion
        </h3>
        <p>
          Avec nos partenaires, nous étudions comment intégrer votre application
          à votre environnement de travail. Nous définissons avec vous les
          informations à partager et les droits d’accès de chaque utilisateur.
        </p>
      </div>
      <ul>
        {tools.map(({ name, logo, description }) => (
          <li key={name}>
            <img src={logo} alt={name} />
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
