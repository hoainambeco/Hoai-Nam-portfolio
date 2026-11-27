import { useState } from 'react';
import { useI18n } from '../lib/i18n';
import { ArrowRightIcon } from './Icons';

const PLATES = {
  en: {
    sotaagents: {
      nodes: [
        {
          id: 'client',
          x: 16,
          y: 102,
          w: 132,
          h: 64,
          title: 'Client & Embed',
          sub: 'Web · 60s HMAC',
          spec: 'Embed SDK authenticates partner portals with single-use 60s HMAC-SHA256 tickets.',
        },
        {
          id: 'gateway',
          x: 190,
          y: 102,
          w: 146,
          h: 64,
          title: 'NestJS Gateway',
          sub: 'Control Plane',
          spec: 'Owns tenant RBAC, prompt-injection guardrails, per-turn credit ledger, and immutable audit.',
        },
        {
          id: 'mcp',
          x: 378,
          y: 102,
          w: 132,
          h: 64,
          title: '2-Way MCP Bus',
          sub: 'Signed Manifests',
          spec: 'Bridges inbound external agents and outbound sandboxed app tool calls over MCP.',
          accent: true,
        },
        {
          id: 'rag',
          x: 556,
          y: 22,
          w: 152,
          h: 50,
          title: 'Qdrant Hybrid RAG',
          sub: 'Vector + Full-text',
          spec: 'Multi-tenant vector + keyword retrieval synced with Drive, OneDrive & SharePoint.',
        },
        {
          id: 'ledger',
          x: 556,
          y: 84,
          w: 152,
          h: 50,
          title: 'Credit Ledger',
          sub: 'MongoDB · BullMQ',
          spec: 'Per-turn model attribution, historical backfills & CSV financial reconciliation.',
        },
        {
          id: 'apps',
          x: 556,
          y: 146,
          w: 152,
          h: 50,
          title: 'Sandbox Apps',
          sub: 'Office · Search',
          spec: 'Manifest-gated app backends generating docx/xlsx/pdf/pptx & live cited search.',
        },
        {
          id: 'ext',
          x: 556,
          y: 208,
          w: 152,
          h: 50,
          title: 'External MCP',
          sub: 'Linear · GitHub',
          spec: 'Plugs workspace agents into Linear, Notion, Slack and GitHub over MCP.',
        },
      ],
      edges: [
        'M148 134H188',
        'M336 134H376',
        'M510 134H532V47H554',
        'M532 109H554',
        'M532 171H554',
        'M532 171V233H554',
      ],
    },
    'llm-gateway': {
      nodes: [
        {
          id: 'sdk',
          x: 16,
          y: 102,
          w: 132,
          h: 64,
          title: 'Unified SDKs',
          sub: 'OpenAI · Claude',
          spec: 'Accepts OpenAI-, Anthropic-, and Gemini-compatible payloads on a single self-hosted endpoint.',
        },
        {
          id: 'cache',
          x: 190,
          y: 102,
          w: 146,
          h: 64,
          title: 'RBAC & Router',
          sub: '<1ms RAM · SQLite',
          spec: 'Validates hashed RBAC keys in sub-millisecond memory and matches regex model routes.',
        },
        {
          id: 'pool',
          x: 378,
          y: 102,
          w: 132,
          h: 64,
          title: 'Credential Pool',
          sub: '429 Failover',
          spec: 'Round-robin, sticky & cache-first rotation with OAuth refresh and automatic 429 cooldown.',
          accent: true,
        },
        {
          id: 'openai',
          x: 556,
          y: 22,
          w: 152,
          h: 50,
          title: 'OpenAI',
          sub: 'GPT & Reasoning',
          spec: 'Upstream pool with thought-signature recovery and 429 cooldown fallback.',
        },
        {
          id: 'claude',
          x: 556,
          y: 84,
          w: 152,
          h: 50,
          title: 'Anthropic Claude',
          sub: 'Messages · Tools',
          spec: 'Cross-provider failover target preserving tool-use and streaming contracts.',
        },
        {
          id: 'gemini',
          x: 556,
          y: 146,
          w: 152,
          h: 50,
          title: 'Google Gemini',
          sub: 'Native & Mapped',
          spec: 'Supports native Gemini schema and mapped OpenAI/Anthropic compatibility.',
        },
        {
          id: 'copilot',
          x: 556,
          y: 208,
          w: 152,
          h: 50,
          title: 'GitHub Copilot',
          sub: 'OAuth Rotation',
          spec: 'Automated OAuth token renewal and quota telemetry in live React/Vite console.',
        },
      ],
      edges: [
        'M148 134H188',
        'M336 134H376',
        'M510 134H532V47H554',
        'M532 109H554',
        'M532 171H554',
        'M532 171V233H554',
      ],
    },
    careerviet: {
      nodes: [
        {
          id: 'kong',
          x: 16,
          y: 102,
          w: 132,
          h: 64,
          title: 'Kong Gateway',
          sub: '5M+ Candidates',
          spec: 'Centralized rate-limiting and strangler-fig routing off the legacy PHP monolith.',
        },
        {
          id: 'nestjs',
          x: 190,
          y: 102,
          w: 146,
          h: 64,
          title: '12+ NestJS Svcs',
          sub: 'Redis ~40% Offload',
          spec: 'Domain-isolated microservices backed by HA Redis Cluster offloading ~40% primary reads.',
        },
        {
          id: 'kafka',
          x: 378,
          y: 102,
          w: 132,
          h: 64,
          title: 'Kafka Saga Bus',
          sub: 'No Cross-DB Locks',
          spec: 'Coordinates distributed transactions across 3 heterogeneous DBs with eventual consistency.',
          accent: true,
        },
        {
          id: 'es',
          x: 556,
          y: 22,
          w: 152,
          h: 50,
          title: 'Elasticsearch',
          sub: '~35% Faster p95',
          spec: 'Replaced Apache Solr with real-time CDC index sync across 2M+ job listings.',
        },
        {
          id: 'pg',
          x: 556,
          y: 84,
          w: 152,
          h: 50,
          title: 'PostgreSQL',
          sub: 'Relational Core',
          spec: 'Transactional recruitment core participating in Kafka Saga workflows.',
        },
        {
          id: 'mongo',
          x: 556,
          y: 146,
          w: 152,
          h: 50,
          title: 'MongoDB',
          sub: 'Profiles & Logs',
          spec: 'High-volume candidate profile documents and event projections.',
        },
        {
          id: 'oracle',
          x: 556,
          y: 208,
          w: 152,
          h: 50,
          title: 'Oracle PL/SQL',
          sub: 'Legacy Interop',
          spec: 'Synchronized legacy enterprise records via CDC without blocking writes.',
        },
      ],
      edges: [
        'M148 134H188',
        'M336 134H376',
        'M510 134H532V47H554',
        'M532 109H554',
        'M532 171H554',
        'M532 171V233H554',
      ],
    },
  },
  vi: {
    sotaagents: {
      nodes: [
        {
          id: 'client',
          x: 16,
          y: 102,
          w: 132,
          h: 64,
          title: 'Client & Embed',
          sub: 'Web · HMAC 60s',
          spec: 'Embed SDK xác thực cổng đối tác bằng ticket HMAC-SHA256 dùng một lần hiệu lực 60 giây.',
        },
        {
          id: 'gateway',
          x: 190,
          y: 102,
          w: 146,
          h: 64,
          title: 'NestJS Gateway',
          sub: 'Control Plane',
          spec: 'Quản lý RBAC theo tenant, guardrails chống prompt injection, sổ cái credit & audit bất biến.',
        },
        {
          id: 'mcp',
          x: 378,
          y: 102,
          w: 132,
          h: 64,
          title: 'MCP Bus 2 Chiều',
          sub: 'Manifest có ký',
          spec: 'Kết nối agent ngoài gọi vào và app sandbox gọi ra qua giao thức MCP chuẩn hóa.',
          accent: true,
        },
        {
          id: 'rag',
          x: 556,
          y: 22,
          w: 152,
          h: 50,
          title: 'Qdrant Hybrid RAG',
          sub: 'Vector + Toàn văn',
          spec: 'Tìm kiếm kết hợp vector + từ khóa theo tenant, đồng bộ Drive, OneDrive & SharePoint.',
        },
        {
          id: 'ledger',
          x: 556,
          y: 84,
          w: 152,
          h: 50,
          title: 'Sổ cái Credit',
          sub: 'MongoDB · BullMQ',
          spec: 'Ghi nhận chi phí theo từng lượt & model, backfill dữ liệu và xuất CSV đối soát.',
        },
        {
          id: 'apps',
          x: 556,
          y: 146,
          w: 152,
          h: 50,
          title: 'Sandbox Apps',
          sub: 'Office · Search',
          spec: 'Backend app độc lập cấp quyền qua manifest để tạo docx/xlsx/pdf/pptx & tìm kiếm trích nguồn.',
        },
        {
          id: 'ext',
          x: 556,
          y: 208,
          w: 152,
          h: 50,
          title: 'External MCP',
          sub: 'Linear · GitHub',
          spec: 'Kết nối agent trực tiếp tới Linear, Notion, Slack và GitHub qua MCP.',
        },
      ],
      edges: [
        'M148 134H188',
        'M336 134H376',
        'M510 134H532V47H554',
        'M532 109H554',
        'M532 171H554',
        'M532 171V233H554',
      ],
    },
    'llm-gateway': {
      nodes: [
        {
          id: 'sdk',
          x: 16,
          y: 102,
          w: 132,
          h: 64,
          title: 'Unified SDKs',
          sub: 'OpenAI · Claude',
          spec: 'Nhận payload chuẩn OpenAI, Anthropic và Gemini qua một endpoint self-hosted duy nhất.',
        },
        {
          id: 'cache',
          x: 190,
          y: 102,
          w: 146,
          h: 64,
          title: 'RBAC & Router',
          sub: 'RAM <1ms · SQLite',
          spec: 'Xác thực RBAC key hash trên RAM dưới 1ms và định tuyến model theo quy tắc regex.',
        },
        {
          id: 'pool',
          x: 378,
          y: 102,
          w: 132,
          h: 64,
          title: 'Credential Pool',
          sub: 'Failover 429',
          spec: 'Xoay vòng round-robin, sticky, cache-first kèm tự làm mới OAuth và cooldown khi gặp 429.',
          accent: true,
        },
        {
          id: 'openai',
          x: 556,
          y: 22,
          w: 152,
          h: 50,
          title: 'OpenAI',
          sub: 'GPT & Suy luận',
          spec: 'Pool upstream kèm khôi phục thought-signature và tự failover khi chạm ngưỡng 429.',
        },
        {
          id: 'claude',
          x: 556,
          y: 84,
          w: 152,
          h: 50,
          title: 'Anthropic Claude',
          sub: 'Messages · Tools',
          spec: 'Mục tiêu chuyển mạch dự phòng chéo nhà cung cấp vẫn giữ nguyên tool-use & streaming.',
        },
        {
          id: 'gemini',
          x: 556,
          y: 146,
          w: 152,
          h: 50,
          title: 'Google Gemini',
          sub: 'Chuẩn gốc & Ánh xạ',
          spec: 'Hỗ trợ cả schema Gemini gốc lẫn ánh xạ tương thích OpenAI/Anthropic.',
        },
        {
          id: 'copilot',
          x: 556,
          y: 208,
          w: 152,
          h: 50,
          title: 'GitHub Copilot',
          sub: 'Xoay vòng OAuth',
          spec: 'Tự động làm mới OAuth token và theo dõi quota trực tiếp trên React/Vite console.',
        },
      ],
      edges: [
        'M148 134H188',
        'M336 134H376',
        'M510 134H532V47H554',
        'M532 109H554',
        'M532 171H554',
        'M532 171V233H554',
      ],
    },
    careerviet: {
      nodes: [
        {
          id: 'kong',
          x: 16,
          y: 102,
          w: 132,
          h: 64,
          title: 'Kong Gateway',
          sub: '5M+ Ứng viên',
          spec: 'Giới hạn lưu lượng tập trung và định tuyến tách dần hệ thống từ PHP monolith cũ.',
        },
        {
          id: 'nestjs',
          x: 190,
          y: 102,
          w: 146,
          h: 64,
          title: '12+ NestJS Svcs',
          sub: 'Redis giảm ~40%',
          spec: 'Microservices tách theo domain kết hợp Redis Cluster giảm ~40% tải đọc DB chính.',
        },
        {
          id: 'kafka',
          x: 378,
          y: 102,
          w: 132,
          h: 64,
          title: 'Kafka Saga Bus',
          sub: 'Không khóa chéo',
          spec: 'Điều phối giao dịch phân tán qua 3 cơ sở dữ liệu khác loại với nhất quán cuối.',
          accent: true,
        },
        {
          id: 'es',
          x: 556,
          y: 22,
          w: 152,
          h: 50,
          title: 'Elasticsearch',
          sub: 'Nhanh hơn ~35% p95',
          spec: 'Thay thế Apache Solr bằng đồng bộ CDC thời gian thực cho hơn 2 triệu tin tuyển dụng.',
        },
        {
          id: 'pg',
          x: 556,
          y: 84,
          w: 152,
          h: 50,
          title: 'PostgreSQL',
          sub: 'Dữ liệu lõi',
          spec: 'Cơ sở dữ liệu nghiệp vụ tuyển dụng tham gia các luồng Kafka Saga.',
        },
        {
          id: 'mongo',
          x: 556,
          y: 146,
          w: 152,
          h: 50,
          title: 'MongoDB',
          sub: 'Hồ sơ & Nhật ký',
          spec: 'Lưu trữ lượng lớn hồ sơ ứng viên phi cấu trúc và event projection.',
        },
        {
          id: 'oracle',
          x: 556,
          y: 208,
          w: 152,
          h: 50,
          title: 'Oracle PL/SQL',
          sub: 'Tương tác hệ cũ',
          spec: 'Đồng bộ dữ liệu doanh nghiệp cũ qua CDC mà không gây khóa giao dịch ghi.',
        },
      ],
      edges: [
        'M148 134H188',
        'M336 134H376',
        'M510 134H532V47H554',
        'M532 109H554',
        'M532 171H554',
        'M532 171V233H554',
      ],
    },
  },
};

