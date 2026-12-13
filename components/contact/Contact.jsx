import ContactForm from "./ContactForm";
export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap split block">
        <div>
          <div className="label">Contact</div>
          <h2>Parlons de votre projet.</h2>
          <p>
            Quel problème souhaitez-vous résoudre et pour qui ? Quelques lignes
            suffisent pour commencer.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
