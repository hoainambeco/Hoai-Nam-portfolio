import { useI18n } from '../lib/i18n';
import { ArrowRightIcon } from './Icons';
import Section from './Section';
import Sheet from './Sheet';

const yearsOf = (period) => period.match(/\d{4}/g) ?? [];

export default function Experience() {
  const { t, data } = useI18n();
  const principles = data.PROFILE.bio.slice(1);

  // Axis range comes from the data: oldest start year → this year.
  const startYear = Math.min(
    ...data.EXPERIENCE.map((job) => Number(yearsOf(job.period)[0])).filter(Boolean),
  );
  const range = `${startYear} → ${new Date().getFullYear()}`;

  return (
    <Section id="experience" title={t.sections.experience}>
      <div className="experience__body">
        <p className="section__intro">{t.experienceNote}</p>

        <Sheet label={t.sheets.timeline} aside={range}>
          <ol className="timeline">
            {data.EXPERIENCE.map((job) => (
              <li key={job.id} className={job.current ? 'job job--current' : 'job'}>
                <p className="job__period">{job.period}</p>

                <div className="job__main">
                  <div className="job__head">
                    <h3 className="job__company">{job.company}</h3>
                    <p className="job__role">
                      {job.role}
                      {job.note && <span className="job__note">{job.note}</span>}
                    </p>
                  </div>

                  <p className="job__summary">{job.summary}</p>

                  {job.projectId && (
                    <a className="text-link job__link" href={`#project-${job.projectId}`}>
                      <span>{t.seeArchitecture(job.projectLabel)}</span>
                      <ArrowRightIcon />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>

          {principles.length > 0 && (
            <div className="sheet__notes">
              <h3 className="sheet__notes-title">{t.sheetNotes}</h3>
              <ol className="notes" aria-label={t.sections.about}>
                {principles.map((p, i) => (
                  <li key={p.slice(0, 24)} className="notes__item">
                    <span className="notes__n" aria-hidden="true">
                      N{i + 1}
                    </span>
                    <p>{p}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </Sheet>
      </div>
    </Section>
  );
}