export default function AtlasPlateShowcase() {
  const { lang, t, data } = useI18n();
  const [activeId, setActiveId] = useState('sotaagents');
  const [selectedNodeId, setSelectedNodeId] = useState('mcp');

  const tabs = t.atlasPlate.tabs;
  const activeTab = tabs.find((tab) => tab.id === activeId) || tabs[0];
  const project = data.PROJECTS.find((p) => p.id === activeId) || data.PROJECTS[0];
  const plate = (PLATES[lang] || PLATES.en)[activeId] || PLATES.en.sotaagents;
  const activeNode = plate.nodes.find((n) => n.id === selectedNodeId) || plate.nodes[2];

  const selectPlate = (id) => {
    setActiveId(id);
    const defaultNode = (PLATES[lang] || PLATES.en)[id]?.nodes[2]?.id;
    if (defaultNode) setSelectedNodeId(defaultNode);
  };

  return (
    <section className="plate" aria-label={t.atlasPlate.eyebrow}>
      <span className="plate__corner plate__corner--tl" aria-hidden="true" />
      <span className="plate__corner plate__corner--tr" aria-hidden="true" />
      <span className="plate__corner plate__corner--bl" aria-hidden="true" />
      <span className="plate__corner plate__corner--br" aria-hidden="true" />

      <div className="plate__head">
        <span className="plate__fig">{activeTab.label}</span>
        <a className="plate__jump" href={`#project-${project.id}`}>
          <span>{t.atlasPlate.jumpToDeepDive}</span>
          <ArrowRightIcon />
        </a>
      </div>

      <div className="plate__body">
        <div className="plate__canvas">
          <svg
            viewBox="0 0 724 276"
            className="plate__svg"
            role="img"
            aria-label={activeTab.label}
          >
            <defs>
              <marker
                id="atlas-mini-arrow"
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path className="plate__arrow-head" d="M1 1.2 7 4 1 6.8Z" />
              </marker>
              <marker
                id="atlas-mini-copper"
                viewBox="0 0 8 8"
                refX="7"
                refY="4"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path className="plate__arrow-head plate__arrow-head--copper" d="M1 1.2 7 4 1 6.8Z" />
              </marker>
            </defs>

            {plate.edges.map((d, idx) => {
              const isBranch = idx >= 2;
              return (
                <path
                  key={d}
                  className={isBranch ? 'plate__edge plate__edge--copper' : 'plate__edge'}
                  d={d}
                  markerEnd={isBranch ? 'url(#atlas-mini-copper)' : 'url(#atlas-mini-arrow)'}
                />
              );
            })}

            {plate.nodes.map((node) => {
              const isSelected = activeNode.id === node.id;
              return (
                <g
                  key={node.id}
                  className={[
                    'plate__node',
                    node.accent ? 'plate__node--accent' : '',
                    isSelected ? 'plate__node--selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedNodeId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedNodeId(node.id);
                    }
                  }}
                >
                  <rect className="plate__node-rect" x={node.x} y={node.y} width={node.w} height={node.h} rx="3" />
                  <rect className="plate__node-cap" x={node.x} y={node.y} width={node.w} height="3.5" rx="1" />
                  <text className="plate__node-title" x={node.x + 11} y={node.y + 25}>
                    {node.title}
                  </text>
                  <text className="plate__node-sub" x={node.x + 11} y={node.y + 43}>
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="plate__mobile-nodes" role="group" aria-label={t.atlasPlate.hint}>
            {plate.nodes.map((node) => {
              const isSelected = activeNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  className={[
                    'plate__mobile-node',
                    node.accent ? 'plate__mobile-node--accent' : '',
                    isSelected ? 'plate__mobile-node--selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedNodeId(node.id)}
                >
                  <span className="plate__mobile-node-title">{node.title}</span>
                  <span className="plate__mobile-node-sub">{node.sub}</span>
                </button>
              );
            })}
          </div>

          <div className="plate__inspector" role="status" aria-live="polite">
            <span className="plate__inspector-tag">
              {t.atlasPlate.inspecting} · {activeNode.title}
            </span>
            <p className="plate__inspector-text">{activeNode.spec}</p>
          </div>
        </div>

        {project.metrics && (
          <dl className="plate__metrics">
            {project.metrics.map((m) => (
              <div key={m.label} className="plate__metric">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="plate__tabs" role="tablist" aria-label={t.atlasPlate.eyebrow}>
        {tabs.map((tab) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className="plate__tab"
              onClick={() => selectPlate(tab.id)}
            >
              <span className="plate__tab-fig">{tab.fig}</span>
              <span className="plate__tab-name">{tab.short}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
