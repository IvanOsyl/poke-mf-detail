// Entry SOLO para desarrollo standalone del MF1 (http://localhost:3001).
// En producción el host consume "./PokemonDetail" vía remoteEntry.js.
import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import PokemonDetail from './PokemonDetail';

document.documentElement.dataset.theme = document.documentElement.dataset.theme || 'light';

function StandaloneApp() {
  const [name, setName] = useState('charizard');
  const [input, setInput] = useState('charizard');

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <p style={{ color: '#5a6275', fontSize: 14 }}>
        <strong>MF1 — Detalle de Pokémon</strong> en modo standalone. En la app real lo consume el Shell (puerto 3000).
      </p>
      <form
        onSubmit={(e) => { e.preventDefault(); setName(input.trim().toLowerCase()); }}
        style={{ display: 'flex', gap: 8, marginBottom: 20 }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #dde2ec' }}
        />
        <button type="submit" style={{ padding: '8px 16px', borderRadius: 8, border: 0, background: '#e3350d', color: '#fff', cursor: 'pointer' }}>
          Ver detalle
        </button>
      </form>
      <PokemonDetail key={name} name={name} onVisit={(p) => console.log('[mf-detail] onVisit', p)} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<StandaloneApp />);
