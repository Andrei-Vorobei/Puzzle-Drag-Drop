# Project DnD — Puzzle Drag & Drop

Небольшой проект-пазл на React + Vite с реализацией перетаскивания фрагментов.

## Быстрый старт

Требования:
- Node.js (рекомендуется v16+)

Установка зависимостей:

```bash
npm install
```

Запуск в режиме разработки:

```bash
npm start
# или
npm run dev
```

Сборка для продакшена:

```bash
npm run build
```

## Структура проекта

- `index.html` — точка входа
- `src/main.jsx` — инициализация React
- `src/index.css` — глобальные стили
- `src/components/` — React-компоненты
  - `app/app.jsx` — главный компонент приложения (пазл, сетка и источник фрагментов)
  - `draggable-item/draggable-item.jsx` — компонент фрагмента, который можно перетаскивать
  - `drop-target/drop-target.jsx` — ячейка-приёмник для фрагментов
- `src/images/` — изображения пазла

## Как пользоваться

- В левой части — источник фрагментов.
- Перетащите фрагмент в нужную ячейку сетки справа.
- В демо используются заглушки изображений в `src/images`.

## Разработка

- Код написан с использованием функциональных компонентов и хуков React.
- Компоненты отделены в папки под `src/components`.

## Куда смотреть в коде

- Главная логика инициализации элементов — [src/components/app/app.jsx](src/components/app/app.jsx)
- Компонент перетаскиваемого фрагмента — [src/components/draggable-item/draggable-item.jsx](src/components/draggable-item/draggable-item.jsx)
- Компонент приёмника — [src/components/drop-target/drop-target.jsx](src/components/drop-target/drop-target.jsx)

## Вклад

Пулл-реквесты приветствуются. Открывайте issue для обсуждения крупных изменений.

## Лицензия

MIT
