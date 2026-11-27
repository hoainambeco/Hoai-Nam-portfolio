/** Renders all stack items in the DOM for instant visual scan and Cmd+F lookup. */
export default function TagList({ items, label }) {
  if (!items || items.length === 0) return null;

  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
