import { ArrowLeftRight, Globe2, Share2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="public-footer">
      <div className="footer-inner">
        <div className="footer-grid desktop-footer-grid">
          <div className="footer-brand">
            <div className="brand footer-brand-row">
              <span className="brand-mark" aria-hidden="true">
                <ArrowLeftRight size={17} strokeWidth={2.2} />
              </span>
              <span>Peeruno</span>
            </div>
            <p>Learn Together. Grow Together.</p>
          </div>

          <div className="footer-column">
            <h3>Product</h3>
            <a href="/explore">Explore Skills</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#why-peeruno">Features</a>
          </div>

          <div className="footer-column">
            <h3>Company</h3>
            <a href="#why-peeruno">About</a>
            <a href="#faq">Contact</a>
            <a href="#faq">Careers</a>
          </div>

          <div className="footer-column">
            <h3>Support</h3>
            <a href="#faq">Help Center</a>
            <a href="#faq">FAQs</a>
            <a href="#faq">Contact Support</a>
          </div>

          <div className="footer-column">
            <h3>Legal</h3>
            <a href="#faq">Privacy Policy</a>
            <a href="#faq">Terms of Service</a>
            <a href="#faq">Community Guidelines</a>
          </div>
        </div>

        <div className="mobile-footer-content">
          <div className="mobile-footer-brand">
            <div className="brand">
              <span className="brand-mark" aria-hidden="true">
                <ArrowLeftRight size={17} strokeWidth={2.2} />
              </span>
              <span>Peeruno</span>
            </div>
            <span>Learn Together. Grow Together.</span>
          </div>
          <div className="mobile-footer-links">
            <div>
              <a href="/explore">Explore Skills</a>
              <a href="#how-it-works">How It Works</a>
            </div>
            <div>
              <a href="#faq">Help &amp; FAQ</a>
              <a href="/login">Member Login</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Peeruno. All rights reserved.</p>
          <div className="footer-social" aria-label="Community links">
            <a href="#top" aria-label="Peeruno community">
              <Globe2 size={20} />
            </a>
            <a href="#top" aria-label="Share Peeruno">
              <Share2 size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
