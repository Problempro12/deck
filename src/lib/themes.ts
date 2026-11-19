export type DeckThemeId = 'dark-academic' | 'light-seminar' | 'code-demo'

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
    shell: 'bg-[#14161c] text-white',
    eyebrow: 'text-[#f0d5c4]',
    title: 'text-white',
    body: 'text-white/75',
    stageChrome: 'bg-[#0c0d10] text-[#f3efe6]',
  },
  'light-seminar': {
    id: 'light-seminar',
    label: 'Light seminar',
    shell: 'bg-[#f7f3ea] text-[#17140f]',
    eyebrow: 'text-[#a85a2a]',
    title: 'text-[#17140f]',
    body: 'text-[#4d463c]',
    stageChrome: 'bg-[#ebe4d6] text-[#17140f]',
  },
  'code-demo': {
    id: 'code-demo',
    label: 'Code demo',
    shell: 'bg-[#0b1220] text-[#e6edf7]',
    eyebrow: 'text-[#5eead4]',
    title: 'text-[#e6edf7]',
    body: 'text-[#9fb0c7]',
    stageChrome: 'bg-[#060a12] text-[#e6edf7]',
  },
}

export function getTheme(id: DeckThemeId | undefined): DeckTheme {
  return DECK_THEMES[id ?? 'dark-academic']
}
