// ------------------------------------------------------------------
// Estilos del MF1 inyectados vía JS (<style>), con prefijo "mfd-".
// Decisión técnica: con vite-plugin-federation el CSS de un módulo
// expuesto no siempre viaja con el remoteEntry; inyectarlo desde JS
// garantiza estilos consistentes tanto federado como standalone.
// ------------------------------------------------------------------
const css = `
.mfd-root { animation: mfd-in 240ms ease-out; }
@keyframes mfd-in { from { opacity: 0; transform: translateY(10px); } }

.mfd-back {
  display: inline-flex; align-items: center; gap: 6px;
  background: none; border: 0; color: var(--text-soft, #5a6275);
  font: inherit; font-size: 0.9rem; cursor: pointer; padding: 6px 0; margin-bottom: 14px;
}
.mfd-back:hover { color: var(--text, #181d2c); }

.mfd-hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(240px, 340px) 1fr;
  gap: clamp(20px, 4vw, 48px);
  align-items: center;
  background: var(--surface, #fff);
  border: 1px solid var(--border, #dde2ec);
  border-radius: 24px;
  padding: clamp(24px, 4vw, 44px);
  overflow: hidden;
}
.mfd-hero::before {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(560px 320px at 12% 0%, color-mix(in srgb, var(--mfd-color, #e3350d) 22%, transparent), transparent);
  pointer-events: none;
}
.mfd-watermark {
  position: absolute; right: -10px; bottom: -34px;
  font-family: var(--font-display, 'Sora', sans-serif);
  font-weight: 800; font-size: clamp(5rem, 16vw, 11rem);
  line-height: 1; letter-spacing: -0.04em;
  color: var(--text, #181d2c); opacity: 0.05;
  pointer-events: none; user-select: none;
}
.mfd-figure { position: relative; display: grid; place-items: center; min-height: 240px; }
.mfd-figure img {
  width: min(300px, 100%); height: auto; max-height: 300px; object-fit: contain;
  filter: drop-shadow(0 18px 28px rgba(0,0,0,0.22));
  animation: mfd-float 5s ease-in-out infinite;
}
@keyframes mfd-float { 50% { transform: translateY(-8px); } }
@media (prefers-reduced-motion: reduce) { .mfd-figure img { animation: none; } }

.mfd-info { position: relative; }
.mfd-num {
  font-family: var(--font-display, 'Sora', sans-serif);
  font-weight: 700; font-size: 0.85rem; letter-spacing: 0.12em;
  color: var(--mfd-color, #e3350d);
}
.mfd-name {
  font-family: var(--font-display, 'Sora', sans-serif);
  font-size: clamp(1.8rem, 5vw, 2.8rem); font-weight: 800;
  letter-spacing: -0.03em; text-transform: capitalize; margin: 4px 0 12px;
  color: var(--text, #181d2c);
}
.mfd-types { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
.mfd-type {
  font-size: 0.74rem; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase;
  color: #fff; border-radius: 999px; padding: 6px 14px;
  text-shadow: 0 1px 2px rgba(0,0,0,0.25);
}
.mfd-meta { display: flex; gap: 24px; flex-wrap: wrap; }
.mfd-meta div span { display: block; font-size: 0.74rem; color: var(--text-soft, #5a6275); text-transform: uppercase; letter-spacing: 0.08em; }
.mfd-meta div strong { font-size: 1.05rem; color: var(--text, #181d2c); }

.mfd-section {
  margin-top: 22px;
  background: var(--surface, #fff);
  border: 1px solid var(--border, #dde2ec);
  border-radius: 24px;
  padding: clamp(20px, 3vw, 32px);
}
.mfd-section h2 {
  font-family: var(--font-display, 'Sora', sans-serif);
  font-size: 1.05rem; margin: 0 0 18px; color: var(--text, #181d2c);
}
.mfd-stats { display: grid; gap: 14px; }
.mfd-stat { display: grid; grid-template-columns: 120px 44px 1fr; gap: 12px; align-items: center; }
.mfd-stat .label { font-size: 0.86rem; color: var(--text-soft, #5a6275); font-weight: 500; }
.mfd-stat .value { font-weight: 700; font-family: var(--font-display, 'Sora', sans-serif); font-size: 0.92rem; color: var(--text, #181d2c); }
.mfd-bar { height: 8px; border-radius: 999px; background: var(--surface-2, #f4f6fa); overflow: hidden; }
.mfd-bar i {
  display: block; height: 100%; border-radius: inherit;
  background: linear-gradient(90deg, color-mix(in srgb, var(--mfd-color, #e3350d) 70%, #fff0), var(--mfd-color, #e3350d));
  transform-origin: left;
  animation: mfd-grow 700ms cubic-bezier(0.2, 0.8, 0.3, 1) both;
}
@keyframes mfd-grow { from { transform: scaleX(0); } }

.mfd-state { text-align: center; padding: 60px 20px; color: var(--text-soft, #5a6275); }
.mfd-state .big { font-size: 2.4rem; margin-bottom: 10px; }
.mfd-state h3 { color: var(--text, #181d2c); font-family: var(--font-display, 'Sora', sans-serif); margin: 0 0 6px; }
.mfd-state button {
  margin-top: 16px; border: 0; border-radius: 999px; padding: 10px 22px;
  background: var(--accent, #e3350d); color: #fff; font: inherit; font-weight: 600; cursor: pointer;
}
.mfd-spinner {
  width: 30px; height: 30px; margin: 0 auto 14px; border-radius: 50%;
  border: 3px solid var(--border, #dde2ec); border-top-color: var(--accent, #e3350d);
  animation: mfd-spin 0.8s linear infinite;
}
@keyframes mfd-spin { to { transform: rotate(360deg); } }

@media (max-width: 760px) {
  .mfd-hero { grid-template-columns: 1fr; text-align: center; }
  .mfd-types, .mfd-meta { justify-content: center; }
  .mfd-stat { grid-template-columns: 96px 38px 1fr; }
}
`;

export function injectStyles() {
  const ID = 'mfd-styles';
  if (document.getElementById(ID)) return;
  const tag = document.createElement('style');
  tag.id = ID;
  tag.textContent = css;
  document.head.appendChild(tag);
}
