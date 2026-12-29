import { Fragment, useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

interface NavigationProps {
  onNavigateToBrief: () => void;
}

export function Navigation({ onNavigateToBrief }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    if (href === '#brief') {
      onNavigateToBrief();
    }
  };

  return (
    <>
      <nav
        className={`site-nav${scrolled ? ' scrolled' : ''}`}
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="logo"
          aria-label={`${siteConfig.brandName} home`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="t">{siteConfig.brandMark}</span>
          <span className="s" aria-hidden="true">
            {siteConfig.brandSymbol}
          </span>
        </a>

        <div className="links">
          {siteConfig.navLinks.map((item, idx) => (
            <Fragment key={item.href}>
              {idx > 0 ? ', ' : null}
              <a href={item.href} onClick={() => handleLinkClick(item.href)}>
                {item.label}
              </a>
            </Fragment>
          ))}
        </div>

        <a
          href={siteConfig.navCta.href}
          className="cta"
          onClick={() => handleLinkClick(siteConfig.navCta.href)}
        >
          {siteConfig.navCta.label}
        </a>

        <button
          type="button"
          className={`burger${menuOpen ? ' open' : ''}`}
          id="bb"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-overlay"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i />
          <i />
          <i />
        </button>
      </nav>

      <div
        id="mobile-nav-overlay"
        className={`mobile-overlay${menuOpen ? ' open' : ''}`}
        aria-hidden={!menuOpen}
      >
        {siteConfig.navLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => handleLinkClick(item.href)}
          >
            {item.label}
          </a>
        ))}
        <a
          href={siteConfig.navCta.href}
          className="u"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => handleLinkClick(siteConfig.navCta.href)}
        >
          {siteConfig.navCta.label}
        </a>
        <div className="mobile-overlay-meta">
          {siteConfig.studioTagline} · {siteConfig.contactEmail}
        </div>
      </div>
    </>
  );
}
