export type DeckThemeId = 'dark-academic' | 'light-seminar' | 'code-demo' | 'loss-ledger'

export type DeckTheme = {
  id: DeckThemeId
  label: string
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
    shell: 'bg-[#0b0d14] text-[#eef0f5]',
    eyebrow: 'text-[#e2b13c]',
    title: 'text-[#eef0f5]',
    body: 'text-[#a3a9b8]',
    stageChrome: 'bg-[#07080d] text-[#eef0f5]',
  },
  'light-seminar': {
    id: 'light-seminar',
    label: 'Light seminar',
    shell: 'bg-[#f5f7fa] text-[#111827]',
    eyebrow: 'text-[#8a6a12]',
    title: 'text-[#111827]',
    body: 'text-[#4b5565]',
    stageChrome: 'bg-[#eceff4] text-[#111827]',
  },
  'code-demo': {
    id: 'code-demo',
    label: 'Code demo',
    shell: 'bg-[#07080d] text-[#e6edf7]',
    eyebrow: 'text-[#5eead4]',
    title: 'text-[#e6edf7]',
    body: 'text-[#9fb0c7]',
    stageChrome: 'bg-[#05060a] text-[#e6edf7]',
  },
  'loss-ledger': {
    id: 'loss-ledger',
    label: 'Loss ledger',
    shell: 'bg-[#121916] text-[#f3efe4]',
    eyebrow: 'text-[#ff5a3c]',
    title: 'text-[#f3efe4]',
    body: 'text-[#c9c2b2]',
    stageChrome: 'bg-[#0c100e] text-[#f3efe4]',
  },
}

export function getTheme(id: DeckThemeId | undefined): DeckTheme {
  return DECK_THEMES[id ?? 'dark-academic']
}
