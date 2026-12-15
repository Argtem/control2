import { NextResponse } from 'next/server';
import { sequelize, Venue, Event } from '@/models';


export async function GET() {
  await sequelize.sync({ force: true });

  const venues = await Venue.bulkCreate([
    { name: 'Крокус Сити Холл', city: 'Москва' },
    { name: 'Ледовый дворец', city: 'Санкт-Петербург' },
    { name: 'Театр оперы и балета', city: 'Казань' },
    { name: 'Филармония', city: 'Екатеринбург' },
  ]);

  await Event.bulkCreate([
    { title: 'Рок-фестиваль', price: 3500, venueId: venues[0].id },
    { title: 'Хоккейный матч', price: 1500, venueId: venues[1].id },
    { title: 'Балет "Лебединое озеро"', price: 2500, venueId: venues[2].id },
    { title: 'Симфонический концерт', price: 1200, venueId: venues[3].id },
    { title: 'Стендап-шоу', price: 2000, venueId: venues[0].id },
  ]);

  return NextResponse.json({ ok: true, message: 'DB seeded' });
}