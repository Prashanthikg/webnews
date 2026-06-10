// Hatched image placeholder. Swap for a real <img> when photography is ready —
// keep the same wrapper classes so the aspect-ratio (set by the parent) holds.
export default function Placeholder({ label, className = '', style }) {
  const isImage = typeof label === 'string' && label.match(/\.(jpe?g|png|webp|gif|svg)$/i);
  let imgSrc = null;
  if (isImage) {
    try {
      imgSrc = new URL(`../styles/${label}`, import.meta.url).href;
    } catch (e) {
      imgSrc = label;
    }
  }

  return (
    <div className={`ph ${className}`} style={style}>
      {isImage ? <img src={imgSrc} alt="" /> : (label ? <span>{label}</span> : null)}
    </div>
  );
}
