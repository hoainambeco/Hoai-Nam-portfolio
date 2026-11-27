import { useState } from 'react';
import { useFlowOnView } from '../lib/hooks';
import { useI18n } from '../lib/i18n';
import { ArrowMarker, Box, DiagramFigure, FlowDots } from './diagram';

const ARROW = 'cv-arrow';
const CDC_ARROW = 'cv-cdc-arrow';
const ARROW_URL = `url(#${ARROW})`;
const CDC_URL = `url(#${CDC_ARROW})`;
const START = 'cvFlowStart';

const COPY = {
  en: {
    svgTitle: 'CareerViet architecture after the migration',
    svgDesc:
      'Strangler-fig migration from legacy PHP monolith into Kong Gateway routing 12+ NestJS microservices backed by Redis Cluster (~40% read offload) and Kafka Saga + CDC syncing PostgreSQL, MongoDB, Oracle PL/SQL and Elasticsearch (~35% faster p95).',
    legacyTag: 'STRANGLER MIGRATION · REPLACED PHP MONOLITH',
    edge: [
      {
        id: 'clients',
        x: 1,
        y: 44,
        w: 146,
        h: 72,
        title: 'Clients',
        sub: '5M+ candidates',
        detail: 'Serves 5M+ candidates, 25K+ enterprise employers, and 2M+ annual job listings.',
      },
      {
        id: 'kong',
        x: 196,
        y: 44,
        w: 184,
        h: 72,
        title: 'Kong Gateway',
        sub: 'routing & rate-limit',
        detail: 'Centralized routing and rate-limiting policies shielding extracted NestJS services.',
      },
      {
        id: 'redis',
        x: 804,
        y: 44,
        w: 195,
        h: 72,
        title: 'Redis Cluster',
        sub: '~40% DB read offload',
        detail: 'High-availability Redis Cluster offloading ~40% of repetitive reads from primary databases.',
      },
    ],
    cacheLabel: 'cache',
    svcTitle: '12+ NestJS services',
    svcSub: 'replaced PHP monolith',
    svcDetail: 'Domain-isolated NestJS services with independent CI/CD deployability.',
    tapLabel: 'Saga events',
    syncLabel: 'CDC sync',
    busTitle: 'Kafka event bus (Saga + CDC)',
    busSub: 'eventual consistency across 3 DBs without cross-DB locks',
    busDetail: 'Choreography/Saga workflows + Change Data Capture keeping search & relational stores consistent.',
    stores: [
      {
        id: 'pg',
        x: 1,
        title: 'PostgreSQL',
        sub: 'relational core',
        detail: 'Primary relational store participating in distributed Kafka Saga transactions.',
      },
      {
        id: 'mongo',
        x: 260,
        title: 'MongoDB',
        sub: 'document store',
        detail: 'Candidate profile documents and asynchronous workflow state.',
      },
      {
        id: 'oracle',
        x: 519,
        title: 'Oracle PL/SQL',
        sub: 'legacy interop',
        detail: 'Synchronized with new NestJS domains during incremental monolith extraction.',
      },
      {
        id: 'es',
        x: 779,
        title: 'Elasticsearch',
        sub: 'replaced Solr · -35% p95',
        accent: true,
        detail: 'Replaced Apache Solr with real-time CDC index sync, cutting job-search p95 latency by ~35%.',
      },
    ],
    mobileSteps: [
      {
        stage: 'Ingress',
        label: 'Clients → Kong Gateway (Strangler-Fig)',
        sub: '5M+ candidates & 25K+ employers; centralized rate-limiting & routing off legacy PHP monolith',
      },
      {
        stage: 'Services',
        label: '12+ NestJS services + Redis Cluster',
        sub: 'Domain-isolated microservices; ~40% primary DB read offload via Redis Cluster',
      },
      {
        stage: 'Events',
        highlight: true,
        label: 'Kafka event bus (Saga + CDC)',
        sub: 'Eventual consistency across heterogeneous DBs without distributed locks',
      },
      {
        stage: 'Stores',
        label: 'Polyglot storage & search',
        nodes: [
          { title: 'PostgreSQL', sub: 'relational core' },
          { title: 'MongoDB', sub: 'document store' },
          { title: 'Oracle PL/SQL', sub: 'legacy interop' },
          { title: 'Elasticsearch', sub: 'replaced Solr · ~35% faster p95' },
        ],
      },
    ],
  },
  vi: {
    svgTitle: 'Kiến trúc CareerViet sau khi chuyển đổi microservices',
    svgDesc:
      'Chuyển đổi Strangler-Fig từ PHP monolith sang Kong Gateway điều hướng 12+ NestJS services, Redis Cluster giảm ~40% tải đọc DB và Kafka Saga + CDC đồng bộ Elasticsearch nhanh hơn ~35% p95.',
    legacyTag: 'STRANGLER MIGRATION · THAY THẾ PHP MONOLITH',
    edge: [
      {
        id: 'clients',
        x: 1,
        y: 44,
        w: 146,
        h: 72,
        title: 'Clients',
        sub: '5M+ ứng viên',
        detail: 'Phục vụ hơn 5 triệu ứng viên, 25 nghìn doanh nghiệp và 2 triệu lượt tuyển dụng/năm.',
      },
      {
        id: 'kong',
        x: 196,
        y: 44,
        w: 184,
        h: 72,
        title: 'Kong Gateway',
        sub: 'điều hướng & rate-limit',
        detail: 'Định tuyến và giới hạn lưu lượng tập trung cho toàn bộ microservice tách từ monolith.',
      },
      {
        id: 'redis',
        x: 804,
        y: 44,
        w: 195,
        h: 72,
        title: 'Redis Cluster',
        sub: 'giảm ~40% tải đọc DB',
        detail: 'Redis Cluster sẵn sàng cao gánh ~40% truy vấn đọc lặp lại khỏi cơ sở dữ liệu chính.',
      },
    ],
    cacheLabel: 'cache',
    svcTitle: '12+ NestJS services',
    svcSub: 'tách từ PHP monolith',
    svcDetail: 'Các microservice độc lập theo domain, triển khai CI/CD riêng biệt.',
    tapLabel: 'sự kiện Saga',
    syncLabel: 'đồng bộ CDC',
    busTitle: 'Kafka event bus (Saga + CDC)',
    busSub: 'nhất quán dữ liệu liên 3 DB không cần khóa chéo',
    busDetail: 'Điều phối Saga + CDC giữ dữ liệu nhất quán theo thời gian thực giữa các DB và công cụ tìm kiếm.',
    stores: [
      {
        id: 'pg',
        x: 1,
        title: 'PostgreSQL',
        sub: 'dữ liệu quan hệ',
        detail: 'Cơ sở dữ liệu quan hệ chính tham gia các luồng giao dịch Kafka Saga.',
      },
      {
        id: 'mongo',
        x: 260,
        title: 'MongoDB',
        sub: 'dữ liệu tài liệu',
        detail: 'Lưu trữ hồ sơ ứng viên và trạng thái luồng bất đồng bộ.',
      },
      {
        id: 'oracle',
        x: 519,
        title: 'Oracle PL/SQL',
        sub: 'tương tác hệ cũ',
        detail: 'Đồng bộ hai chiều với hệ thống nghiệp vụ cũ trong giai đoạn chuyển đổi.',
      },
      {
        id: 'es',
        x: 779,
        title: 'Elasticsearch',
        sub: 'thay Solr · -35% p95',
        accent: true,
        detail: 'Thay thế Apache Solr bằng đồng bộ CDC thời gian thực, giảm ~35% độ trễ p95 tìm việc.',
      },
    ],
    mobileSteps: [
      {
        stage: 'Đầu vào',
        label: 'Clients → Kong Gateway (Strangler-Fig)',
        sub: '5M+ ứng viên & 25K+ doanh nghiệp; định tuyến & giới hạn lưu lượng tập trung',
      },
      {
        stage: 'Services',
        label: '12+ NestJS services + Redis Cluster',
        sub: 'Thay thế PHP monolith; giảm ~40% tải đọc DB chính nhờ Redis Cluster',
      },
      {
        stage: 'Sự kiện',
        highlight: true,
        label: 'Kafka event bus (Saga + CDC)',
        sub: 'Đảm bảo nhất quán dữ liệu liên DB không cần khoá chéo',
      },
      {
        stage: 'Lưu trữ',
        label: 'Cơ sở dữ liệu & tìm kiếm',
        nodes: [
          { title: 'PostgreSQL', sub: 'dữ liệu quan hệ' },
          { title: 'MongoDB', sub: 'dữ liệu tài liệu' },
          { title: 'Oracle PL/SQL', sub: 'tương tác hệ cũ' },
          { title: 'Elasticsearch', sub: 'thay Solr · nhanh hơn ~35% p95' },
        ],
      },
    ],
  },
};

