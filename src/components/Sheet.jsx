/** A drawing sheet: the same registration crop marks and figure strip as the
 *  hero plates, used to frame the timeline, stack, credentials and contact
 *  blocks so the atlas does not stop after the systems section. */
export default function Sheet({ label, aside, className, children }) {
  return (
    <div className={className ? `sheet ${className}` : 'sheet'}>
      <span className="plate__corner plate__corner--tl" aria-hidden="true" />
      <span className="plate__corner plate__corner--tr" aria-hidden="true" />
      <span className="plate__corner plate__corner--bl" aria-hidden="true" />
      <span className="plate__corner plate__corner--br" aria-hidden="true" />
      <div className="plate__head">
        <span className="plate__fig">{label}</span>
        {aside && <span className="sheet__aside">{aside}</span>}
      </div>
      {children}
    </div>
  );
}
