import { Link } from 'react-router-dom';
import UtilityBar from '../components/UtilityBar.jsx';
import Masthead from '../components/Masthead.jsx';
import SectionNav from '../components/SectionNav.jsx';
import Footer from '../components/Footer.jsx';
import Placeholder from '../components/Placeholder.jsx';
import home from '../data/home.js';

const ART = '/article/india-ai-power';

export default function Home() {
  return (
    <>
      <UtilityBar />
      <Masthead />
      <SectionNav active="home" />

      <main className="wrap">
        {/* LEAD GRID */}
        <section className="lead">
          {/* left column — Tech Business stack */}
          <div className="col left col-rule">
            <div className="col-head">
              {home.leadLeftHead}
              <Link className="more" to="/section/tech">ಎಲ್ಲಾ ›</Link>
            </div>
            <div className="stack">
              {home.leadLeft.map((s, i) => (
                <Link key={i} className="story" to={s.to || ART}>
                  {s.kicker ? <span className="kicker">{s.kicker}</span> : null}
                  <h3 className="headline">{s.headline}</h3>
                  {s.dek ? <p className="dek">{s.dek}</p> : null}
                  {s.byline ? <div className="byline">{s.byline}</div> : null}
                </Link>
              ))}
            </div>
          </div>

          {/* center — lead story */}
          <div className="col lead-main col-rule">
            <Link className="story" to={ART}>
              <span className="kicker">{home.lead.kicker}</span>
              <Placeholder label={home.lead.ph} />
              <h2 className="headline">{home.lead.headline}</h2>
              <p className="dek">{home.lead.dek}</p>
              {home.lead.byline ? <div className="byline">{home.lead.byline}</div> : null}
            </Link>
          </div>

          {/* right column — feature + more */}
          <div className="col right">
            <div className="feat-side">
              <Link className="story" to="/section/agri">
                <span className="kicker">{home.rightFeature.kicker}</span>
                <Placeholder label={home.rightFeature.ph} />
                <h3 className="headline">{home.rightFeature.headline}</h3>
                <p className="dek">{home.rightFeature.dek}</p>
              </Link>
            </div>
            <div className="col-head" style={{ marginTop: 24 }}>{home.moreTopHead}</div>
            {home.moreTop.map((hl, i) => (
              <div className="mini" key={i}>
                <Link className="story" to={ART}><h4 className="headline">{hl}</h4></Link>
              </div>
            ))}
          </div>
        </section>

        {/* STARTUPS BAND */}
        <section>
          <div className="band-head">
            <h2>ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು &amp; <em>ಬಂಡವಾಳ</em></h2>
            <span className="desc">{home.startups.desc}</span>
            <Link className="more" to="/section/start">ಎಲ್ಲಾ ನೋಡಿ ›</Link>
          </div>
          <div className="cards">
            {home.startups.cards.map((c, i) => (
              <Link key={i} className="story card" to={c.to || ART}>
                <Placeholder label={c.ph} />
                <span className="kicker">{c.kicker}</span>
                <h3 className="headline">{c.headline}</h3>
                <p className="dek">{c.dek}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* SPLIT — AgriTech feature + AI list */}
        <section className="split">
          <div className="agri">
            <span className="kicker">{home.splitAgri.kicker}</span>
            <Link className="story" to="/section/agri">
              <h2 className="headline">{home.splitAgri.headline}</h2>
              <Placeholder label={home.splitAgri.ph} />
              <p className="dek">{home.splitAgri.dek}</p>
              {home.splitAgri.byline ? <div className="byline">{home.splitAgri.byline}</div> : null}
            </Link>
          </div>
          <div className="ailist">
            <div className="col-head">
              {home.aiHead}
              <Link className="more" to={ART}>ಎಲ್ಲಾ ›</Link>
            </div>
            {home.aiItems.map((it, i) => (
              <Link key={i} className="story" to={ART}>
                <div>
                  <h3 className="headline"><span className="num">{it.num}</span>{it.headline}</h3>
                </div>
                <Placeholder label={it.ph ?? '1:1'} />
              </Link>
            ))}
          </div>
        </section>

        {/* OPINION */}
        <section className="opinion">
          <div className="band-head">
            <h2>ಅಭಿಪ್ರಾಯ</h2>
            <a className="more" href="#" style={{ color: 'oklch(0.80 0.12 27)' }}>ಎಲ್ಲಾ ಅಂಕಣಗಳು ›</a>
          </div>
          <div className="opinion-grid">
            {home.opinion.map((op, i) => (
              <div className="op" key={i}>
                <div className="who">
                  <div><div className="name">{op.name}</div><div className="role">{op.role}</div></div>
                </div>
                <Link className="story" to={ART}>
                  <h3 className="headline">{op.headline}</h3>
                  <p className="dek">{op.dek}</p>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* FUNDING — The Deal Sheet */}
        <section className="funding">
          <div className="band-head" style={{ borderTop: 'none', paddingTop: 0, marginTop: 6 }}>
            <h2>ದಿ ಡೀಲ್ ಶೀಟ್</h2>
            <span className="desc">{home.funding.desc}</span>
            <a className="more" href="#">ಪೂರ್ಣ ದತ್ತಸಂಚಯ ›</a>
          </div>
          <div className="funding-grid">
            <div className="lead-note">
              <h2>{home.funding.h2}</h2>
              <p>{home.funding.p}</p>
            </div>
            {home.funding.rounds?.length ? (
              <table className="rounds">
                <thead>
                  <tr><th>ಕಂಪನಿ</th><th>ಹಂತ</th><th>ಪ್ರಮುಖ ಹೂಡಿಕೆದಾರ</th><th className="num">ಮೊತ್ತ</th></tr>
                </thead>
                <tbody>
                  {home.funding.rounds.map((r, i) => (
                    <tr key={i}>
                      <td><div className="co">{r.co}</div><div className="sector">{r.sector}</div></td>
                      <td className="stage">{r.stage}</td>
                      <td className="stage">{r.investor}</td>
                      <td className="num"><span className="amt">{r.amt}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : null}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
