import { Link } from 'react-router-dom';
import useSite from '../../hooks/useSite';

export default function Footer() {
  const site = useSite();
  const email = site.text('email', 'Weddingtree09@gmail.com');

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-row">
              <img src="/logo.png" alt="The Wedding Tree" className="footer-logo" />
              <h3>THE WEDDING TREE</h3>
            </div>
            <span className="mono">EVENTS / EXPERIENCES / PRODUCTIONS</span>
            <p>An independent experiential production company based in Pune, working across four creative worlds.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <Link to="/about">About</Link>
            <Link to="/services">Our services</Link>
            <Link to="/portfolio">Experience archive</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h4>Our worlds</h4>
            <a href="#worlds">Nightlife</a>
            <a href="#worlds">Healthcare</a>
            <a href="#worlds">Corporate</a>
            <a href="#worlds">Weddings</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <p>Pune, Maharashtra, India</p>
            <a href={`mailto:${email}`}>Email us ↗</a>
          </div>
        </div>
        <div className="footer-bottom mono">
          <span>© {new Date().getFullYear()} THE WEDDING TREE</span>
          <span>DESIGNED AROUND EXPERIENCES.</span>
        </div>
      </div>
    </footer>
  );
}