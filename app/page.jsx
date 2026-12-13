import Header from "./Header";
import Illustration from "./Illustration";
import Expertises from "./Expertises";
import Studio from "./Studio";
import ContactForm from "./ContactForm";
export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="wrap split">
            <div className="intro">
              <div className="label">DotPull Studio</div>
              <h1>
                Studio de
                <br />
                développement
                <br />
                <span>web & logiciel.</span>
              </h1>
              <p>
                Nous concevons des produits SaaS et des applications sur mesure,
                et vous accompagnons dans vos choix techniques.
              </p>
              <div className="actions">
                <a className="btn" href="#contact">
                  Parlons de votre projet
                </a>
                <a className="btn outline" href="#expertises">
                  Nos expertises
                </a>
              </div>
            </div>
            <Illustration />
          </div>
        </section>
        <Expertises />
        <Studio />
        <section id="contact">
          <div className="wrap split block">
            <div>
              <div className="label">Contact</div>
              <h2>Parlons de votre projet.</h2>
              <p>
                Quel problème souhaitez-vous résoudre et pour qui ? Quelques
                lignes suffisent pour commencer.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="wrap bar">
        © DotPull Studio<a href="#haut">Haut de page</a>
      </footer>
    </>
  );
}
