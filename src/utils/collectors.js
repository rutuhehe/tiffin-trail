// One place that decides each collector's colour, so the table, route card,
// selector button and map line always match. Red and orange are left out on purpose:
// they already mean "blocked" and "warning".
const COLLECTOR_COLORS = [
  '#2e6be6', // blue
  '#b83280', // magenta
  '#6d45c4', // violet
  '#0369a1', // ocean blue
  '#8a6244', // clay brown
  '#86307a', // plum
  '#3b429f', // indigo
  '#4a5d70', // slate
];

export function collectorColor(id) {
  const index = Math.abs(Number(id) - 1) % COLLECTOR_COLORS.length;
  return COLLECTOR_COLORS[index] ?? COLLECTOR_COLORS[0];
}

export function initials(name) {
  const words = String(name ?? '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '?';
  const last = words.length > 1 ? words[words.length - 1][0] : '';
  return `${words[0][0]}${last}`.toUpperCase();
}
