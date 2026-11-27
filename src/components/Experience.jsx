import { useI18n } from '../lib/i18n';
import { ArrowRightIcon } from './Icons';
import Section from './Section';

export default function Experience() {
  const { t, data } = useI18n();
  const principles = data.PROFILE.bio.slice(1);

  return (
    <Section id="experience" title={t.sections.experience}>
      <div className="experience__body">
        <p className="section__intro">{t.experienceNote}</p>

        {principles.length > 0 && (
          <div className="principles" aria-label={t.sections.about}>
            {principles.map((p) => (
              <p key={p.slice(0, 24)} className="principles__item">
                {p}
              </p>
            ))}
          </div>
        )}

        <ol>
          {data.EXPERIENCE.map((job) => (
            <li key={job.id} className={job.current ? 'job job--current' : 'job'}>
              <div className="job__head">
                <div>
                  <h3 className="job__company">{job.company}</h3>
                  <p className="job__role">
                    {job.role}
                    {job.note && <span className="job__note">{job.note}</span>}
                  </p>
                </div>
                <p className="job__period">{job.period}</p>
              </div>

              <p className="job__summary">{job.summary}</p>

              {job.projectId && (
                <a className="text-link job__link" href={`#project-${job.projectId}`}>
                  <span>{t.seeArchitecture(job.projectLabel)}</span>
                  <ArrowRightIcon />
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
