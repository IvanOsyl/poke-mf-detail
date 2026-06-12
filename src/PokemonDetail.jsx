import { useEffect, useRef } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { TYPE_COLORS, TYPE_LABELS_ES, STAT_LABELS_ES } from './tokens';
import { injectStyles } from './styles';

injectStyles();

// QueryClient propio: el MFE es autosuficiente y no depende del
// provider del host (contrato de integración = solo props).
const detailQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: (count, error) => (error?.status === 404 ? false : count < 2),
      refetchOnWindowFocus: false,
    },
  },
});

const MAX_BASE_STAT = 200;

async function fetchPokemon(name, signal) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`, { signal });
  if (!res.ok) {
    const err = new Error(`Pokémon "${name}" no encontrado (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

/** Prefiere el SVG sin fondo (dream_world); fallback a artwork PNG y sprite base. */
function pickImage(sprites, id) {
  return (
    sprites?.other?.dream_world?.front_default ||
    sprites?.other?.['official-artwork']?.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
  );
}

function DetailInner({ name, onVisit, onBack }) {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ['mfd-pokemon', name],
    queryFn: ({ signal }) => fetchPokemon(name, signal),
  });

  // Notifica al host UNA sola vez por montaje cuando el detalle cargó,
  // para que el Shell registre la visita en el historial.
  const visitedRef = useRef(false);
  useEffect(() => {
    if (data && !visitedRef.current) {
      visitedRef.current = true;
      onVisit?.({ id: data.id, name: data.name, image: pickImage(data.sprites, data.id) });
    }
  }, [data, onVisit]);

  if (isPending) {
    return (
      <div className="mfd-root mfd-state" role="status">
        <div className="mfd-spinner" />
        Cargando detalle de «{name}»…
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mfd-root mfd-state">
        <div className="big">{error?.status === 404 ? '🔍' : '📡'}</div>
        <h3>{error?.status === 404 ? 'Pokémon no encontrado' : 'Error al cargar el detalle'}</h3>
        <p>
          {error?.status === 404
            ? `No existe ningún Pokémon llamado «${name}».`
            : 'Hubo un problema de red al consultar la PokeAPI.'}
        </p>
        {error?.status !== 404 && <button onClick={() => refetch()}>Reintentar</button>}
      </div>
    );
  }

  const mainType = data.types[0]?.type.name;
  const color = TYPE_COLORS[mainType] || '#e3350d';
  const image = pickImage(data.sprites, data.id);

  return (
    <article className="mfd-root" style={{ '--mfd-color': color }}>
      {onBack && (
        <button className="mfd-back" onClick={onBack}>← Volver</button>
      )}

      <header className="mfd-hero">
        <span className="mfd-watermark">#{String(data.id).padStart(3, '0')}</span>

        <div className="mfd-figure">
          <img src={image} alt={`Ilustración de ${data.name}`} />
        </div>

        <div className="mfd-info">
          <div className="mfd-num">N.º {String(data.id).padStart(3, '0')}</div>
          <h1 className="mfd-name">{data.name.replaceAll('-', ' ')}</h1>

          <div className="mfd-types">
            {data.types.map(({ type }) => (
              <span key={type.name} className="mfd-type" style={{ background: TYPE_COLORS[type.name] || '#888' }}>
                {TYPE_LABELS_ES[type.name] || type.name}
              </span>
            ))}
          </div>

          <div className="mfd-meta">
            <div><span>Altura</span><strong>{(data.height / 10).toFixed(1)} m</strong></div>
            <div><span>Peso</span><strong>{(data.weight / 10).toFixed(1)} kg</strong></div>
            <div><span>Exp. base</span><strong>{data.base_experience ?? '—'}</strong></div>
            <div>
              <span>Habilidades</span>
              <strong style={{ textTransform: 'capitalize' }}>
                {data.abilities.slice(0, 2).map((a) => a.ability.name.replaceAll('-', ' ')).join(', ')}
              </strong>
            </div>
          </div>
        </div>
      </header>

      <section className="mfd-section" aria-label="Estadísticas base">
        <h2>Estadísticas base</h2>
        <div className="mfd-stats">
          {data.stats.map(({ stat, base_stat }, i) => (
            <div className="mfd-stat" key={stat.name}>
              <span className="label">{STAT_LABELS_ES[stat.name] || stat.name}</span>
              <span className="value">{base_stat}</span>
              <span className="mfd-bar">
                <i style={{
                  width: `${Math.min(100, (base_stat / MAX_BASE_STAT) * 100)}%`,
                  animationDelay: `${i * 60}ms`,
                }} />
              </span>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}

/**
 * Componente expuesto por Module Federation.
 * Contrato (props):
 *  - name: string           → Pokémon a mostrar (obligatorio)
 *  - onVisit?: (p) => void  → callback al cargar { id, name, image }
 *  - onBack?: () => void    → navegación hacia atrás provista por el host
 */
export default function PokemonDetail(props) {
  return (
    <QueryClientProvider client={detailQueryClient}>
      <DetailInner {...props} />
    </QueryClientProvider>
  );
}
