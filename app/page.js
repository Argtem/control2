import Link from 'next/link';
import { sequelize, Venue, Event } from '@/models';


export default async function Home() {
  await sequelize.sync();

  const events = await Event.findAll({
    include: [{ model: Venue, as: 'venue' }],
    order: [['id', 'ASC']],
  });

  return (
    <main style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Афиша мероприятий</h1>

      <p>
        <Link href="/api/seed">1. Заполнить БД (/api/seed)</Link>
        {' | '}
        <Link href="/api/queries">2. Выполнить запросы (/api/queries)</Link>
      </p>

      <h2>Мероприятия</h2>

      {events.length === 0 ? (
        <p>Данных нет. Сначала откройте <Link href="/api/seed">/api/seed</Link>.</p>
      ) : (
        <ul>
          {events.map((e) => (
            <li key={e.id}>
              <strong>{e.title}</strong> — {e.price} ₽ — {e.venue?.name} ({e.venue?.city})
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}