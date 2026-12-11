/**
 * «Скважина»: палитра из минералов, цвет несёт смысл.
 *   охра      — модель предложила (гипотеза, кандидат)
 *   малахит   — подтверждено опытом или независимой проверкой
 *   киноварь  — ошибка, не подтверждено, риск
 *   азурит    — решение и подпись человека (синий Горного)
 */
export const C = {
  chalk: '#EEF1F0',
  chalk2: '#E1E7E5',
  chalk3: '#CBD5D2',
  graphite: '#0F1A21',
  graphite2: '#16262F',
  graphite3: '#243A45',

  ink: '#0F1A21',
  mute: '#46575E',
  onDark: '#EAF0EE',
  onDarkMute: '#A3B6BC',

  azurite: '#104862',
  azuriteSoft: '#4B9CC0',
  malachite: '#0E7A5A',
  malachiteSoft: '#47D0A4',
  ochre: '#D9A23B',
  ochreInk: '#85560A',
  cinnabar: '#C8412B',
  cinnabarInk: '#A93220',
  cinnabarSoft: '#F07A62',
} as const

/** Размеры шрифта на холсте 1280×720 (в пикселях). Меньше 18 не бывает. */
export const T = {
  hero: 84,
  h1: 54,
  lead: 34,
  body: 30,
  small: 26,
  label: 22,
  micro: 18,
} as const

export const F = {
  display: "'Geologica Variable', 'Geologica', 'Segoe UI', system-ui, sans-serif",
  serif: "'Literata Variable', 'Literata', Georgia, 'Times New Roman', serif",
  mono: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace",
} as const

export const CANVAS = { width: 1280, height: 720 } as const
