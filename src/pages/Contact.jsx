import "./Contact.css";

import { useSearchParams } from "react-router-dom";

import { useForm } from "@formspree/react";

function Contact() {
  const [state, handleSubmit] = useForm("xwloyzll");

  const [searchParams] = useSearchParams();
  const propertyName = searchParams.get("property") || "";

  return (
    <main>
      <section className="hero contact-hero">
        <div className="hero-content">
          <span className="hero-tag">WE'RE HERE TO HELP</span>

          <h1>
            Let's Start a <br />
            <span>Conversation.</span>
          </h1>

          <p>
            Have questions or looking for your next property? We'd love to hear
            from you.
          </p>
        </div>
      </section>

      <section className="contact-info">
        <div className="section-heading">
          <span>GET IN TOUCH</span>
          <h2>
            We'd Love to <span>Hear From You.</span>
          </h2>
          <p>
            Whether you're buying, selling, or just have a question, we're here.
          </p>
        </div>

        <div className="contact-info-grid">
          <div className="contact-info-card">
            <span>01</span>
            <h3>Visit Us</h3>
            <p>Lagos, Nigeria</p>
          </div>

          <div className="contact-info-card">
            <span>02</span>
            <h3>Email Us</h3>
            <p>hello@havenng.com</p>
          </div>

          <div className="contact-info-card">
            <span>03</span>
            <h3>Call Us</h3>
            <p>+234 800 000 0000</p>
          </div>
        </div>
      </section>

      <section className="contact-form-section">
        <div className="contact-form-content">
          <span>LET'S TALK</span>
          <h2>
            Tell Us What <span>You Need.</span>
          </h2>
          <p>
            Looking for a property or need more information? Send us a message
            and let's make things happen.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Your email"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              defaultValue={propertyName}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us how we can help..."
            ></textarea>
          </div>

          <button type="submit" disabled={state.submitting}>
            {state.submitting ? "Sending..." : "Send Message"}
          </button>
          {state.succeeded && (
            <p className="form-success">
              Your message has been sent successfully! We'll be in touch soon.
            </p>
          )}
          {state.errors && (
            <p className="form-error">
              Something went wrong while sending your message. Please try again.
            </p>
          )}
        </form>
      </section>

      <section className="contact-location">
        <div className="contact-location-content">
          <span>FIND US</span>
          <h2>
            We're Based in <span>Nigeria.</span>
          </h2>
          <p>
            Our home is in Lagos, Nigeria. We'd love to connect with you and
            help you find yours.
          </p>
        </div>

        <div className="contact-map">
          <iframe
            src="https://maps.google.com/maps?q=Lagos,Nigeria&t=&z=11&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="Map of Lagos, Nigeria"
          ></iframe>
        </div>
      </section>
    </main>
  );
}

export default Contact;
