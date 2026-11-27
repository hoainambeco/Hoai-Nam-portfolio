import { useI18n } from '../lib/i18n';
import Section from './Section';
import TagList from './TagList';

export default function Skills() {
  const { t, data } = useI18n();
  const coreGroups = data.SKILL_GROUPS.filter((g) => g.key !== 'languages');
  const langGroup = data.SKILL_GROUPS.find((g) => g.key === 'languages');

  return (
    <Section id="skills" title={t.sections.skills}>
      <div className="skills__wrap">
        <div className="skills__grid">
          {coreGroups.map((group) => (
            <div key={group.key} className="skill-group">
              <h3 className="skill-group__label">{group.label}</h3>
              {group.summary && <p className="skill-group__summary">{group.summary}</p>}
              <TagList items={group.items} label={group.label} />
            </div>
          ))}
        </div>

        {langGroup && (
          <div className="skill-lang">
            <h3 className="skill-group__label">{langGroup.label}</h3>
            <p className="skill-lang__text">{langGroup.items.join(' · ')}</p>
          </div>
        )}
      </div>
    </Section>
  );
}
