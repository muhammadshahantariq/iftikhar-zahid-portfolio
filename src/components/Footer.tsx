import { siteConfig } from '../config/siteConfig';
import { useClipboard } from '../hooks/useClipboard';

export function Footer() {
  const { copied, copy } = useClipboard(2000);

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <a href="#top" className="logo" aria-label="Back to Feltling hero">
              <span className="t">{siteConfig.brandMark}</span>
              <span className="s" aria-hidden="true">
                {siteConfig.brandSymbol}
              </span>
            </a>
            <p
              style={{
                marginTop: '10px',
                fontSize: '14px',
                color: 'rgba(255, 255, 255, 0.72)',
              }}
            >
              {siteConfig.availabilityNote}
            </p>
          </div>

          <div className="footer-links">
            {siteConfig.navLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href="#brief">Project Brief</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{siteConfig.locationLabel}</span>
          <span>
            Studio desk:{' '}
            <button
              type="button"
              className="footer-email-btn"
              onClick={() => void copy(siteConfig.contactEmail)}
            >
              {copied ? `Copied ${siteConfig.contactEmail}` : siteConfig.contactEmail}
            </button>
          </span>
        </div>
      </div>
    </footer>
  );
}
