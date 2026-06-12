import{importShared as m}from"./__federation_fn_import-D0qfds1W.js";import{j as e}from"./jsx-runtime-BFL-paBb.js";const c={normal:"#9aa0a6",fighting:"#d3425f",flying:"#a1bbec",poison:"#b763cf",ground:"#da7c4d",rock:"#c9bb8a",bug:"#92bc2c",ghost:"#5f6dbc",steel:"#5695a3",fire:"#fb9b51",water:"#4a90dd",grass:"#60bd58",electric:"#f2d94e",psychic:"#fa8581",ice:"#76d0c1",dragon:"#0c69c8",dark:"#595761",fairy:"#ee90e6"},v={normal:"Normal",fighting:"Lucha",flying:"Volador",poison:"Veneno",ground:"Tierra",rock:"Roca",bug:"Bicho",ghost:"Fantasma",steel:"Acero",fire:"Fuego",water:"Agua",grass:"Planta",electric:"Eléctrico",psychic:"Psíquico",ice:"Hielo",dragon:"Dragón",dark:"Siniestro",fairy:"Hada"},y={hp:"PS",attack:"Ataque",defense:"Defensa","special-attack":"At. Especial","special-defense":"Def. Especial",speed:"Velocidad"},j=`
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
`;function k(){const t="mfd-styles";if(document.getElementById(t))return;const r=document.createElement("style");r.id=t,r.textContent=j,document.head.appendChild(r)}const{useEffect:w,useRef:N}=await m("react"),{QueryClient:S,QueryClientProvider:E,useQuery:P}=await m("@tanstack/react-query");k();const A=new S({defaultOptions:{queries:{staleTime:5*60*1e3,retry:(t,r)=>r?.status===404?!1:t<2,refetchOnWindowFocus:!1}}}),z=200;async function T(t,r){const i=await fetch(`https://pokeapi.co/api/v2/pokemon/${t}`,{signal:r});if(!i.ok){const a=new Error(`Pokémon "${t}" no encontrado (${i.status})`);throw a.status=i.status,a}return i.json()}function l(t,r){return t?.other?.dream_world?.front_default||t?.other?.["official-artwork"]?.front_default||`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${r}.png`}function _({name:t,onVisit:r,onBack:i}){const{data:a,isPending:f,isError:p,error:n,refetch:x}=P({queryKey:["mfd-pokemon",t],queryFn:({signal:s})=>T(t,s)}),o=N(!1);if(w(()=>{a&&!o.current&&(o.current=!0,r?.({id:a.id,name:a.name,image:l(a.sprites,a.id)}))},[a,r]),f)return e.jsxs("div",{className:"mfd-root mfd-state",role:"status",children:[e.jsx("div",{className:"mfd-spinner"}),"Cargando detalle de «",t,"»…"]});if(p)return e.jsxs("div",{className:"mfd-root mfd-state",children:[e.jsx("div",{className:"big",children:n?.status===404?"🔍":"📡"}),e.jsx("h3",{children:n?.status===404?"Pokémon no encontrado":"Error al cargar el detalle"}),e.jsx("p",{children:n?.status===404?`No existe ningún Pokémon llamado «${t}».`:"Hubo un problema de red al consultar la PokeAPI."}),n?.status!==404&&e.jsx("button",{onClick:()=>x(),children:"Reintentar"})]});const g=a.types[0]?.type.name,h=c[g]||"#e3350d",u=l(a.sprites,a.id);return e.jsxs("article",{className:"mfd-root",style:{"--mfd-color":h},children:[i&&e.jsx("button",{className:"mfd-back",onClick:i,children:"← Volver"}),e.jsxs("header",{className:"mfd-hero",children:[e.jsxs("span",{className:"mfd-watermark",children:["#",String(a.id).padStart(3,"0")]}),e.jsx("div",{className:"mfd-figure",children:e.jsx("img",{src:u,alt:`Ilustración de ${a.name}`})}),e.jsxs("div",{className:"mfd-info",children:[e.jsxs("div",{className:"mfd-num",children:["N.º ",String(a.id).padStart(3,"0")]}),e.jsx("h1",{className:"mfd-name",children:a.name.replaceAll("-"," ")}),e.jsx("div",{className:"mfd-types",children:a.types.map(({type:s})=>e.jsx("span",{className:"mfd-type",style:{background:c[s.name]||"#888"},children:v[s.name]||s.name},s.name))}),e.jsxs("div",{className:"mfd-meta",children:[e.jsxs("div",{children:[e.jsx("span",{children:"Altura"}),e.jsxs("strong",{children:[(a.height/10).toFixed(1)," m"]})]}),e.jsxs("div",{children:[e.jsx("span",{children:"Peso"}),e.jsxs("strong",{children:[(a.weight/10).toFixed(1)," kg"]})]}),e.jsxs("div",{children:[e.jsx("span",{children:"Exp. base"}),e.jsx("strong",{children:a.base_experience??"—"})]}),e.jsxs("div",{children:[e.jsx("span",{children:"Habilidades"}),e.jsx("strong",{style:{textTransform:"capitalize"},children:a.abilities.slice(0,2).map(s=>s.ability.name.replaceAll("-"," ")).join(", ")})]})]})]})]}),e.jsxs("section",{className:"mfd-section","aria-label":"Estadísticas base",children:[e.jsx("h2",{children:"Estadísticas base"}),e.jsx("div",{className:"mfd-stats",children:a.stats.map(({stat:s,base_stat:d},b)=>e.jsxs("div",{className:"mfd-stat",children:[e.jsx("span",{className:"label",children:y[s.name]||s.name}),e.jsx("span",{className:"value",children:d}),e.jsx("span",{className:"mfd-bar",children:e.jsx("i",{style:{width:`${Math.min(100,d/z*100)}%`,animationDelay:`${b*60}ms`}})})]},s.name))})]})]})}function D(t){return e.jsx(E,{client:A,children:e.jsx(_,{...t})})}export{D as default};
