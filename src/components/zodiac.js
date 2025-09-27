// Datos de signos, rasgos y utilidades
export const ZODIAC = [
  { key: "aries", name: "Aries", emoji: "♈", start: [3, 21], end: [4, 19] },
  { key: "tauro", name: "Tauro", emoji: "♉", start: [4, 20], end: [5, 20] },
  { key: "geminis", name: "Géminis", emoji: "♊", start: [5, 21], end: [6, 20] },
  { key: "cancer", name: "Cáncer", emoji: "♋", start: [6, 21], end: [7, 22] },
  { key: "leo", name: "Leo", emoji: "♌", start: [7, 23], end: [8, 22] },
  { key: "virgo", name: "Virgo", emoji: "♍", start: [8, 23], end: [9, 22] },
  { key: "libra", name: "Libra", emoji: "♎", start: [9, 23], end: [10, 22] },
  { key: "escorpio", name: "Escorpio", emoji: "♏", start: [10, 23], end: [11, 21] },
  { key: "sagitario", name: "Sagitario", emoji: "♐", start: [11, 22], end: [12, 21] },
  { key: "capricornio", name: "Capricornio", emoji: "♑", start: [12, 22], end: [1, 19] },
  { key: "acuario", name: "Acuario", emoji: "♒", start: [1, 20], end: [2, 18] },
  { key: "piscis", name: "Piscis", emoji: "♓", start: [2, 19], end: [3, 20] },
];

export const TRAITS = {
  aries: "Energía, decisión y valentía.",
  tauro: "Paciencia, estabilidad y gusto por lo práctico.",
  geminis: "Curiosidad, comunicación y versatilidad.",
  cancer: "Empatía, intuición y cuidado del hogar.",
  leo: "Liderazgo, creatividad y carisma.",
  virgo: "Detalle, orden y mentalidad analítica.",
  libra: "Equilibrio, diplomacia y estética.",
  escorpio: "Intensidad, estrategia y transformación.",
  sagitario: "Aventura, libertad y aprendizaje.",
  capricornio: "Disciplina, ambición y fuerza interior.",
  acuario: "Originalidad, innovación y visión de futuro.",
  piscis: "Imaginación, sensibilidad y compasión.",
};

export const SPRITES = {
  aries: "https://cdn-icons-png.flaticon.com/512/8606/8606251.png",
  tauro: "https://cdn-icons-png.flaticon.com/512/8606/8606286.png",
  geminis: "https://cdn-icons-png.flaticon.com/512/8606/8606268.png",
  cancer: "https://cdn-icons-png.flaticon.com/512/8606/8606262.png",
  leo: "https://cdn-icons-png.flaticon.com/512/8606/8606275.png",
  virgo: "https://cdn-icons-png.flaticon.com/512/8606/8606304.png",
  libra: "https://cdn-icons-png.flaticon.com/512/8606/8606296.png",
  escorpio: "https://cdn-icons-png.flaticon.com/512/8606/8606257.png",
  sagitario: "https://cdn-icons-png.flaticon.com/512/8606/8606291.png",
  capricornio: "https://cdn-icons-png.flaticon.com/512/8606/8606309.png",
  acuario: "https://cdn-icons-png.flaticon.com/512/8606/8606281.png",
  piscis: "https://cdn-icons-png.flaticon.com/512/8606/8606301.png",
};

// --- funciones utilitarias ---
export function dateToMD(dateStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  return { m, d };
}

export function inRange(m, d, [sm, sd], [em, ed]) {
  const afterStart = m > sm || (m === sm && d >= sd);
  const beforeEnd = m < em || (m === em && d <= ed);
  return sm <= em ? afterStart && beforeEnd : afterStart || beforeEnd;
}

export function getZodiac(md) {
  if (!md) return null;
  const { m, d } = md;
  return ZODIAC.find((z) => inRange(m, d, z.start, z.end)) || ZODIAC[9];
}

function seededRandom(seed) {
  let x = 0;
  for (let i = 0; i < seed.length; i++) x = (x * 31 + seed.charCodeAt(i)) >>> 0;
  return () => {
    x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
    return ((x >>> 0) % 1000) / 1000;
  };
}

export function buildDailyHoroscope(signKey, name) {
  const today = new Date();
  const seed = `${signKey}-${name}-${today.getFullYear()}-${today.getMonth()+1}-${today.getDate()}`;
  const rnd = seededRandom(seed);
  const starts = ["Hoy tu enfoque será clave.","La intuición te guiará.","Una conversación abre puertas.","Tu energía atrae oportunidades.","Momento ideal para planear."];
  const middles = [" Evita distracciones."," Atiende lo que te da paz."," Confía en tu experiencia."," Pon límites sanos."," Un gesto de agradecimiento cuenta."];
  const endings = [" En lo profesional, se reconoce tu esfuerzo."," En finanzas, decisiones prudentes rinden."," En lo personal, una charla sincera fortalece vínculos."," Tu creatividad tiene impacto real hoy."," Cerrar pendientes te libera."];
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  return `${pick(starts)}${pick(middles)}${pick(endings)}`;
}
