import { useActiveSection } from '../lib/hooks';
import { useI18n } from '../lib/i18n';

const RAIL_IDS = ['top', 'work', 'experience', 'skills', 'contact'];
const OBSERVED_IDS = ['top', 'work', 'experience', 'skills', 'education', 'contact'];

export default function AtlasRail() {
  const rawActive = useActiveSection(OBSERVED_IDS);
  const { t } = useI18n();
  const active = rawActive === 'education' ? 'skills' : rawActive;

  return (
    <aside className="atlas-rail" aria-label={t.navLabel}>
      <nav className="atlas-rail__nav">
        {RAIL_IDS.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            className="atlas-rail__link"
            aria-current={active === id ? 'location' : undefined}
          >
            <span className="atlas-rail__desktop">{t.rail[id]}</span>
            <span className="atlas-rail__mobile">{t.nav[id]}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
