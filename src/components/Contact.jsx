import React from "react";

const Contact = () => {
  return (
    <div className="contact-page">

      {/* HERO */}

      <div className="contact-hero">
        <h1>Let’s Create Together</h1>
        <p>Book a workshop or send us your creative ideas</p>
      </div>

      {/* CONTENT */}

      <div className="contact-container">

        {/* FORM */}

        <div className="contact-form">

          <h2>Get in Touch</h2>

          <form>
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <input type="text" placeholder="Subject" />

            <textarea
              placeholder="Your Message"
              rows="6"
            ></textarea>

            <button type="submit">Send Message</button>
          </form>

        </div>

        {/* MAP */}

        <div className="contact-map">

          <h2>Our Studio Location</h2>

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.001234567!2d85.3240!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190f7c7c7c7%3A0x123456789abcdef!2sKathmandu!5e0!3m2!1sen!2snp!4v0000000000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>

        </div>

      </div>

      {/* INFO CARDS */}

      <div className="contact-info">

        <div className="info-card">
          <h3>📍 Address</h3>
          <p>Creative Craft Studio, Tikapur, Nepal</p>
        </div>

        <div className="info-card">
          <h3>📞 Phone</h3>
          <p>+977 98XXXXXXXX</p>
        </div>

        <div className="info-card">
          <h3>✉️ Email</h3>
          <p>hello@craftnest.com</p>
        </div>

      </div>

    </div>
  );
};

export default Contact;