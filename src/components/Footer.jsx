import { FaInstagram, FaGithub, FaWhatsapp } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>Muhammad Asyraf © 2025</p>
        <div className="social-links">
          <a href="https://instagram.com/ayeasyraf19" className="social-link" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://github.com/muhammmadayeasyraf-a11y" className="social-link" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href=": https://wa.me/628139720348" className="social-link" target="_blank" rel="noreferrer">
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
