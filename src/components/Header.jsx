import { useEffect, useRef, useState } from 'react';
import { CV_LINKS } from '../data/localize';
import { useScrolledPast } from '../lib/hooks';
import { useI18n } from '../lib/i18n';
import { ChevronDownIcon, DownloadIcon, ExternalIcon, MoonIcon, SunIcon } from './Icons';

export default function Header({ theme, onToggleTheme }) {
  const scrolled = useScrolledPast(8);
  const { lang, t, data, toggleLang } = useI18n();
  const [cvOpen, setCvOpen] = useState(false);
  const menuRef = useRef(null);

  const themeLabel = t.themeTo[theme === 'dark' ? 'light' : 'dark'];
  const name = lang === 'vi' ? data.PROFILE.nameNative : data.PROFILE.name;

  useEffect(() => {
    if (!cvOpen) return undefined;
    const onPointerDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setCvOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCvOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [cvOpen]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="site-header__inner">
        <div className="site-header__id">
          <a className="brand" href="#top" lang={lang === 'vi' ? 'vi' : undefined}>
            {name}
          </a>
          <span className="site-header__loc">{t.headerLocation}</span>
          {data.PROFILE.available && (
            <span className="site-header__status">
              <span className="status-dot" aria-hidden="true" />
              <span className="site-header__status-text">{t.statusShort}</span>
            </span>
          )}
        </div>

        <div className="site-header__actions">
          <button
            type="button"
            className="lang-switch"
            onClick={toggleLang}
            aria-label={`EN / VI · ${t.langSwitch.title}`}
            title={t.langSwitch.title}
          >
            <span data-active={lang === 'en' || undefined}>EN</span>
            <span className="lang-switch__sep" aria-hidden="true">
              /
            </span>
            <span data-active={lang === 'vi' || undefined}>VI</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <div className="cv-menu" ref={menuRef}>
            <button
              type="button"
              className="btn btn--sm header-pdf"
              aria-expanded={cvOpen}
              aria-haspopup="menu"
              title={t.cvMenuTitle}
              onClick={() => setCvOpen((v) => !v)}
            >
              <DownloadIcon />
              <span>{t.cvMenuLabel}</span>
              <ChevronDownIcon className={cvOpen ? 'cv-menu__caret cv-menu__caret--open' : 'cv-menu__caret'} />
            </button>

            {cvOpen && (
              <div className="cv-menu__panel" role="menu" aria-label={t.cvFormatNote}>
                <p className="cv-menu__meta">{t.cvFormatNote}</p>
                <div className="cv-menu__row">
                  <span className="cv-menu__lang">{t.cvLangEn}</span>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.en.cvPdf}
                    download={CV_LINKS.en.cvPdfName}
                    onClick={() => setCvOpen(false)}
                  >
                    <DownloadIcon />
                    {t.downloadPdf}
                  </a>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.en.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setCvOpen(false)}
                  >
                    {t.readOnline}
                    <ExternalIcon />
                  </a>
                </div>
                <div className="cv-menu__row">
                  <span className="cv-menu__lang">{t.cvLangVi}</span>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.vi.cvPdf}
                    download={CV_LINKS.vi.cvPdfName}
                    onClick={() => setCvOpen(false)}
                  >
                    <DownloadIcon />
                    {t.downloadPdf}
                  </a>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.vi.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setCvOpen(false)}
                  >
                    {t.readOnline}
                    <ExternalIcon />
                  </a>
                </div>

                <p className="cv-menu__meta" style={{ marginTop: 8 }}>{t.cvDetailedFormatNote}</p>
                <div className="cv-menu__row">
                  <span className="cv-menu__lang">{t.cvLangEn}</span>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.en.cvDetailedPdf}
                    download={CV_LINKS.en.cvDetailedPdfName}
                    onClick={() => setCvOpen(false)}
                  >
                    <DownloadIcon />
                    {t.downloadPdf}
                  </a>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.en.cvDetailedUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setCvOpen(false)}
                  >
                    {t.readOnline}
                    <ExternalIcon />
                  </a>
                </div>
                <div className="cv-menu__row">
                  <span className="cv-menu__lang">{t.cvLangVi}</span>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.vi.cvDetailedPdf}
                    download={CV_LINKS.vi.cvDetailedPdfName}
                    onClick={() => setCvOpen(false)}
                  >
                    <DownloadIcon />
                    {t.downloadPdf}
                  </a>
                  <a
                    role="menuitem"
                    className="cv-menu__action"
                    href={CV_LINKS.vi.cvDetailedUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setCvOpen(false)}
                  >
                    {t.readOnline}
                    <ExternalIcon />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
