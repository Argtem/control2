import { NextResponse } from 'next/server';
import { Op } from 'sequelize';
import { sequelize, Venue, Event } from '@/models';


export async function GET() {
  await sequelize.sync();

  // 1. findAll() — все площадки
  const allVenues = await Venue.findAll();

  // 2. findByPk() — мероприятие по id
  const eventById = await Event.findByPk(2);

  // 3. where — недорогие мероприятия
  const cheapEvents = await Event.findAll({
    where: { price: { [Op.lte]: 2000 } },
  });

  // 4. include — мероприятия с площадками
  const eventsWithVenues = await Event.findAll({
    include: [{ model: Venue, as: 'venue' }],
  });

  // 5. create() — создать новую запись
  const created = await Event.create({
    title: 'Выставка современного искусства',
    price: 800,
    venueId: 1,
  });

  return NextResponse.json({
    allVenues,
    eventById,
    cheapEvents,
    eventsWithVenues,
    created,
  });
}