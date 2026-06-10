import { Link } from 'react-router-dom';
import { NAV } from '../data/nav.js';

// Sticky section navigation. `active` is a section key (or 'home').
export default function SectionNav({ active = 'home' }) {
  return (
    <nav className="nav">
      <div className="wrap nav-inner">
        {NAV.map((n) => (
          <Link
            key={n.key}
            to={n.to}
            className={`nav-item${n.key === active ? ' active' : ''}`}
          >
            {n.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
