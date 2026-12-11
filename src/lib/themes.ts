export type DeckThemeId =
  | 'dark-academic'
  | 'light-seminar'
  | 'code-demo'
  | 'loss-ledger'
  | 'court-gold'
  | 'north-frost'
  | 'iron-pair'
  | 'state-seal'
  | 'light-gorny'
  | 'borehole'

export type DeckTheme = {
  id: DeckThemeId
  label: string
  /** Hex accent for catalog dots and chrome outside the stage shell */
  accent: string
  shell: string
  eyebrow: string
  title: string
  body: string
  stageChrome: string
}

export const DECK_THEMES: Record<DeckThemeId, DeckTheme> = {
  'dark-academic': {
    id: 'dark-academic',
    label: 'Dark academic',
    accent: '#e2b13c',
    shell: 'bg-[#0b0d14] text-[#eef0f5]',
    eyebrow: 'text-[#e2b13c]',
    title: 'text-[#eef0f5]',
    body: 'text-[#a3a9b8]',
    stageChrome: 'bg-[#07080d] text-[#eef0f5]',
  },
  'light-seminar': {
    id: 'light-seminar',
    label: 'Light seminar',
    accent: '#8a6a12',
    shell: 'bg-[#f5f7fa] text-[#111827]',
    eyebrow: 'text-[#8a6a12]',
    title: 'text-[#111827]',
    body: 'text-[#4b5565]',
    stageChrome: 'bg-[#eceff4] text-[#111827]',
  },
  'code-demo': {
    id: 'code-demo',
    label: 'Code demo',
    accent: '#5eead4',
    shell: 'bg-[#07080d] text-[#e6edf7]',
    eyebrow: 'text-[#5eead4]',
    title: 'text-[#e6edf7]',
    body: 'text-[#9fb0c7]',
    stageChrome: 'bg-[#05060a] text-[#e6edf7]',
  },
  'loss-ledger': {
    id: 'loss-ledger',
    label: 'Loss ledger',
    accent: '#ff5a3c',
    shell: 'bg-[#121916] text-[#f3efe4]',
    eyebrow: 'text-[#ff5a3c]',
    title: 'text-[#f3efe4]',
    body: 'text-[#c9c2b2]',
    stageChrome: 'bg-[#0c100e] text-[#f3efe4]',
  },
  'court-gold': {
    id: 'court-gold',
    label: 'Court gold',
    accent: '#e4c27a',
    shell: 'bg-[#16110d] text-[#f6f0e6]',
    eyebrow: 'text-[#e4c27a]',
    title: 'text-[#f6f0e6]',
    body: 'text-[#cbbda8]',
    stageChrome: 'bg-[#100c09] text-[#f6f0e6]',
  },
  'north-frost': {
    id: 'north-frost',
    label: 'North frost',
    accent: '#9fd0ff',
    shell: 'bg-[#070d1c] text-[#e7eef8]',
    eyebrow: 'text-[#9fd0ff]',
    title: 'text-[#e7eef8]',
    body: 'text-[#a9b7cc]',
    stageChrome: 'bg-[#050914] text-[#e7eef8]',
  },
  'iron-pair': {
    id: 'iron-pair',
    label: 'Iron pair',
    accent: '#e0a45a',
    shell: 'bg-[#14110e] text-[#f4efe6]',
    eyebrow: 'text-[#e0a45a]',
    title: 'text-[#f4efe6]',
    body: 'text-[#cbbba6]',
    stageChrome: 'bg-[#0e0c0a] text-[#f4efe6]',
  },
  'state-seal': {
    id: 'state-seal',
    label: 'State seal',
    accent: '#d8b26a',
    shell: 'bg-[#0b1323] text-[#f4f6fa]',
    eyebrow: 'text-[#d8b26a]',
    title: 'text-[#f4f6fa]',
    body: 'text-[#b8c4d9]',
    stageChrome: 'bg-[#070d18] text-[#f4f6fa]',
  },
  'light-gorny': {
    id: 'light-gorny',
    label: 'Light Gorny',
    accent: '#104862',
    shell: 'bg-[#f4f7fa] text-[#102536]',
    eyebrow: 'text-[#104862]',
    title: 'text-[#102536]',
    body: 'text-[#3d5363]',
    stageChrome: 'bg-[#e8eef3] text-[#102536]',
  },
  borehole: {
    id: 'borehole',
    label: 'Borehole',
    accent: '#d9a23b',
    shell: 'bg-[#eef1f0] text-[#0f1a21]',
    eyebrow: 'text-[#104862]',
    title: 'text-[#0f1a21]',
    body: 'text-[#4a5b62]',
    stageChrome: 'bg-[#0b1319] text-[#eaf0ee]',
  },
}

export function getTheme(id: DeckThemeId | undefined): DeckTheme {
  return DECK_THEMES[id ?? 'dark-academic']
}

export function getThemeAccent(id: DeckThemeId | undefined): string {
  return getTheme(id).accent
}
