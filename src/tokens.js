// Tokens propios del MF1. Si el Shell ya definió las variables CSS
// (--surface, --text, etc.) en :root, este MFE las hereda; en modo
// standalone define sus propios valores de respaldo.
export const TYPE_COLORS = {
  normal: '#9aa0a6', fighting: '#d3425f', flying: '#a1bbec', poison: '#b763cf',
  ground: '#da7c4d', rock: '#c9bb8a', bug: '#92bc2c', ghost: '#5f6dbc',
  steel: '#5695a3', fire: '#fb9b51', water: '#4a90dd', grass: '#60bd58',
  electric: '#f2d94e', psychic: '#fa8581', ice: '#76d0c1', dragon: '#0c69c8',
  dark: '#595761', fairy: '#ee90e6',
};

export const TYPE_LABELS_ES = {
  normal: 'Normal', fighting: 'Lucha', flying: 'Volador', poison: 'Veneno',
  ground: 'Tierra', rock: 'Roca', bug: 'Bicho', ghost: 'Fantasma',
  steel: 'Acero', fire: 'Fuego', water: 'Agua', grass: 'Planta',
  electric: 'Eléctrico', psychic: 'Psíquico', ice: 'Hielo', dragon: 'Dragón',
  dark: 'Siniestro', fairy: 'Hada',
};

export const STAT_LABELS_ES = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'At. Especial',
  'special-defense': 'Def. Especial',
  speed: 'Velocidad',
};
