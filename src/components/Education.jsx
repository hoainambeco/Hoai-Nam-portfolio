import { useI18n } from '../lib/i18n';
import { ExternalIcon } from './Icons';
import Section from './Section';
import Sheet from './Sheet';

export default function Education() {
  const { t, data } = useI18n();

  return (
    <Section id="education" title={t.sections.education}>
      <div className="education__sheet">
        <Sheet label={t.sheets.credentials}>
          <ul className="ledger">
            {data.EDUCATION.map((e) => (
              <li key={e.id} className="record">
                <div>
                  <h3 className="record__title">{e.school}</h3>
                  <p className="record__detail">
                    {e.degree} · {e.note}
                  </p>
                </div>
                <p className="record__period">{e.period}</p>
              </li>
            ))}
            {data.AWARDS.map((a) => (
              <li key={a.id} className="record">
                <div>
                  <h3 className="record__title">
                    {a.href ? (
                      <a href={a.href} target="_blank" rel="noreferrer">
                        {a.title}
                        <ExternalIcon />
                      </a>
                    ) : (
                      a.title
                    )}
                  </h3>
                  {a.subtitle && <p className="record__detail">{a.subtitle}</p>}
                </div>
                <p className="record__period">{a.year}</p>
              </li>
            ))}
          </ul>
        </Sheet>
      </div>
    </Section>
  );
}
