import { useState } from 'react';
import { useFlowOnView } from '../lib/hooks';
import { useI18n } from '../lib/i18n';
import { ArrowMarker, Box, DiagramFigure, FlowDots } from './diagram';

const ARROW = 'lg-arrow';
const FAIL_ARROW = 'lg-fail-arrow';
const ARROW_URL = `url(#${ARROW})`;
const FAIL_URL = `url(#${FAIL_ARROW})`;
const START = 'lgFlowStart';

const COPY = {
  en: {
    svgTitle: 'LLM Gateway Proxy architecture',
    svgDesc:
      'Client SDKs send OpenAI-, Anthropic- or Gemini-compatible requests to the NestJS + Fastify gateway, backed by sub-millisecond in-memory RBAC key and quota state on SQLite, rotating across OpenAI, Anthropic Claude, Google Gemini and GitHub Copilot with automated 429 failover.',
    edge: [
      {
        id: 'sdks',
        x: 1,
        y: 44,
        w: 224,
        h: 72,
        title: 'Client SDKs',
        sub: 'OpenAI · Claude · Gemini',
        detail: 'Exposes unified OpenAI-, Anthropic-, and Gemini-compatible APIs with dynamic model discovery.',
      },
      {
        id: 'sqlite',
        x: 761,
        y: 44,
        w: 238,
        h: 72,
        title: 'SQLite + RAM',
        sub: '<1ms key & quota cache',
        detail: 'Hashed RBAC key validation in <1ms memory with boot-time TypeORM migrations.',
      },
    ],
    cacheLabel: 'state',
    gwTitle: 'LLM Gateway · NestJS + Fastify',
    gwSub: 'RBAC keys · regex router · live console',
    gwDetail: 'Regex model routing, thought-signature recovery for reasoning models, and embedded live telemetry console.',
    tapLabel: 'route & retry',
    failoverLabel: '429 failover chain →',
    failoverActiveBadge: '429 → FAILOVER',
    busTitle: 'Credential pool & router',
    busSub: 'round-robin · sticky · OAuth refresh · 429 cooldown',
    busDetail: 'Tracks upstream quota state, refreshes OAuth tokens automatically, and triggers instant cross-provider fallback on 429.',
    upstreams: [
      {
        id: 'openai',
        x: 1,
        title: 'OpenAI',
        sub: 'GPT & reasoning models',
        failSub: '429 Cooldown · skipped',
        detail: 'Primary upstream pool; placed into timed cooldown automatically on HTTP 429 rate-limit.',
      },
      {
        id: 'claude',
        x: 260,
        title: 'Anthropic Claude',
        sub: 'Messages & tool use',
        failSub: '200 OK · Failover target',
        detail: 'Receives automatic failover traffic with mapped tool-use and streaming response framing.',
      },
      {
        id: 'gemini',
        x: 519,
        title: 'Google Gemini',
        sub: 'native & mapped schema',
        detail: 'Supports native Gemini endpoints as well as mapped OpenAI/Anthropic compatibility.',
      },
      {
        id: 'copilot',
        x: 779,
        title: 'GitHub Copilot',
        sub: 'OAuth pool rotation',
        detail: 'OAuth token pool rotation and multi-credential quota balancing.',
      },
    ],
    mobileSteps: [
      {
        stage: 'Ingress',
        label: 'Client SDKs → SQLite + RAM',
        sub: 'OpenAI, Anthropic & Gemini schemas validated via <1ms RBAC key & quota cache',
      },
      {
        stage: 'Gateway',
        label: 'LLM Gateway · NestJS + Fastify',
        sub: 'RBAC keys, regex model router, thought-signature recovery & live console',
      },
      {
        stage: 'Pool',
        highlight: true,
        label: 'Credential pool & 429 failover',
        sub: 'Round-robin, sticky selection, OAuth refresh & automatic cross-provider cooldown',
      },
      {
        stage: 'Upstreams',
        label: 'Cascading LLM upstreams',
        nodes: [
          { title: '1. OpenAI', sub: 'GPT & reasoning models' },
          { title: '2. Anthropic Claude', sub: 'Messages & tool use' },
          { title: '3. Google Gemini', sub: 'native & mapped schema' },
          { title: '4. GitHub Copilot', sub: 'OAuth pool rotation' },
        ],
      },
    ],
  },
  vi: {
    svgTitle: 'Kiến trúc LLM Gateway Proxy',
    svgDesc:
      'Client SDK gửi request chuẩn OpenAI, Anthropic hoặc Gemini tới NestJS + Fastify gateway với cache RBAC <1ms trên RAM/SQLite và tự động failover khi gặp HTTP 429.',
    edge: [
      {
        id: 'sdks',
        x: 1,
        y: 44,
        w: 224,
        h: 72,
        title: 'Client SDKs',
        sub: 'OpenAI · Claude · Gemini',
        detail: 'Cung cấp endpoint hợp nhất chuẩn OpenAI, Anthropic và Gemini kèm khám phá model động.',
      },
      {
        id: 'sqlite',
        x: 761,
        y: 44,
        w: 238,
        h: 72,
        title: 'SQLite + RAM',
        sub: 'cache key & quota <1ms',
        detail: 'Xác thực RBAC key hash trên RAM dưới 1ms cùng migration TypeORM khi khởi động.',
      },
    ],
    cacheLabel: 'cache',
    gwTitle: 'LLM Gateway · NestJS + Fastify',
    gwSub: 'RBAC key · định tuyến regex · dashboard',
    gwDetail: 'Định tuyến model theo regex, khôi phục thought-signature và dashboard theo dõi traffic trực tiếp.',
    tapLabel: 'điều phối & thử lại',
    failoverLabel: 'chuỗi failover 429 →',
    failoverActiveBadge: '429 → CHUYỂN MẠCH',
    busTitle: 'Credential pool & tự động failover',
    busSub: 'round-robin · sticky · làm mới OAuth · cooldown 429',
    busDetail: 'Theo dõi quota từng upstream, tự làm mới OAuth token và chuyển mạch ngay khi nhận 429.',
    upstreams: [
      {
        id: 'openai',
        x: 1,
        title: 'OpenAI',
        sub: 'GPT & model suy luận',
        failSub: '429 Cooldown · bỏ qua',
        detail: 'Pool chính; tự động đưa vào trạng thái cooldown tạm thời khi nhận HTTP 429.',
      },
      {
        id: 'claude',
        x: 260,
        title: 'Anthropic Claude',
        sub: 'Messages & gọi công cụ',
        failSub: '200 OK · Đã tiếp nhận',
        detail: 'Nhận traffic dự phòng tự động, giữ nguyên streaming và tool-calling.',
      },
      {
        id: 'gemini',
        x: 519,
        title: 'Google Gemini',
        sub: 'chuẩn gốc & ánh xạ',
        detail: 'Hỗ trợ chuẩn Gemini gốc và ánh xạ tương thích OpenAI/Anthropic.',
      },
      {
        id: 'copilot',
        x: 779,
        title: 'GitHub Copilot',
        sub: 'xoay vòng OAuth pool',
        detail: 'Xoay vòng pool OAuth token và cân bằng hạn mức đa tài khoản.',
      },
    ],
    mobileSteps: [
      {
        stage: 'Đầu vào',
        label: 'Client SDKs → SQLite + RAM',
        sub: 'Chuẩn OpenAI, Anthropic & Gemini qua cache RBAC key & quota <1ms',
      },
      {
        stage: 'Gateway',
        label: 'LLM Gateway · NestJS + Fastify',
        sub: 'RBAC key, định tuyến regex, khôi phục thought-signature & dashboard',
      },
      {
        stage: 'Pool',
        highlight: true,
        label: 'Credential pool & failover 429',
        sub: 'Round-robin, sticky, làm mới OAuth & tự động chuyển nhà cung cấp khi 429',
      },
      {
        stage: 'Upstreams',
        label: 'Chuỗi nhà cung cấp LLM',
        nodes: [
          { title: '1. OpenAI', sub: 'GPT & model suy luận' },
          { title: '2. Anthropic Claude', sub: 'Messages & gọi công cụ' },
          { title: '3. Google Gemini', sub: 'chuẩn gốc & ánh xạ' },
          { title: '4. GitHub Copilot', sub: 'xoay vòng OAuth pool' },
        ],
      },
    ],
  },
};

