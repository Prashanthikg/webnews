// Primary section navigation. `key` matches the route /section/:key and the
// keys in data/sections.js. Home is a special-cased route.
export const NAV = [
  { key: 'home',   label: 'ಮುಖ್ಯ ಸುದ್ದಿ',      to: '/' },
  { key: 'tech',   label: 'ಟೆಕ್ ಬಿಸಿನೆಸ್',     to: '/section/tech' },
  { key: 'agri',   label: 'ಕೃಷಿ-ತಂತ್ರಜ್ಞಾನ',    to: '/section/agri' },
  { key: 'start',  label: 'ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು',    to: '/section/start' },
  { key: 'gadg',   label: 'ಗ್ಯಾಜೆಟ್‌ಗಳು',       to: '/section/gadg' },
  { key: 'cyber',  label: 'ಸೈಬರ್ ಭದ್ರತೆ',       to: '/section/cyber' },
  { key: 'policy', label: 'ನೀತಿ',               to: '/section/policy' },
];

// Footer "ವಿಭಾಗಗಳು" column (slightly longer labels).
export const FOOTER_SECTIONS = [
  { label: 'ಟೆಕ್ ಬಿಸಿನೆಸ್', to: '/section/tech' },
  { label: 'ಕೃಷಿ-ತಂತ್ರಜ್ಞಾನ', to: '/section/agri' },
  { label: 'ಸ್ಟಾರ್ಟ್‌ಅಪ್‌ಗಳು & ಬಂಡವಾಳ', to: '/section/start' },
  { label: 'ಗ್ಯಾಜೆಟ್‌ಗಳು & ವಿಮರ್ಶೆ', to: '/section/gadg' },
  { label: 'ಸೈಬರ್ ಭದ್ರತೆ', to: '/section/cyber' },
  { label: 'ನೀತಿ', to: '/section/policy' },
];
