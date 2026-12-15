# Контрольная точка №3 — Модели Sequelize (Next.js)

**Вариант №44: Афиша мероприятий**  
Сущности из таблицы: `Event`, `Venue`, `Ticket`.  
Реализованы модели **`Venue`** и **`Event`** со связью **1:N**.

## Стек
- Next.js (App Router)
- Sequelize
- SQLite3

## Модели и связь
- `Venue` — `name` (STRING, notNull, unique), `city` (STRING, notNull)
- `Event` — `title` (STRING, notNull), `price` (INTEGER, notNull), `venueId` (FK)

Связь 1:N:
- `Venue.hasMany(Event, { foreignKey: 'venueId', as: 'events' })`
- `Event.belongsTo(Venue, { foreignKey: 'venueId', as: 'venue' })`

## Запуск
```bash
npm install
npm run dev