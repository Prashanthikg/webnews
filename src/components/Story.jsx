import { Link } from 'react-router-dom';
import Placeholder from './Placeholder.jsx';

// Generic story teaser used by the section river/cards. Field order matches the
// editorial template: image, kicker, headline, dek, byline.
// `to` defaults to the one demo article; wire real slugs when more exist.
export default function Story({
  data,
  className = '',
  to = '/article/india-ai-power',
  showImage = true,
}) {
  if (!data) return null;
  return (
    <Link to={to} className={`story ${className}`}>
      {showImage && data.ph ? <Placeholder label={data.ph} /> : null}
      {data.kicker ? <span className="kicker">{data.kicker}</span> : null}
      <h3 className="headline">{data.headline}</h3>
      {data.dek ? <p className="dek">{data.dek}</p> : null}
      {data.byline ? <div className="byline">{data.byline}</div> : null}
    </Link>
  );
}
