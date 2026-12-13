import { useState } from 'react';
import './ContactForm.css';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <section className="contact-form" id="contact-form">
        <div className="container contact-form__inner">
          <div className="contact-form__confirmation">
            <h2>Message sent</h2>
            <p>
              Thanks for reaching out, {form.name || 'there'}. Our team will
              get back to you at {form.email || 'your email'} shortly.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setForm({ name: '', email: '', message: '' });
                setSent(false);
              }}
            >
              Send another message
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="contact-form" id="contact-form">
      <div className="container contact-form__inner">
        <span className="eyebrow">Send a Message</span>
        <h2>Contact with us</h2>

        <form className="contact-form__form" onSubmit={handleSubmit}>
          <div className="contact-form__field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-form__field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-form__field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
