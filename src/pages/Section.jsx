import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import UtilityBar from '../components/UtilityBar.jsx';
import Masthead from '../components/Masthead.jsx';
import SectionNav from '../components/SectionNav.jsx';
import Footer from '../components/Footer.jsx';
import Story from '../components/Story.jsx';
import Placeholder from '../components/Placeholder.jsx';
import sections from '../data/sections.js';

// One component renders all seven verticals from data/sections.js.
export default function Section() {
  const { key } = useParams();
  const s = sections[key];
  const [chip, setChip] = useState(0);

  if (!s) return <Navigate to="/" replace />;

  return (
    <>
      <UtilityBar />
      <Masthead compact kicker="ವಿಭಾಗ" desc={s.mhDesc} />
      <SectionNav active={key} />

      <main className="wrap">
        <div className="breadcrumb">
          <Link to="/">ಮುಖಪುಟ</Link>
          <span className="chev">›</span>
          <span>{s.title}</span>
        </div>

        <div className="section-masthead">
          <div className="eyebrow">ವಿಭಾಗ</div>
          <h1>{s.title}</h1>
          <p className="intro">{s.intro}</p>
          <div className="meta">
            <span><b>ಸಂಪಾದಕ:</b> {s.editor}</span>
            <span><b>ಕೊನೆಯ ಅಪ್‌ಡೇಟ್:</b> ಇಂದು 15:42 IST</span>
            <span><b>ಈ ವಾರ:</b> {s.count} ಲೇಖನಗಳು</span>
          </div>
        </div>

        <div className="subnav">
          {s.chips.map((c, i) => (
            <button
              key={i}
              type="button"
              className={`chip${i === chip ? ' active' : ''}`}
              onClick={() => setChip(i)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* hero row */}
        <section className="sec-hero">
          <div className="lead-col">
            <Story data={s.hero} />
          </div>
          <div className="aside-col">
            <div className="col-head">ಈಗ ಮುನ್ನೆಲೆಯಲ್ಲಿ</div>
            {s.aside.map((a, i) => (
              <div className="mini" key={i}>
                <Link className="story" to="/article/india-ai-power">
                  {a.kicker ? <span className="kicker">{a.kicker}</span> : null}
                  <h4 className="headline">{a.headline}</h4>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* three-column river */}
        <section className="river">
          <div className="rcol">
            {s.c1.map((st, i) => (
              <Story key={i} data={st} className={st.dek ? '' : 'compact'} />
            ))}
          </div>
          <div className="rcol">
            {s.c2.map((st, i) => (
              <Story key={i} data={st} className={st.dek ? '' : 'compact'} />
            ))}
          </div>
          <div className="rcol">
            <div className="mostread">
              <div className="col-head">ಹೆಚ್ಚು ಓದಿದ ಸುದ್ದಿ</div>
              <ol>
                {s.mostread.map((hl, i) => (
                  <li key={i}>
                    <Link className="story" to="/article/india-ai-power">
                      <h4 className="headline">{hl}</h4>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* wide split feature */}
        <section className="wide-feature">
          <div className="pane">
            <Link className="story" to="/article/india-ai-power">
              <span className="kicker">ವಿಶ್ಲೇಷಣೆ</span>
              <h3 className="headline">{s.wide.headline}</h3>
              <p className="dek">{s.wide.dek}</p>
              {s.wide.byline ? <div className="byline">{s.wide.byline}</div> : null}
            </Link>
          </div>
          <div className="pane dark">
            <Link className="story" to="/article/india-ai-power">
              <span className="kicker">ದತ್ತಾಂಶ</span>
              <h3 className="headline">{s.data.headline}</h3>
              <Placeholder label="graph.png" style={{ marginTop: 14, borderColor: 'oklch(0.40 0.01 60)' }} />
              <p className="dek">{s.data.dek}</p>
            </Link>
          </div>
        </section>

        {/* all news */}
        <section className="band-head" style={{ marginTop: 38 }}>
          <h2>ವಿಭಾಗದ <em>ಎಲ್ಲಾ</em> ಸುದ್ದಿ</h2>
          <a className="more" href="#">ಪುಟ 1 / 9 ›</a>
        </section>
        <section className="river" style={{ paddingTop: 18 }}>
          {[0, 1, 2].map((col) => (
            <div className="rcol" key={col}>
              {s.more.slice(col * 3, col * 3 + 3).map((st, i) => (
                <Story key={i} data={st} className="compact" />
              ))}
            </div>
          ))}
        </section>

        <div className="pager">
          <a href="#">‹ ಹಿಂದಿನ</a>
          <a className="active" href="#">1</a><a href="#">2</a><a href="#">3</a><a href="#">4</a><a href="#">9</a>
          <a href="#">ಮುಂದಿನ ›</a>
        </div>
      </main>

      <Footer />
    </>
  );
}
