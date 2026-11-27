import { useI18n } from '../lib/i18n';

export default function Footer() {
  const { lang, t, data } = useI18n();
  const name = lang === 'vi' ? data.PROFILE.nameNative : data.PROFILE.name;

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <p lang={lang === 'vi' ? 'vi' : undefined}>
          © {new Date().getFullYear()} {name}
        </p>
        <a href="#top">{t.backToTop}</a>
      </div>
    </footer>
  );
}
