import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} HackIndia Hackathon. All rights reserved.</p>
        <div className="social-placeholder" aria-label="Social media links">
          <span>Instagram</span>
          <span>LinkedIn</span>
          <span>GitHub</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
