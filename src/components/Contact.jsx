import { useState } from "react";

// Placeholder contact section. Swap the details and wire up onSubmit when ready.
export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: send the form somewhere real.
    setSent(true);
  };

  return (
    <section className="contact" id="contact">
      <form className="contact-form" onSubmit={onSubmit}>
        <div className="field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" placeholder="Your name" required />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
        </div>
        <div className="field">
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="5" placeholder="How can we help?" required />
        </div>
        <button type="submit" className="btn btn-primary btn-block">
          Send message
        </button>
        {sent && (
          <p className="note" role="status">
            Thanks! This form is a placeholder, so nothing was actually sent.
          </p>
        )}
      </form>
    </section>
  );
}
