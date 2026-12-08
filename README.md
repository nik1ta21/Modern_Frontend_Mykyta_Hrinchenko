# Game UI

React-інтерфейс для Game API з Блоку 2
([Spring_Boot_and_REST_API_Mykyta_Hrinchenko](https://github.com/nik1ta21/Spring_Boot_and_REST_API_Mykyta_Hrinchenko)).
Побудований на базовому шаблоні [ui-base-app-next](https://github.com/IvanovAAKh/ui-base-app-next).

## Сторінки

| URL | Опис |
| :--- | :--- |
| `/theGame/games` | Список ігор: фільтр (назва, розробник, рік) на бекенді, пагінація, видалення з підтвердженням |
| `/theGame/game/{id}` | Детальна інформація гри: перегляд і редагування з валідацією |
| `/theGame/game/new` | Створення нової гри |

Фільтр, сторінка і розмір сторінки зберігаються в параметрах URL, тому
не скидаються після перезавантаження сторінки і після повернення зі сторінки гри.

## Запуск

Потрібні Node.js 18 або новіший (перевірено на 22 LTS) і запущений бекенд з Блоку 2.

**1. Бекенд.** Запустіть Game API за інструкцією з його README
(PostgreSQL + `mvn spring-boot:run`). Він має відповідати на `http://localhost:8080/api/developer`.

**2. Фронтенд.** У корені цього проєкту:

```bash
copy .env_example .env   # Windows (cmd/PowerShell); у Linux/macOS: cp .env_example .env
npm install
npm start
```

Відкрийте http://localhost:3050/theGame/games.

Dev-сервер пересилає всі запити `/api/...` на `http://localhost:8080` (див. `src/setupProxy.js`),
тому налаштовувати CORS на бекенді не потрібно. Інша адреса бекенду задається змінною
`GAME_API_URL` у `.env`.

## Структура

- `src/api/games.js` — запити до Game API
- `src/pages/games` — сторінка списку (`containers/GamesList.jsx`, фільтр, рядок списку, діалог видалення)
- `src/pages/game` — сторінка гри (`containers/GameDetails.jsx`, перегляд, форма, валідація в `utils/gameForm.js`)
- `src/components` — обгортки над MUI (додані `Pagination`, `Snackbar` та іконки)
