import { useRef, useState } from 'react';
import { CV_LINKS } from '../data/localize';
import { copyText, useFlash } from '../lib/hooks';
import { useI18n } from '../lib/i18n';
import { CheckIcon, CopyIcon } from './Icons';
import Section from './Section';
import Sheet from './Sheet';

export default function Contact() {
  const [copied, flash] = useFlash();
  const [copyBlocked, setCopyBlocked] = useState(false);
  const emailRef = useRef(null);
  const { t, data } = useI18n();
  const { PROFILE, SOCIALS } = data;

  const copyEmail = async () => {
    if (await copyText(PROFILE.email)) {
      setCopyBlocked(false);
      flash();
      return;
    }

    setCopyBlocked(true);
    if (emailRef.current && window.getSelection) {
      const range = document.createRange();
      range.selectNodeContents(emailRef.current);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
  };

  return (
    <Section id="contact" title={t.sections.contact}>
      <div>
        <Sheet label={t.sheets.contact}>
          <div className="contact__top">
            <p className="contact__lead">{t.contactLead(PROFILE.location, PROFILE.timezone)}</p>

            <div className="contact__email-row">
              <a ref={emailRef} className="contact__email" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <button
                type="button"
                className="btn btn--sm"
                onClick={copyEmail}
                aria-label={copied ? t.copiedLabel : t.copyLabel}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
                {copied ? t.copied : copyBlocked ? t.copyFailed : t.copy}
              </button>
              <span className="visually-hidden" aria-live="polite">
                {copied ? t.copiedLive : ''}
              </span>
            </div>

            {copyBlocked && (
              <p className="contact__copy-hint" role="status">
                {t.copyFailedLive(PROFILE.email)}
              </p>
            )}
          </div>

          <dl className="contact__list">
            <div>
              <dt>{t.phone}</dt>
              <dd>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>{PROFILE.phone}</a>
              </dd>
            </div>
            {SOCIALS.filter((s) => s.id !== 'email').map((s) => (
              <div key={s.id}>
                <dt>{s.label}</dt>
                <dd>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.handle}
                  </a>
                </dd>
              </div>
            ))}
            <div>
              <dt>CV ({t.cvFormatNote})</dt>
              <dd className="contact__cv-links">
                <span>
                  <strong>{t.cvLangEn}</strong>
                  <a href={CV_LINKS.en.cvUrl} target="_blank" rel="noreferrer">
                    {t.readOnline}
                  </a>
                  <a href={CV_LINKS.en.cvPdf} download={CV_LINKS.en.cvPdfName}>
                    {t.downloadPdf}
                  </a>
                </span>
                <span>
                  <strong>{t.cvLangVi}</strong>
                  <a href={CV_LINKS.vi.cvUrl} target="_blank" rel="noreferrer">
                    {t.readOnline}
                  </a>
                  <a href={CV_LINKS.vi.cvPdf} download={CV_LINKS.vi.cvPdfName}>
                    {t.downloadPdf}
                  </a>
                </span>
              </dd>
            </div>
            <div>
              <dt>CV ({t.cvDetailedFormatNote})</dt>
              <dd className="contact__cv-links">
                <span>
                  <strong>{t.cvLangEn}</strong>
                  <a href={CV_LINKS.en.cvDetailedUrl} target="_blank" rel="noreferrer">
                    {t.readOnline}
                  </a>
                  <a href={CV_LINKS.en.cvDetailedPdf} download={CV_LINKS.en.cvDetailedPdfName}>
                    {t.downloadPdf}
                  </a>
                </span>
                <span>
                  <strong>{t.cvLangVi}</strong>
                  <a href={CV_LINKS.vi.cvDetailedUrl} target="_blank" rel="noreferrer">
                    {t.readOnline}
                  </a>
                  <a href={CV_LINKS.vi.cvDetailedPdf} download={CV_LINKS.vi.cvDetailedPdfName}>
                    {t.downloadPdf}
                  </a>
                </span>
              </dd>
            </div>
          </dl>
        </Sheet>
      </div>
    </Section>
  );
}
