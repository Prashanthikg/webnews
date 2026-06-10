import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import UtilityBar from '../components/UtilityBar.jsx';
import Masthead from '../components/Masthead.jsx';
import SectionNav from '../components/SectionNav.jsx';
import Footer from '../components/Footer.jsx';
import Placeholder from '../components/Placeholder.jsx';
import article from '../data/article.js';

function ProgressBar({ targetRef }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    function update() {
      const el = targetRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      setPct(total > 0 ? (scrolled / total) * 100 : 0);
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [targetRef]);
  return <div className="read-progress" style={{ width: pct + '%' }} />;
}

export default function Article() {
  const bodyRef = useRef(null);

  return (
    <>
      <ProgressBar targetRef={bodyRef} />
      <UtilityBar />
      <Masthead compact kicker="ದಿ ಬಿಗ್ ರೀಡ್" desc="ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ · ಮೂಲಸೌಕರ್ಯ" />
      <SectionNav active="tech" />

      <main className="wrap">
        <div className="breadcrumb">
          <Link to="/">ಮುಖಪುಟ</Link>
          <span className="chev">›</span>
          <Link to="/section/tech">ಟೆಕ್ ಬಿಸಿನೆಸ್</Link>
          <span className="chev">›</span>
          <span>ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ</span>
        </div>

        <div className="article-shell">
          {/* left rail — table of contents */}
          <aside className="article-rail left">
            <div className="rail-sticky">
              <div className="col-head">ಈ ಲೇಖನದಲ್ಲಿ</div>
              {article.toc.map((t) => (
                <div className="rail-mini" key={t.id}>
                  <a className="story" href={`#${t.id}`}><h4 className="headline">{t.label}</h4></a>
                </div>
              ))}
            </div>
          </aside>

          {/* main column */}
          <article className="article-body-col">
            <header className="article-header">
              <span className="kicker">{article.kicker}</span>
              <h1>{article.headline}</h1>
              <p className="standfirst">{article.standfirst}</p>
            </header>

            <div className="article-meta">
              <div className="who">
                <div className="name">{article.authors}</div>
                <div className="sub">{article.sub}</div>
              </div>
              <div className="share">
                <a href="#" title="ಹಂಚಿಕೊಳ್ಳಿ">↗</a>
                <a href="#" title="X">X</a>
                <a href="#" title="ಉಳಿಸಿ">☆</a>
              </div>
            </div>

            <figure className="article-lede-img">
              <Placeholder label={article.ledePh} />
              <figcaption className="cap" dangerouslySetInnerHTML={{ __html: article.ledeCap }} />
            </figure>

            <div className="prose" ref={bodyRef}>
              {article.body.map((b, i) => {
                if (b.type === 'p') return <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
                if (b.type === 'h2') return <h2 key={i} id={b.id || undefined}>{b.text}</h2>;
                if (b.type === 'quote') return (
                  <blockquote key={i}><p>{b.text}</p><cite>{b.cite}</cite></blockquote>
                );
                if (b.type === 'figure') return (
                  <figure className="pull-figure" key={i}>
                    <Placeholder label={b.ph} />
                    <figcaption className="cap">{b.cap}</figcaption>
                  </figure>
                );
                return null;
              })}
            </div>

            <div className="article-tags">
              {article.tags.map((t) => <a className="t" href="#" key={t}>{t}</a>)}
            </div>
          </article>

          {/* right rail — newsletter + related */}
          <aside className="article-rail right">
            <div className="rail-sticky">
              <div className="rail-newsletter">
                <h4>ಎಐ ಡಿಸ್ಪ್ಯಾಚ್</h4>
                <p>ಭಾರತದ ಎಐ ಲೋಕದ ವಾರದ ಪ್ರಮುಖ ಸುದ್ದಿ — ಪ್ರತಿ ಗುರುವಾರ ನಿಮ್ಮ ಇನ್‌ಬಾಕ್ಸ್‌ಗೆ.</p>
                <form className="field" onSubmit={(e) => e.preventDefault()}>
                  <input type="email" placeholder="ನಿಮ್ಮ ಇಮೇಲ್" aria-label="ಇಮೇಲ್" />
                  <button type="submit">ಸೇರಿ</button>
                </form>
              </div>
              <div className="rail-card">
                <div className="col-head">ಸಂಬಂಧಿತ ಸುದ್ದಿ</div>
                {article.railRelated.map((r, i) => (
                  <div className="rail-mini" key={i}>
                    <Link className="story" to={r.to || "/article/india-ai-power"}>
                      <span className="kicker">{r.kicker}</span>
                      <h4 className="headline">{r.headline}</h4>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* related strip */}
        <section className="related">
          <div className="band-head" style={{ borderTop: 'none', paddingTop: 0, marginTop: 8 }}>
            <h2>ಇನ್ನಷ್ಟು ಓದಿ</h2>
            <Link className="more" to="/section/tech">ಟೆಕ್ ಬಿಸಿನೆಸ್ ›</Link>
          </div>
          <div className="cards">
            {article.related.map((r, i) => (
              <Link key={i} className="story card" to={r.to || "/article/india-ai-power"}>
                <Placeholder label={r.ph} />
                <span className="kicker">{r.kicker}</span>
                <h3 className="headline">{r.headline}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
