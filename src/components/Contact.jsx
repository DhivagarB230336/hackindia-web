import '../styles/Contact.css';

function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container contact-layout">
        <article>
          <h2>Contact</h2>
          <p>
            Mailam Engineering College
            <br />
            Tindivanam Taluk, Mailam, Tamil Nadu 604304, India
          </p>

          <ul className="contact-links">
            <li>
              College Website: <a href="#">Add link</a>
            </li>
            <li>
              Department Website: <a href="#">Add link</a>
            </li>
            <li>
              Email: <a href="mailto:contact@hackindia.edu">contact@hackindia.edu</a>
            </li>
            <li>
              Phone: <a href="tel:+910000000000">+91 00000 00000</a>
            </li>
          </ul>
        </article>

        <article className="map-card" aria-label="Location map">
          <iframe
            title="Mailam Engineering College map"
            src="https://maps.google.com/maps?q=Mailam%20Engineering%20College&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </article>
      </div>
    </section>
  );
}

export default Contact;
