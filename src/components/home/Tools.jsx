import styles from "./Tools.module.css";

const tools = [
  {
    name: "Odoo",
    logo: "/outils/odoo.png",
    description: "Création de modules sur mesure",
  },
  {
    name: "Salesforce",
    logo: "/outils/salesforce.svg",
    description: "Développement de fonctionnalités et création de flows",
  },
];

export default function Tools() {
  return (
    <section className={styles.panel} aria-labelledby="outils">
      <div>
        <h3 id="outils">Développement sur Odoo et Salesforce</h3>
        <p>
          Avec nos partenaires, nous adaptons vos outils de gestion aux règles
          de votre métier. Vos équipes disposent ainsi de nouvelles
          fonctionnalités dans leur environnement de travail habituel.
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
