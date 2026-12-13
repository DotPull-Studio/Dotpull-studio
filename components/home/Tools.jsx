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
        <h3 id="outils">Outils de gestion</h3>
        <p>
          Selon l’outil et votre projet, nous faisons appel à notre expérience
          ou à celle de nos partenaires.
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
