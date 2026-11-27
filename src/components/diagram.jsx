// Shared pieces for the architecture diagrams. Each diagram passes its own id
// prefix so two diagrams on one page never share marker or animation ids.
import { useState } from 'react';
import { useI18n } from '../lib/i18n';
import { ReplayIcon } from './Icons';

export function DiagramFigure({
  figureRef,
  startId,
  caption,
  mobileSteps,
  selectedSpec,
  extraControls,
  children,
}) {
  const { t } = useI18n();
  const [showFullMobile, setShowFullMobile] = useState(false);

  const replayFlow = () => {
    const start = figureRef?.current?.querySelector(`#${startId}`);
    if (start?.beginElement) start.beginElement();
  };

  return (
    <figure className="diagram" ref={figureRef} data-mobile-mode={showFullMobile ? 'svg' : 'stacked'}>
      <span className="plate__corner plate__corner--tl" aria-hidden="true" />
      <span className="plate__corner plate__corner--tr" aria-hidden="true" />
      <span className="plate__corner plate__corner--bl" aria-hidden="true" />
      <span className="plate__corner plate__corner--br" aria-hidden="true" />
      <div className="diagram__canvas" tabIndex={showFullMobile ? 0 : undefined}>
        {children}
      </div>

      {showFullMobile && (
        <p className="diagram__scroll-cue" aria-hidden="true">
          {t.diagramScrollHint}
        </p>
      )}

      {mobileSteps && mobileSteps.length > 0 && (
        <ol className="diagram__stacked" aria-label={t.diagramStepsTitle}>
          {mobileSteps.map((step, i) => (
            <li
              key={step.label}
              className={step.highlight ? 'diagram-step diagram-step--bus' : 'diagram-step'}
            >
              <span className="diagram-step__stage">
                {step.stage || String(i + 1).padStart(2, '0')}
              </span>
              <div className="diagram-step__body">
                <strong className="diagram-step__title">{step.label}</strong>
                {step.sub && <span className="diagram-step__sub">{step.sub}</span>}
                {step.nodes && (
                  <ul className="diagram-step__nodes">
                    {step.nodes.map((node) => (
                      <li key={node.title}>
                        <span className="diagram-node__title">{node.title}</span>
                        {node.sub && <span className="diagram-node__sub">{node.sub}</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      <div className="diagram__inspector" role="status" aria-live="polite">
        <span className="diagram__inspector-badge">
          {selectedSpec ? selectedSpec.title : t.atlasPlate.inspecting}
        </span>
        <span className="diagram__inspector-copy">
          {selectedSpec ? selectedSpec.detail : t.diagramNodePrompt}
        </span>
      </div>

      <div className="diagram__bar">
        <figcaption>{caption}</figcaption>
        <div className="diagram__controls">
          {extraControls}
          {mobileSteps && (
            <button
              type="button"
              className="diagram__btn diagram__toggle"
              aria-pressed={showFullMobile}
              onClick={() => setShowFullMobile((v) => !v)}
            >
              {showFullMobile ? t.diagramToggleStacked : t.diagramToggleFull}
            </button>
          )}
          {startId && (
            <button type="button" className="diagram__btn diagram__replay" onClick={replayFlow}>
              <ReplayIcon />
              <span>{t.diagramReplay}</span>
            </button>
          )}
        </div>
      </div>
    </figure>
  );
}

export function Box({ x, y, w, h, title, sub, selected, stateClass, onSelect }) {
  const interactive = typeof onSelect === 'function';
  const classes = ['arch-node', selected ? 'arch-node--selected' : '', stateClass || '']
    .filter(Boolean)
    .join(' ');

  return (
    <g
      className={classes}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-pressed={interactive ? selected : undefined}
      onClick={interactive ? onSelect : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
    >
      <rect className="arch-box" x={x} y={y} width={w} height={h} rx="4" />
      <text className="arch-title" x={x + 16} y={sub ? y + 30 : y + h / 2 + 5}>
        {title}
      </text>
      {sub && (
        <text className="arch-sub" x={x + 16} y={y + 52}>
          {sub}
        </text>
      )}
    </g>
  );
}

export function ArrowMarker({ id, className = 'arch-head' }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="8"
      markerHeight="8"
      markerUnits="userSpaceOnUse"
      orient="auto-start-reverse"
    >
      <path className={className} d="M1 1.5 9 5 1 8.5Z" />
    </marker>
  );
}

// Dots travelling from `tap` down to the bus, along it, and into each target.
export function FlowDots({ startId, tap, busMidY, targets, targetY }) {
  return targets.map((cx, i) => {
    const path = `M${tap.x} ${tap.y}V${busMidY}H${cx}V${targetY}`;
    const begin = i === 0 ? 'indefinite' : `${startId}.begin+${(i * 0.18).toFixed(2)}s`;
    return (
      <circle key={cx} className="arch-dot" r="4.5" opacity="0">
        <animateMotion
          id={i === 0 ? startId : undefined}
          path={path}
          begin={begin}
          dur="1.6s"
          repeatCount="3"
        />
        <animate
          attributeName="opacity"
          values="0;1;1;0"
          keyTimes="0;0.1;0.85;1"
          begin={i === 0 ? `${startId}.begin` : begin}
          dur="1.6s"
          repeatCount="3"
        />
      </circle>
    );
  });
}
