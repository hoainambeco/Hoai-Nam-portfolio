import { useState } from 'react';
import { useFlowOnView } from '../lib/hooks';
import { useI18n } from '../lib/i18n';
import { ArrowMarker, Box, DiagramFigure, FlowDots } from './diagram';

const ARROW = 'sa-arrow';
const ARROW_URL = `url(#${ARROW})`;
const START = 'saFlowStart';

const COPY = {
  en: {
    svgTitle: 'SotaAgents platform architecture',
    svgDesc:
      'Control Plane (API Gateway NestJS) separates identity, guardrails, credits and audit from the Data Plane, where installed and external apps run behind signed 60s HMAC and MCP manifest boundaries.',
    controlZone: 'CONTROL PLANE · TENANT BOUNDARY',
    dataZone: 'DATA PLANE · SANDBOXED APP BACKENDS',
    edge: [
      {
        id: 'clients',
        x: 16,
        y: 44,
        w: 184,
        h: 72,
        title: 'Clients',
        sub: 'web · embed · MCP',
        detail: 'Partner portals connect via Embed SDK (60s single-use HMAC tickets) or bidirectional MCP.',
      },
      {
        id: 'llms',
        x: 736,
        y: 44,
        w: 248,
        h: 72,
        title: 'LLM providers',
        sub: 'Claude · GPT · Gemini',
        detail: 'Vercel AI SDK routes across Claude, GPT and Gemini per organization model policy.',
      },
    ],
    ingressLabel: 'MCP / REST',
    gwTitle: 'API Gateway · NestJS',
    gwSub: 'auth · guardrails · credits · audit',
    gwDetail: 'Owns prompt-injection guardrails, PII masking, RBAC, per-turn credit ledger & immutable audit.',
    tapLabel: 'signed tool calls',
    busTitle: '2-Way MCP & Manifest Bus',
    busSub: 'manifest-declared tools · HMAC 60s tickets · signed requests',
    busDetail: 'Enforces explicit actor permissions, schema validation, and per-tool credit metering.',
    apps: [
      {
        id: 'kb',
        x: 16,
        title: 'Knowledge Base',
        sub: 'Qdrant vector + full-text',
        detail: 'Hybrid vector + full-text RAG synced with Google Drive, OneDrive and SharePoint.',
      },
      {
        id: 'office',
        x: 264,
        title: 'Office',
        sub: 'docx · xlsx · pdf · pptx',
        detail: 'Generates formatted Office documents, diagrams and artifacts from chat turns.',
      },
      {
        id: 'search',
        x: 512,
        title: 'Web Search',
        sub: 'live, cited sources',
        detail: 'Screens retrieved pages through output guardrails with source attribution.',
      },
      {
        id: 'ext',
        x: 760,
        title: 'Your app / MCP',
        sub: 'own backend & release',
        external: true,
        detail: 'Third-party apps ship Staging → Production → App Store or integrate via Linear/GitHub MCP.',
      },
    ],
    mobileSteps: [
      {
        stage: 'Control',
        label: 'Clients ↔ API Gateway · NestJS ↔ LLM Providers',
        sub: '60s HMAC embed & MCP auth, guardrails, credit ledger, and AI SDK routing to Claude/GPT/Gemini',
      },
      {
        stage: 'Bus',
        highlight: true,
        label: '2-Way MCP & Manifest Bus',
        sub: 'Signed server-to-server tool calls & per-tool credit metering',
      },
      {
        stage: 'Data',
        label: 'Sandboxed App Backends',
        nodes: [
          { title: 'Knowledge Base', sub: 'Qdrant vector + full-text' },
          { title: 'Office', sub: 'docx · xlsx · pdf · pptx' },
          { title: 'Web Search', sub: 'live, cited sources' },
          { title: 'Your app / MCP', sub: 'own backend & release' },
        ],
      },
    ],
  },
  vi: {
    svgTitle: 'Kiến trúc nền tảng SotaAgents',
    svgDesc:
      'Control Plane (API Gateway NestJS) tách biệt xác thực, guardrails, credit và audit khỏi Data Plane nơi các app chạy độc lập sau ranh giới manifest và chữ ký HMAC 60s.',
    controlZone: 'CONTROL PLANE · RANH GIỚI TENANT',
    dataZone: 'DATA PLANE · BACKEND APP SANDBOX',
    edge: [
      {
        id: 'clients',
        x: 16,
        y: 44,
        w: 184,
        h: 72,
        title: 'Clients',
        sub: 'web · nhúng · MCP',
        detail: 'Cổng đối tác kết nối qua Embed SDK (ticket HMAC dùng một lần 60s) hoặc MCP hai chiều.',
      },
      {
        id: 'llms',
        x: 736,
        y: 44,
        w: 248,
        h: 72,
        title: 'Nhà cung cấp LLM',
        sub: 'Claude · GPT · Gemini',
        detail: 'Vercel AI SDK điều phối Claude, GPT và Gemini theo chính sách model của từng tổ chức.',
      },
    ],
    ingressLabel: 'MCP / REST',
    gwTitle: 'API Gateway · NestJS',
    gwSub: 'xác thực · guardrails · credit · audit',
    gwDetail: 'Nắm guardrails chống prompt injection, che PII, RBAC, sổ cái credit theo lượt và audit.',
    tapLabel: 'gọi tool có chữ ký',
    busTitle: 'MCP 2 Chiều & Manifest Bus',
    busSub: 'tool khai báo manifest · ticket HMAC 60s · request có chữ ký',
    busDetail: 'Kiểm soát quyền actor theo manifest, kiểm tra schema và tính phí credit từng tool.',
    apps: [
      {
        id: 'kb',
        x: 16,
        title: 'Knowledge Base',
        sub: 'Qdrant vector + toàn văn',
        detail: 'Hybrid RAG kết hợp vector + toàn văn, đồng bộ từ Google Drive, OneDrive và SharePoint.',
      },
      {
        id: 'office',
        x: 264,
        title: 'Office',
        sub: 'docx · xlsx · pdf · pptx',
        detail: 'Tạo file Office, sơ đồ và tài liệu trực tiếp từ hội thoại.',
      },
      {
        id: 'search',
        x: 512,
        title: 'Web Search',
        sub: 'trực tiếp, trích nguồn',
        detail: 'Lọc nội dung web qua lớp guardrails trước khi đưa vào ngữ cảnh mô hình.',
      },
      {
        id: 'ext',
        x: 760,
        title: 'App riêng / MCP',
        sub: 'backend & release riêng',
        external: true,
        detail: 'App độc lập triển khai Staging → Production → App Store hoặc nối Linear/GitHub MCP.',
      },
    ],
    mobileSteps: [
      {
        stage: 'Control',
        label: 'Clients ↔ API Gateway · NestJS ↔ LLM Providers',
        sub: 'Embed HMAC 60s & MCP, guardrails, sổ cái credit và AI SDK gọi Claude/GPT/Gemini',
      },
      {
        stage: 'Bus',
        highlight: true,
        label: 'MCP 2 Chiều & Manifest Bus',
        sub: 'Request gọi tool có chữ ký server-to-server & tính phí từng tool',
      },
      {
        stage: 'Data',
        label: 'Các backend app sandbox',
        nodes: [
          { title: 'Knowledge Base', sub: 'Qdrant vector + toàn văn' },
          { title: 'Office', sub: 'docx · xlsx · pdf · pptx' },
          { title: 'Web Search', sub: 'trực tiếp, trích nguồn' },
          { title: 'App riêng / MCP', sub: 'backend & release riêng' },
        ],
      },
    ],
  },
};

