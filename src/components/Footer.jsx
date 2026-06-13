import React from "react";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-brand">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3069/3069172.png"
            alt="logo"
          />
          <h2>Craft Nest</h2>

          <p>
            A place where creativity, imagination,
            and handmade memories come together.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-services">
          <h3>Workshops</h3>

          <p>Pottery & Clay</p>
          <p>Jewelry Making</p>
          <p>Painting & Art</p>
          <p>Home Decor Crafts</p>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>📍 Your Studio Address</p>
          <p>📞 +977 9876543210</p>
          <p>✉️ hello@craftnest.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Craft Nest. Made with ❤️ for creative souls.
        </p>
      </div>

    </footer>
  );
};

export default Footer;