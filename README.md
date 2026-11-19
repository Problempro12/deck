# Deck

Каталог HTML-презентаций для вуза. Прод: [https://deck.kpit.pw](https://deck.kpit.pw)

## Возможности

- Список презентаций (название + дата)
- Плеер со сценой **16:9** (опционально 4:3)
- Темы колоды: `dark-academic`, `light-seminar`, `code-demo`
- Полноэкран **F**, обзор слайдов **O**, лазер **L** (или зажать мышь)
- Deep-link на слайд: `/p/welcome?s=3`
- Доклад на телефон: `/p/<slug>/notes` — я генерирую текст выступления
- Пульт: кнопки в докладе синхронно листают слайды на проекторе (`/api/sync`)
- PWA / offline после первого визита
- Favicon + Open Graph превью для мессенджеров


## Локально

```bash
npm install
npm run dev
npm test
npm run build
```

## Новая презентация

1. Добавь метаданные в `src/data/presentations.ts`
2. Создай колоду в `src/decks/<slug>/index.tsx`
3. Зарегистрируй в `src/decks/registry.ts`

## Деплой

См. `ops/README.md`. GitHub Actions → rsync `dist/` на FastPanel.
