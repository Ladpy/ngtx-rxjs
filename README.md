# Домашнее задание «11. RxJS»

[![Build and Deploy](https://github.com/<USERNAME>/ntlg-rxjs/actions/workflows/deploy.yml/badge.svg)](https://github.com/<USERNAME>/ntlg-rxjs/actions/workflows/deploy.yml)

**GitHub Pages:** https://Ladpy.github.io/ntlg-rxjs/

## Задачи

| Задача | Страница | Код |
|---|---|---|
| Polling | `polling.html` | [`src/polling`](src/polling) |
| Posts with comments* | `posts.html` | [`src/posts`](src/posts) |
| Project Management Dashboard* | `dashboard.html` | [`src/dashboard`](src/dashboard) |

### Polling
- `interval` + `ajax.getJSON` опрашивают `GET /messages/unread` каждые 5 секунд.
- Ошибки (сервер недоступен, код ответа не 200) через `catchError` превращаются в пустой список — как будто новых сообщений нет.
- Новые сообщения добавляются сверху, старые не удаляются; `subject` обрезается до 15 символов + `...`; дата в формате `ЧЧ:ММ ДД.ММ.ГГГГ`.

### Posts with comments
- `GET /posts/latest` → `switchMap` → `forkJoin` запросов `GET /posts/:id/comments/latest` для каждого поста; в `subscribe` приходят посты уже с комментариями.

### Project Management Dashboard
- `Store` на `Subject` + `scan` + `BehaviorSubject`; данные хранятся в памяти.
- Виджеты `StatsWidget` и `TasksWidget` получают `Store` через конструктор и ничего не знают друг о друге. Отметка задачи сразу обновляет счётчик открытых задач.

## Сервер

Каталог [`server`](server) — Express + [@faker-js/faker](https://www.npmjs.com/package/@faker-js/faker):

- `GET /messages/unread`
- `GET /posts/latest`
- `GET /posts/:id/comments/latest`

## Локальный запуск

```bash
npm install
npm install --prefix server

npm run server   # сервер на http://localhost:7070
npm start        # фронтенд на http://localhost:8080
```

Сборка: `npm run build` (результат в `dist`).
