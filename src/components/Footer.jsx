import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">AI Chat Agency</div>
          <p>
            We help businesses grow with AI-powered website chatbots and WhatsApp
            Business automation.
          </p>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <a href="mailto:hello@aichatagency.com">hello@aichatagency.com</a>
          <a href="tel:+919000000000">+91 90000 00000</a>
          <a href="https://wa.me/919000000000" target="_blank" rel="noreferrer">
            WhatsApp us
          </a>
        </div>

        <div className="footer-col">
          <h4>Admin</h4>
          <Link to="/dashboard">Lead dashboard</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 AI Chat Agency. All rights reserved.</span>
      </div>
    </footer>
  );
}
