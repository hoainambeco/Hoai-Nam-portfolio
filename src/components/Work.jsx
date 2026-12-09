import CareerVietDiagram from './CareerVietDiagram';
import { AwardIcon, ExternalIcon, GithubIcon } from './Icons';
import LlmGatewayDiagram from './LlmGatewayDiagram';
import Section from './Section';
import TagList from './TagList';
import { useI18n } from '../lib/i18n';
import SotaAgentsDiagram from './SotaAgentsDiagram';

const DIAGRAMS = {
  sotaagents: SotaAgentsDiagram,
  'llm-gateway': LlmGatewayDiagram,
  careerviet: CareerVietDiagram,
};

const FIG_NO = {
  sotaagents: 'FIG. 01',
  'llm-gateway': 'FIG. 02',
  careerviet: 'FIG. 03',
};

const GITHUB = /^https?:\/\/github\.com\//;
const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

// GitHub links show as owner/repo with the GitHub mark — the full URL wraps.
function SiteLink({ href }) {
  if (!href) return null;
  const isRepo = GITHUB.test(href);
  return (
    <a className="text-link text-link--proof" href={href} target="_blank" rel="noreferrer">
      {isRepo && <GithubIcon />}
      {isRepo ? hostOf(href).replace('github.com/', '') : hostOf(href)}
      <ExternalIcon />
    </a>
  );
}

function List({ items, className, label }) {
  return (
    <ul className={className} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Feature({ project: p }) {
  const { t } = useI18n();
  const Diagram = DIAGRAMS[p.id];
  const fig = FIG_NO[p.id];
  const headingId = `project-${p.id}`;

  return (
    <article className="feature" aria-labelledby={headingId}>
      <header className="feature__head">
        <div className="feature__title-row">
          {fig && <span className="feature__fig">{fig}</span>}
          <h3 id={headingId} className="feature__name">
            {p.name}
          </h3>
        </div>
        <p className="feature__sub">{p.sub}</p>
        <p className="feature__meta">
          {p.org && <span>{p.org}</span>}
          <span>{p.role}</span>
          <span className="feature__period">{p.period}</span>
        </p>
        <SiteLink href={p.link} />
      </header>

      <div className="feature__overview">
        <p className="feature__summary">{p.summary}</p>
        {p.metrics && (
          <dl className="feature__metrics">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {Diagram && <Diagram caption={t.captions[p.id]} />}

      <h4 className="feature__label">{t.duties}</h4>

      <div className="feature__detail">
        <List className="bullets" items={p.duties} />
        {p.features && (
          <>
            <h5 className="feature__subhead">{t.functions}</h5>
            <List className="bullets" items={p.features} />
          </>
        )}
        <h5 className="feature__subhead">{t.built}</h5>
        <List className="bullets" items={p.bullets} />
        <TagList items={p.tech} label={t.technologies} />

        {p.highlights && (
          <details className="feature__disclosure">
            <summary>{t.platformDisclosure(p.highlights.length)}</summary>
            <ul className="highlights">
              {p.highlights.map((h) => (
                <li key={h.title}>
                  <h5 className="highlights__title">{h.title}</h5>
                  <p>{h.text}</p>
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </article>
  );
}

export default function Work() {
  const { t, data } = useI18n();
  const featured = data.PROJECTS.filter((p) => p.featured);
  const others = data.PROJECTS.filter((p) => !p.featured);

  return (
    <Section id="work" title={t.sections.work}>
      {featured.map((p) => (
        <Feature key={p.id} project={p} />
      ))}

      <div className="more">
        <h3 className="more__title">{t.moreProjects}</h3>
        <ul className="more__grid">
          {others.map((p) => (
            <li key={p.id} id={`project-${p.id}`} className="project">
              <div className="project__body">
                <h4 className="project__name">{p.name}</h4>
                <p className="project__sub">{p.sub}</p>
                <p className="project__meta">
                  {p.org && <span>{p.org}</span>}
                  <span>{p.role}</span>
                  <span className="project__period">{p.period}</span>
                </p>
                <p className="project__summary">{p.summary}</p>
                {p.award && (
                  <a
                    className="project__award"
                    href={p.awardLink}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <AwardIcon />
                    {p.award}
                  </a>
                )}
                <TagList items={p.tech} label={t.technologies} />
              </div>

              <div className="project__foot">
                <details className="project__disclosure" open>
                  <summary>{t.moreDetails}</summary>
                  <h5 className="feature__subhead">{t.duties}</h5>
                  <List className="bullets" items={p.duties} />
                  <h5 className="feature__subhead">{t.functions}</h5>
                  <List className="bullets" items={p.features} />
                  <h5 className="feature__subhead">{t.built}</h5>
                  <List className="bullets" items={p.bullets} />
                </details>
                {p.link ? (
                  <SiteLink href={p.link} />
                ) : (
                  <span className="project__private">{t.privateSystemNote}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
