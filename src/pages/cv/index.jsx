import './cv.css';
import { localize } from '../../data/localize';
import { UI } from '../../data/ui';

const BASE = import.meta.env.BASE_URL;
const DETAILED_PROJECT_IDS = new Set(['sotaagents', 'llm-gateway', 'careerviet', 'acanet']);

export default function CV({ lang, variant = 'ats' }) {
  const isDetailed = variant === 'detailed';
  const t = UI[lang].cv;
  const {
    PROFILE,
    SOCIALS,
    EXPERIENCE,
    PROJECTS,
    SKILL_GROUPS,
    EDUCATION,
    AWARDS,
    cvUrl,
    cvPdf,
    cvPdfName,
    cvDetailedUrl,
    cvDetailedPdf,
    cvDetailedPdfName,
  } = localize(lang);

  // The Vietnamese CV carries the name with its diacritics.
  const name = lang === 'vi' ? PROFILE.nameNative : PROFILE.name;
  const home = lang === 'vi' ? `${BASE}?lang=vi` : BASE;

  const activePdf = isDetailed ? cvDetailedPdf : cvPdf;
  const activePdfName = isDetailed ? cvDetailedPdfName : cvPdfName;
  const otherLang = isDetailed ? t.otherDetailed : t.other;
  const switchVariantHref = isDetailed ? cvUrl : cvDetailedUrl;
  const switchVariantLabel = isDetailed ? t.switchToAts : t.switchToDetailed;

  const cvProjects = isDetailed
    ? PROJECTS.filter((p) => DETAILED_PROJECT_IDS.has(p.id))
    : PROJECTS.filter((p) => p.cvFeatured === true);
  const aiToolsGroup = SKILL_GROUPS.find((g) => g.key === 'aitools');
  const cvSkillGroups = SKILL_GROUPS.filter((g) => g.key !== 'languages' && g.key !== 'aitools');
  const languageGroup = SKILL_GROUPS.find((g) => g.key === 'languages');

  const github = SOCIALS.find((s) => s.id === 'github');
  const linkedin = SOCIALS.find((s) => s.id === 'linkedin');

  const atsContacts = [
    { key: 'email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { key: 'phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s+/g, '')}` },
    { key: 'location', value: PROFILE.location },
    ...(linkedin ? [{ key: 'linkedin', value: 'LinkedIn', href: linkedin.href }] : []),
    ...(github ? [{ key: 'github', value: 'GitHub', href: github.href }] : []),
    ...(PROFILE.portfolioUrl
      ? [
          {
            key: 'portfolio',
            value: 'Portfolio',
            href: lang === 'vi' ? `${PROFILE.portfolioUrl}?lang=vi` : PROFILE.portfolioUrl,
          },
        ]
      : []),
  ];

  const detailedContacts = [
    { key: 'email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { key: 'phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/\s+/g, '')}` },
    ...(linkedin ? [{ key: 'linkedin', value: 'LinkedIn', href: linkedin.href }] : []),
    ...(github ? [{ key: 'github', value: 'GitHub', href: github.href }] : []),
    { key: 'location', value: PROFILE.location },
  ];

  return (
    <div className={`cv-page ${isDetailed ? 'cv-page--detailed' : 'cv-page--ats'}`}>
      <header className="cv-toolbar">
        <a className="btn" href={home}>
          ← Portfolio
        </a>
        <span className="cv-toolbar__title">{activePdfName}</span>
        <span className="cv-toolbar__actions">
          <a className="btn" href={switchVariantHref}>
            {switchVariantLabel}
          </a>
          <a className="btn" href={`${BASE}${otherLang.href}`} lang={lang === 'vi' ? 'en' : 'vi'}>
            {otherLang.label}
          </a>
          <a className="btn" href={activePdf} download={activePdfName}>
            ↓ {t.downloadPdf}
          </a>
          <button className="btn btn--primary" onClick={() => window.print()}>
            ⎙ {t.print}
          </button>
        </span>
      </header>

      <article className="sheet">
        {isDetailed ? (
          <header className="sheet__head sheet__head--detailed">
            <div className="sheet__identity">
              <h1 className="sheet__name">{name}</h1>
              <p className="sheet__role">{PROFILE.role}</p>
              {PROFILE.tagline && <p className="sheet__tagline">{PROFILE.tagline}</p>}
              {PROFILE.portfolioUrl && (
                <a
                  className="sheet__portfolio"
                  href={lang === 'vi' ? `${PROFILE.portfolioUrl}?lang=vi` : PROFILE.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Portfolio ({PROFILE.portfolioUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')})
                </a>
              )}
            </div>
            <ul className="sheet__contacts-list">
              {detailedContacts.map((c) => (
                <li key={c.key}>
                  <span className="sheet__contact-key">{t.keys[c.key]}</span>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span>{c.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </header>
        ) : (
          <header className="sheet__head">
            <h1 className="sheet__name">{name}</h1>
            <p className="sheet__role">{PROFILE.role}</p>
            <p className="sheet__contacts">
              {atsContacts.map((c, idx) => (
                <span className="sheet__contact-item" key={c.key}>
                  {idx > 0 && <span className="sheet__sep"> | </span>}
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span>{c.value}</span>
                  )}
                </span>
              ))}
            </p>
          </header>
        )}

        <Section title={t.profile}>
          <p className="sheet__prose">{PROFILE.bio.join(' ')}</p>
        </Section>

        <Section title={t.experience}>
          {EXPERIENCE.map((e) => (
            <Entry
              key={e.id}
              title={e.role}
              org={e.company}
              badge={e.note}
              period={e.period}
              link={isDetailed ? undefined : e.link}
              note={isDetailed ? undefined : e.award}
              noteHref={isDetailed ? undefined : e.awardLink}
              bullets={e.bullets}
              tech={isDetailed ? undefined : e.tech}
              techLabel={t.techStack}
              isDetailed={isDetailed}
            />
          ))}
        </Section>

        {cvProjects.length > 0 && (
          <Section title={isDetailed ? t.detailedProjects : t.projects}>
            {cvProjects.map((p) => (
              <Entry
                key={p.id}
                title={p.name}
                org={p.sub}
                period={p.period}
                link={p.link}
                note={p.award}
                noteHref={p.awardLink}
                bullets={p.bullets}
                tech={p.tech}
                techLabel={t.techStack}
                isDetailed={isDetailed}
              />
            ))}
          </Section>
        )}

        <Section title={t.skills}>
          <ul className="sheet__skills-list">
            {cvSkillGroups.map((g) => {
              const isDevops = g.key === 'devops';
              const label = isDevops ? t.devopsWorkflow : g.label;
              return (
                <li className="sheet__skill-row" key={g.key}>
                  <strong className="sheet__skill-label">{label}: </strong>
                  <span className="sheet__skill-items">{g.items.join(', ')}</span>
                  {isDevops && aiToolsGroup && (
                    <span className="sheet__skill-sub">
                      {' '}
                      ({t.aiWorkflow}: {aiToolsGroup.items.join(', ')})
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>

        <Section title={t.education}>
          <div className="sheet__meta-list">
            {EDUCATION.map((e) => (
              <div className="sheet__meta-item" key={e.id}>
                <div className="sheet__meta-head">
                  <h3 className="sheet__entry-title">{e.school}</h3>
                  <span className="sheet__period">{e.period}</span>
                </div>
                <p className="sheet__muted">
                  {e.degree}
                  {e.note ? ` (${e.note})` : ''}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section title={t.awards}>
          <div className="sheet__meta-list">
            {AWARDS.map((a) => (
              <div className="sheet__meta-item" key={a.id}>
                <div className="sheet__meta-head">
                  {a.href ? (
                    <a
                      className="sheet__entry-title"
                      href={a.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {a.title}
                    </a>
                  ) : (
                    <h3 className="sheet__entry-title">{a.title}</h3>
                  )}
                  <span className="sheet__period">{a.year}</span>
                </div>
                {a.subtitle && <p className="sheet__muted">{a.subtitle}</p>}
              </div>
            ))}
          </div>
        </Section>

        {languageGroup && (
          <Section title={t.languages}>
            <p className="sheet__muted">{languageGroup.items.join(', ')}</p>
          </Section>
        )}

        <footer className="sheet__foot">
          {name} | {PROFILE.email} | {PROFILE.phone} | GitHub
        </footer>
      </article>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="sheet__section">
      <h2 className="sheet__section-title">{title}</h2>
      {children}
    </section>
  );
}

function Entry({
  title,
  org,
  badge,
  period,
  link,
  note,
  noteHref,
  bullets,
  tech,
  techLabel,
  isDetailed,
}) {
  return (
    <div className="entry">
      <div className="entry__head">
        <h3 className="entry__title">
          {title}
          {org && <span className="entry__org">{isDetailed ? ` · ${org}` : ` | ${org}`}</span>}
          {badge && <span className="entry__badge"> ({badge})</span>}
        </h3>
        <span className="entry__period">{period}</span>
      </div>

      {(link || note) && (
        <div className="entry__submeta">
          {link && (
            <a className="entry__link" href={link} target="_blank" rel="noreferrer">
              {link.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </a>
          )}
          {note &&
            (noteHref ? (
              <a className="entry__note" href={noteHref} target="_blank" rel="noreferrer">
                {note}
              </a>
            ) : (
              <span className="entry__note">{note}</span>
            ))}
        </div>
      )}

      <ul className="entry__bullets">
        {bullets.map((b) => (
          <li key={b.slice(0, 32)}>{b}</li>
        ))}
      </ul>

      {tech && tech.length > 0 && (
        <p className="entry__tech">
          <strong className="entry__tech-label">{techLabel}: </strong>
          <span className="entry__tech-items">{tech.join(', ')}</span>
        </p>
      )}
    </div>
  );
}
