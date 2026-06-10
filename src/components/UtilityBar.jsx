import { useEffect, useState } from 'react';

// Top utility strip with a live, Kannada-localised date.
export default function UtilityBar() {
  const [date, setDate] = useState('ಭಾನುವಾರ, ಜೂನ್ 7, 2026');
  useEffect(() => {
    try {
      const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
      setDate(new Date().toLocaleDateString('kn-IN', opts));
    } catch (e) { /* keep fallback */ }
  }, []);

  return (
    <div className="utility">
      <div className="wrap utility-inner">
        <div className="util-left">
          <span className="util-date">{date}</span>
          <span className="sep" />
          <span className="util-edition">ಭಾರತ ಆವೃತ್ತಿ · ಬೆಂಗಳೂರು</span>
        </div>
        <div className="util-right">
          <a className="util-link" href="#">ಸುದ್ದಿಪತ್ರಗಳು</a>
          <a className="util-link" href="#">ಸಂಕ್ಷಿಪ್ತ</a>
          <a className="util-link" href="#">ಕಾರ್ಯಕ್ರಮಗಳು</a>
          <span className="sep" />
          <a className="util-link signin" href="#">ಲಾಗಿನ್</a>
          <a className="btn-sub" href="#">ಚಂದಾದಾರರಾಗಿ</a>
        </div>
      </div>
    </div>
  );
}