const APP = { y: 298, w: 224, h: 72 };
const BUS = { y: 184, h: 64 };
const TAP = { x: 446, y: 120 };

export default function SotaAgentsDiagram({ caption }) {
  const figureRef = useFlowOnView(START);
  const { lang } = useI18n();
  const c = COPY[lang] || COPY.en;
  const [selectedId, setSelectedId] = useState('gateway');

  const specs = {
    gateway: { title: c.gwTitle, detail: c.gwDetail },
    bus: { title: c.busTitle, detail: c.busDetail },
    ...Object.fromEntries(c.edge.map((e) => [e.id, { title: e.title, detail: e.detail }])),
    ...Object.fromEntries(c.apps.map((a) => [a.id, { title: a.title, detail: a.detail }])),
  };

  return (
    <DiagramFigure
      figureRef={figureRef}
      startId={START}
      caption={caption}
      mobileSteps={c.mobileSteps}
      selectedSpec={specs[selectedId]}
    >
      <svg viewBox="0 0 1000 392" role="img" aria-labelledby="sa-arch-title sa-arch-desc">
        <title id="sa-arch-title">{c.svgTitle}</title>
        <desc id="sa-arch-desc">{c.svgDesc}</desc>

        <defs>
          <ArrowMarker id={ARROW} />
        </defs>

        {/* Control Plane Frame */}
        <rect className="arch-zone" x="2" y="6" width="996" height="130" rx="6" />
        <text className="arch-zone-label" x="16" y="25">
          {c.controlZone}
        </text>

        {/* Data Plane Frame */}
        <rect className="arch-zone arch-zone--data" x="2" y="156" width="996" height="232" rx="6" />
        <text className="arch-zone-label" x="16" y="174">
          {c.dataZone}
        </text>

        {/* Request path */}
        {c.edge.map((box) => (
          <Box
            key={box.id}
            {...box}
            selected={selectedId === box.id}
            onSelect={() => setSelectedId(box.id)}
          />
        ))}
        <path className="arch-link" d="M201 80H254" markerStart={ARROW_URL} markerEnd={ARROW_URL} />
        {/* The gap between Clients and the gateway is ~53 units wide, so the
            two protocols are stacked above the arrow instead of one long line. */}
        <text className="arch-sub" x="227" textAnchor="middle">
          {c.ingressLabel.split(' / ').map((part, i) => (
            <tspan key={part} x="227" y={i === 0 ? 60 : 71}>
              {part}
            </tspan>
          ))}
        </text>
        <path className="arch-link" d="M636 80H735" markerStart={ARROW_URL} markerEnd={ARROW_URL} />
        <text className="arch-sub" x="685" y="70" textAnchor="middle">
          AI SDK
        </text>

        {/* Gateway */}
        <g
          className={`arch-node ${selectedId === 'gateway' ? 'arch-node--selected' : ''}`}
          role="button"
          tabIndex={-1}
          aria-pressed={selectedId === 'gateway'}
          onClick={() => setSelectedId('gateway')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedId('gateway');
            }
          }}
        >
          <rect className="arch-group" x="255" y="40" width="380" height="80" rx="6" />
          <text className="arch-title" x="275" y="71">
            {c.gwTitle}
          </text>
          <text className="arch-sub" x="275" y="93">
            {c.gwSub}
          </text>
        </g>

        {/* Bus */}
        <path
          className="arch-link"
          d={`M${TAP.x} ${TAP.y + 1}V${BUS.y - 1}`}
          markerStart={ARROW_URL}
          markerEnd={ARROW_URL}
        />
        <text className="arch-sub" x={TAP.x + 12} y="150">
          {c.tapLabel}
        </text>

        <g
          className={`arch-node ${selectedId === 'bus' ? 'arch-node--selected' : ''}`}
          role="button"
          tabIndex={-1}
          aria-pressed={selectedId === 'bus'}
          onClick={() => setSelectedId('bus')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedId('bus');
            }
          }}
        >
          <rect className="arch-bus" x="16" y={BUS.y} width="968" height={BUS.h} rx="6" />
          <line className="arch-bus-track" x1="32" y1="196" x2="968" y2="196" />
          <text className="arch-bus-title" x="32" y="220">
            {c.busTitle}
          </text>
          <text className="arch-sub" x="32" y="238">
            {c.busSub}
          </text>
        </g>

        {/* Sandboxed Apps */}
        {c.apps.map((a) => {
          const cx = a.x + APP.w / 2;
          return (
            <g key={a.id} className={a.external ? 'arch-box--ext' : undefined}>
              <path
                className="arch-link"
                d={`M${cx} ${BUS.y + BUS.h + 1}V${APP.y - 1}`}
                markerStart={ARROW_URL}
                markerEnd={ARROW_URL}
              />
              <Box
                x={a.x}
                y={APP.y}
                w={APP.w}
                h={APP.h}
                title={a.title}
                sub={a.sub}
                selected={selectedId === a.id}
                onSelect={() => setSelectedId(a.id)}
              />
            </g>
          );
        })}

        <FlowDots
          startId={START}
          tap={TAP}
          busMidY={196}
          targets={c.apps.map((a) => a.x + APP.w / 2)}
          targetY={APP.y}
        />
      </svg>
    </DiagramFigure>
  );
}
