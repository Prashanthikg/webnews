import { Link } from 'react-router-dom';
import logo from '../styles/webnews-logo.png';

// Masthead. `compact` shrinks the wordmark for section/article pages.
// `kicker` + `desc` fill the left briefing slot.
export default function Masthead({
  compact = false,
  kicker = 'ಇಂದಿನ ಸಾರಾಂಶ',
  desc = 'ದಕ್ಷಿಣ ಭಾರತದಲ್ಲಿ ಮುಂಗಾರು ಚುರುಕುಗೊಂಡಿದ್ದು, \n ಹಲವೆಡೆ ಭಾರೀ ಮಳೆಯ ಮುನ್ಸೂಚನೆ ಇದೆ.',
}) {
  return (
    <header className={`masthead${compact ? ' compact' : ''}`}>
      <div className="wrap masthead-grid">
        <div className="mh-side">
          <div className="mh-kicker"><span className="live-dot" />{kicker}</div>
          <div>{desc}</div>
        </div>
        <div className="wordmark">
         <Link to="/">
           <img
             src={logo}
             alt="webnews.in"
             className="wordmark-logo"
             style={{ width: 'auto', maxWidth: '100%', display: 'block', margin: '0 auto' }}
    />
  </Link>
  <div className="tag">ತಂತ್ರಜ್ಞಾನದ ನಾಡಿಮಿಡಿತ</div>
</div>
        {/*<div className="mh-side right">
          <div className="mh-kicker">ಮಾರುಕಟ್ಟೆ · 15:42 IST</div>
          <div className="row">
            <div className="mh-stat"><div className="lbl">NIFTY IT</div><div className="val up">38,204 ▲</div></div>
            <div className="mh-stat"><div className="lbl">SENSEX</div><div className="val up">81,560 ▲</div></div>
            <div className="mh-stat"><div className="lbl">USD / INR</div><div className="val down">83.41 ▼</div></div>
          </div>
        </div>*/}
      </div>
    </header>
  );
}
