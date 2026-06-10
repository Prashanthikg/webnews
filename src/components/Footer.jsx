import { Link } from 'react-router-dom';
import { FOOTER_SECTIONS } from '../data/nav.js';
import logo from '../styles/webnews.png';

const COMPANY = ['webnews ಬಗ್ಗೆ', 'ಸಂಪಾದಕೀಯ ಮಾನದಂಡಗಳು', 'ವೃತ್ತಿ ಅವಕಾಶ', 'ಜಾಹೀರಾತು', 'ಸಂಪರ್ಕಿಸಿ'];
const SUBSCRIBE = ['ಡಿಜಿಟಲ್ ಸದಸ್ಯತ್ವ', 'ವಿದ್ಯಾರ್ಥಿ ದರ', 'ಕಾರ್ಪೊರೇಟ್ ಪ್ರವೇಶ', 'ಚಂದಾ ಉಡುಗೊರೆ', 'ಖಾತೆ ನಿರ್ವಹಣೆ'];
const LEGAL = ['ಗೌಪ್ಯತಾ ನೀತಿ', 'ಸೇವಾ ನಿಯಮಗಳು', 'ಕುಕೀ ಆದ್ಯತೆಗಳು', 'ಕುಂದುಕೊರತೆ ಅಧಿಕಾರಿ'];

function Col({ heading, items }) {
  return (
    <div className="foot-col">
      <h4>{heading}</h4>
      {items.map((t) => <a key={t} href="#">{t}</a>)}
    </div>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0'}}>
          <div className="brand" style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <div className="mk"><img src={logo} alt="webnews.in" style={{ height: 160, width: 'auto', display: 'block' }} /></div>
            <div className="tag" style={{transform: 'translateY(-7px)'}}>ತಂತ್ರಜ್ಞಾನದ ನಾಡಿಮಿಡಿತ</div>
          </div>
          <div className="foot-social">
            <a href="#">X / TWITTER</a><a href="#">LINKEDIN</a><a href="#">YOUTUBE</a><a href="#">RSS</a>
          </div>
        </div>
        <div className="foot-cols">
          <div className="foot-col">
            <h4>ವಿಭಾಗಗಳು</h4>
            {FOOTER_SECTIONS.map((s) => <Link key={s.to} to={s.to}>{s.label}</Link>)}
          </div>
          <Col heading="ಕಂಪನಿ" items={COMPANY} />
          <Col heading="ಚಂದಾದಾರಿಕೆ" items={SUBSCRIBE} />
          <Col heading="ಕಾನೂನು" items={LEGAL} />
          </div>
        <div className="foot-bottom">
          <div>© 2026 webnews.in ಮೀಡಿಯಾ ಪ್ರೈ. ಲಿ. · ಬೆಂಗಳೂರಿನಿಂದ ಪ್ರಕಟಣೆ</div>
          <div className="legal"><span>ಅಲ್ಗಾರಿದಮ್‌ಗಳಿಗಲ್ಲ, ಓದುಗರಿಗಾಗಿ ರೂಪಿಸಲಾಗಿದೆ.</span></div>
        </div>
      </div>
    </footer>
  );
}