const STORE = { y: 292, w: 220, h: 72 };
const BUS = { y: 174, h: 66 };
const TAP = { x: 590, y: 120 };

export default function CareerVietDiagram({ caption }) {
  const figureRef = useFlowOnView(START);
  const { lang } = useI18n();
  const c = COPY[lang] || COPY.en;
  const [selectedId, setSelectedId] = useState('es');

  const specs = {
    services: { title: c.svcTitle, detail: c.svcDetail },
    bus: { title: c.busTitle, detail: c.busDetail },
    ...Object.fromEntries(c.edge.map((e) => [e.id, { title: e.title, detail: e.detail }])),
    ...Object.fromEntries(c.stores.map((s) => [s.id, { title: s.title, detail: s.detail }])),
  };

  return (
    <DiagramFigure
      figureRef={figureRef}
      startId={START}
      caption={caption}
      mobileSteps={c.mobileSteps}
      selectedSpec={specs[selectedId]}
    >
      <svg viewBox="0 0 1000 370" role="img" aria-labelledby="cv-arch-title cv-arch-desc">
        <title id="cv-arch-title">{c.svgTitle}</title>
        <desc id="cv-arch-desc">{c.svgDesc}</desc>

        <defs>
          <ArrowMarker id={ARROW} />
          <ArrowMarker id={CDC_ARROW} className="arch-head arch-head--copper" />
        </defs>

        <text className="arch-zone-label" x="435" y="18">
          {c.legacyTag}
        </text>

        {c.edge.map((box) => (
          <Box
            key={box.id}
            {...box}
            selected={selectedId === box.id}
            onSelect={() => setSelectedId(box.id)}
          />
        ))}
        <path className="arch-link" d="M147 80H195" markerEnd={ARROW_URL} />
        <path className="arch-link" d="M380 80H434" markerEnd={ARROW_URL} />
        <path className="arch-link" d="M742 80H803" markerStart={ARROW_URL} markerEnd={ARROW_URL} />
        <text className="arch-sub" x="772" y="70" textAnchor="middle">
          {c.cacheLabel}
        </text>

        <g
          className={`arch-node ${selectedId === 'services' ? 'arch-node--selected' : ''}`}
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'services'}
          onClick={() => setSelectedId('services')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedId('services');
            }
          }}
        >
          <rect className="arch-tile" x="451" y="24" width="274" height="80" rx="6" />
          <rect className="arch-tile" x="443" y="32" width="290" height="80" rx="6" />
          <rect className="arch-group" x="435" y="40" width="306" height="80" rx="6" />
          <text className="arch-title" x="455" y="71">
            {c.svcTitle}
          </text>
          <text className="arch-sub" x="455" y="93">
            {c.svcSub}
          </text>
        </g>

        <path
          className="arch-link"
          d={`M${TAP.x} ${TAP.y + 1}V${BUS.y - 1}`}
          markerStart={ARROW_URL}
          markerEnd={ARROW_URL}
        />
        <text className="arch-sub" x={TAP.x + 12} y="154">
          {c.tapLabel}
        </text>

        <g
          className={`arch-node ${selectedId === 'bus' ? 'arch-node--selected' : ''}`}
          role="button"
          tabIndex={0}
          aria-pressed={selectedId === 'bus'}
          onClick={() => setSelectedId('bus')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedId('bus');
            }
          }}
        >
          <rect className="arch-bus" x="1" y={BUS.y} width="998" height={BUS.h} rx="6" />
          <line className="arch-bus-track" x1="20" y1="186" x2="980" y2="186" />
          <text className="arch-bus-title" x="20" y="211">
            {c.busTitle}
          </text>
          <text className="arch-sub" x="20" y="230">
            {c.busSub}
          </text>
        </g>

        {c.stores.map((s) => {
          const cx = s.x + STORE.w / 2;
          const isEs = s.id === 'es';
          return (
            <g key={s.id} className={s.accent ? 'arch-box--accent' : undefined}>
              <path
                className={isEs ? 'arch-link arch-link--hot' : 'arch-link'}
                d={`M${cx} ${BUS.y + BUS.h + 1}V${STORE.y - 1}`}
                markerEnd={isEs ? CDC_URL : ARROW_URL}
              />
              {isEs && (
                <text className="arch-failover-label" x={cx + 46} y="270" textAnchor="middle">
                  {c.syncLabel}
                </text>
              )}
              <Box
                x={s.x}
                y={STORE.y}
                w={STORE.w}
                h={STORE.h}
                title={s.title}
                sub={s.sub}
                selected={selectedId === s.id}
                onSelect={() => setSelectedId(s.id)}
              />
            </g>
          );
        })}

        <FlowDots
          startId={START}
          tap={TAP}
          busMidY={186}
          targets={c.stores.map((s) => s.x + STORE.w / 2)}
          targetY={STORE.y}
        />
      </svg>
    </DiagramFigure>
  );
}