const UPSTREAM = { y: 292, w: 220, h: 72 };
const BUS = { y: 174, h: 66 };
const TAP = { x: 486, y: 120 };

export default function LlmGatewayDiagram({ caption }) {
  const figureRef = useFlowOnView(START);
  const { lang, t } = useI18n();
  const c = COPY[lang] || COPY.en;
  const [selectedId, setSelectedId] = useState('pool');
  const [simulate429, setSimulate429] = useState(false);

  const specs = {
    gateway: { title: c.gwTitle, detail: c.gwDetail },
    pool: { title: c.busTitle, detail: c.busDetail },
    ...Object.fromEntries(c.edge.map((e) => [e.id, { title: e.title, detail: e.detail }])),
    ...Object.fromEntries(c.upstreams.map((u) => [u.id, { title: u.title, detail: u.detail }])),
  };

  const failoverBtn = (
    <button
      type="button"
      className={`diagram__btn ${simulate429 ? 'diagram__btn--active' : ''}`}
      aria-pressed={simulate429}
      onClick={() => {
        // Starting the simulation points the inspector at the fallback target;
        // stopping it leaves whatever the visitor has selected.
        if (!simulate429) setSelectedId('claude');
        setSimulate429((v) => !v);
      }}
    >
      <span>{simulate429 ? t.diagramSimulate429Active : t.diagramSimulate429}</span>
    </button>
  );

  return (
    <DiagramFigure
      figureRef={figureRef}
      startId={START}
      caption={caption}
      mobileSteps={c.mobileSteps}
      selectedSpec={specs[selectedId]}
      notice={
        simulate429
          ? { title: c.failoverActiveBadge, detail: t.diagramFailoverActiveNote }
          : undefined
      }
      extraControls={failoverBtn}
    >
      <svg
        viewBox="0 0 1000 374"
        className={simulate429 ? 'arch-svg--failover' : undefined}
        role="img"
        aria-labelledby="lg-arch-title lg-arch-desc"
      >
        <title id="lg-arch-title">{c.svgTitle}</title>
        <desc id="lg-arch-desc">{c.svgDesc}</desc>

        <defs>
          <ArrowMarker id={ARROW} />
          <ArrowMarker id={FAIL_ARROW} className="arch-head arch-head--copper" />
        </defs>

        {c.edge.map((box) => (
          <Box
            key={box.id}
            {...box}
            selected={selectedId === box.id}
            onSelect={() => setSelectedId(box.id)}
          />
        ))}
        <path className="arch-link" d="M225 80H280" markerEnd={ARROW_URL} />
        <path className="arch-link" d="M692 80H760" markerStart={ARROW_URL} markerEnd={ARROW_URL} />
        <text className="arch-sub" x="726" y="70" textAnchor="middle">
          {c.cacheLabel}
        </text>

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
          <rect className="arch-tile" x="297" y="24" width="378" height="80" rx="6" />
          <rect className="arch-tile" x="289" y="32" width="394" height="80" rx="6" />
          <rect className="arch-group" x="281" y="40" width="410" height="80" rx="6" />
          <text className="arch-title" x="301" y="71">
            {c.gwTitle}
          </text>
          <text className="arch-sub" x="301" y="93">
            {c.gwSub}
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
          className={`arch-node ${selectedId === 'pool' ? 'arch-node--selected' : ''}`}
          role="button"
          tabIndex={-1}
          aria-pressed={selectedId === 'pool'}
          onClick={() => setSelectedId('pool')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSelectedId('pool');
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

        {/* 429 cascade chain explicitly anchored to the horizontal dashed bridges */}
        <path
          className={`arch-link arch-link--failover ${simulate429 ? 'arch-link--hot' : ''}`}
          d="M221 328H259"
          markerEnd={simulate429 ? FAIL_URL : ARROW_URL}
        />
        <path className="arch-link arch-link--failover" d="M480 328H518" markerEnd={ARROW_URL} />
        <path className="arch-link arch-link--failover" d="M739 328H778" markerEnd={ARROW_URL} />
        <text className="arch-failover-label" x="240" y="314" textAnchor="middle">
          429
        </text>
        <text className="arch-failover-label" x="500" y="274" textAnchor="middle">
          {c.failoverLabel}
        </text>

        {c.upstreams.map((u) => {
          const cx = u.x + UPSTREAM.w / 2;
          const isCooldown = simulate429 && u.id === 'openai';
          const isFallbackTarget = simulate429 && u.id === 'claude';
          return (
            <g key={u.id}>
              <path
                className={`arch-link ${isFallbackTarget ? 'arch-link--hot' : ''}`}
                d={`M${cx} ${BUS.y + BUS.h + 1}V${UPSTREAM.y - 1}`}
                markerEnd={isFallbackTarget ? FAIL_URL : ARROW_URL}
              />
              <Box
                x={u.x}
                y={UPSTREAM.y}
                w={UPSTREAM.w}
                h={UPSTREAM.h}
                title={u.title}
                sub={isCooldown ? u.failSub : isFallbackTarget ? u.failSub : u.sub}
                selected={selectedId === u.id}
                stateClass={
                  isCooldown
                    ? 'arch-node--cooldown'
                    : isFallbackTarget
                      ? 'arch-node--promoted'
                      : undefined
                }
                onSelect={() => setSelectedId(u.id)}
              />
            </g>
          );
        })}

        <FlowDots
          startId={START}
          tap={TAP}
          busMidY={186}
          targets={c.upstreams.map((u) => u.x + UPSTREAM.w / 2)}
          targetY={UPSTREAM.y}
        />
      </svg>
    </DiagramFigure>
  );
}
