import { useI18n } from '../lib/i18n';
import AtlasPlateShowcase from './AtlasPlateShowcase';
import { ArrowRightIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const SOCIAL_ICONS = { github: GithubIcon, linkedin: LinkedinIcon };

export default function Hero() {
  const { lang, t, data } = useI18n();
  const { PROFILE, EXPERIENCE, SOCIALS } = data;
  const current = EXPERIENCE.find((job) => job.current);
  const name = lang === 'vi' ? PROFILE.nameNative : PROFILE.name;

  const facts = [
    { term: t.facts.based, detail: PROFILE.location },
    { term: t.facts.current, detail: current ? `${current.role}, ${current.company}` : PROFILE.role },
    { term: t.facts.since, detail: PROFILE.since },
    { term: t.facts.focus, detail: PROFILE.focus },
  ];

  return (
    <section id="top" className="hero wrap" aria-labelledby="hero-name">
      <div className="hero__spread">
        <div className="hero__left">
          <h1 id="hero-name" className="hero__name" lang={lang === 'vi' ? 'vi' : undefined}>
            {name} — <span className="hero__role-span">{t.heroHeadlineSuffix}</span>
          </h1>

          <p className="hero__lead">{PROFILE.intro}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#work">
              <span>{t.exploreSystems}</span>
              <ArrowRightIcon />
            </a>
            <a className="btn" href={data.cvUrl} target="_blank" rel="noreferrer" title={t.viewCvTitle}>
              {t.viewCv}
            </a>
            <ul className="hero__links">
              <li>
                <a className="text-link" href={`mailto:${PROFILE.email}`}>
                  <MailIcon />
                  {t.emailMe}
                </a>
              </li>
              {SOCIALS.filter((s) => SOCIAL_ICONS[s.id]).map((s) => {
                const Icon = SOCIAL_ICONS[s.id];
                return (
                  <li key={s.id}>
                    <a className="text-link" href={s.href} target="_blank" rel="noreferrer">
                      <Icon />
                      {s.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <AtlasPlateShowcase />

        <dl className="facts">
          {facts.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
