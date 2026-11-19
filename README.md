# Deck

Каталог HTML-презентаций для вуза. Прод: [https://deck.kpit.pw](https://deck.kpit.pw)

## Возможности

- Список презентаций (название + дата)
- Плеер со сценой **16:9** (опционально 4:3)
- Полноэкран: кнопка или клавиша **F**
- Навигация: ←/→, пробел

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
