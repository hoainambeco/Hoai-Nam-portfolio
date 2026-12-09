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

// Each featured system is composed for what it is, not poured into one mould:
// the platform leads with its capability sheet, the open-source tool splits
// what I built from what it does, and the case file reads as a title block.
const VARIANT = {
  sotaagents: 'platform',
  'llm-gateway': 'tool',
  careerviet: 'case',
};

function Capabilities({ items, title }) {
  return (
    <ul className="highlights" aria-label={title}>
      {items.map((h) => (
        <li key={h.title}>
          <h5 className="highlights__title">{h.title}</h5>
          <p>{h.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Duties({ p }) {
  const { t } = useI18n();
  return (
    <details className="feature__disclosure">
      <summary>{t.dutiesDisclosure(p.duties.length)}</summary>
      <List className="bullets feature__disclosure-list" items={p.duties} />
    </details>
  );
}

function Feature({ project: p }) {
  const { t } = useI18n();
  const Diagram = DIAGRAMS[p.id];
  const fig = FIG_NO[p.id];
  const variant = VARIANT[p.id] ?? 'platform';
  const headingId = `project-${p.id}`;

  const title = (
    <div className="feature__title-row">
      {fig && <span className="feature__fig">{fig}</span>}
      <h3 id={headingId} className="feature__name">
        {p.name}
      </h3>
    </div>
  );

  const head =
    variant === 'case' ? (
      <header className="feature__head">
        {title}
        <p className="feature__sub">{p.sub}</p>
        <dl className="feature__cells">
          {p.org && (
            <div>
              <dt>{t.fields.org}</dt>
              <dd>{p.org}</dd>
            </div>
          )}
          <div>
            <dt>{t.fields.role}</dt>
            <dd>{p.role}</dd>
          </div>
          <div>
            <dt>{t.fields.period}</dt>
            <dd className="feature__period">{p.period}</dd>
          </div>
          {p.link && (
            <div>
              <dt>{t.fields.source}</dt>
              <dd>
                <SiteLink href={p.link} />
              </dd>
            </div>
          )}
        </dl>
      </header>
    ) : (
      <header className="feature__head">
        {title}
        <p className="feature__sub">{p.sub}</p>
        <p className="feature__meta">
          {p.org && <span>{p.org}</span>}
          <span>{p.role}</span>
          <span className="feature__period">{p.period}</span>
        </p>
        <SiteLink href={p.link} />
      </header>
    );

  return (
    <article className={`feature feature--${variant}`} aria-labelledby={headingId}>
      {head}

      <div className="feature__overview">
        <p className="feature__summary">{p.summary}</p>
      </div>

      {Diagram && <Diagram caption={t.captions[p.id]} />}

      {variant === 'platform' && (
        <div className="feature__body">
          <h4 className="feature__label">{t.built}</h4>
          <List className="bullets bullets--wide" items={p.bullets} />
          <TagList items={p.tech} label={t.technologies} />

          {p.highlights && (
            <>
              <h4 className="feature__label feature__label--rule">
                {t.platformDisclosure(p.highlights.length)}
              </h4>
              <Capabilities
                items={p.highlights}
                title={t.platformDisclosure(p.highlights.length)}
              />
            </>
          )}
          <Duties p={p} />
        </div>
      )}

      {variant === 'tool' && (
        <div className="feature__body">
          <div className="feature__split">
            <section>
              <h4 className="feature__label">{t.built}</h4>
              <List className="bullets" items={p.bullets} />
            </section>
            {p.features && (
              <section className="feature__split-aside">
                <h4 className="feature__label">{t.functionsDisclosure(p.features.length)}</h4>
                <List className="bullets" items={p.features} />
              </section>
            )}
          </div>
          <TagList items={p.tech} label={t.technologies} />
          <Duties p={p} />
        </div>
      )}

      {variant === 'case' && (
        <div className="feature__body">
          <h4 className="feature__label">{t.built}</h4>
          <List className="notecards" items={p.bullets} />
          <TagList items={p.tech} label={t.technologies} />
          <div className="feature__pair">
            <Duties p={p} />
            {p.features && (
              <details className="feature__disclosure">
                <summary>{t.functionsDisclosure(p.features.length)}</summary>
                <List className="bullets feature__disclosure-list" items={p.features} />
              </details>
            )}
          </div>
        </div>
      )}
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
                  <a className="project__award" href={p.awardLink} target="_blank" rel="noreferrer">
                    <AwardIcon />
                    {p.award}
                  </a>
                )}
                <TagList items={p.tech} label={t.technologies} />
              </div>

              <div className="project__foot">
                <details className="project__disclosure">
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
