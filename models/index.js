// models/index.js
import { Sequelize } from 'sequelize';
import sqlite3 from 'sqlite3';
import VenueModel from './Venue';
import EventModel from './Event';

const g = globalThis;

export const sequelize =
  g.__sequelize ||
  new Sequelize({
    dialect: 'sqlite',
    dialectModule: sqlite3,
    storage: './database.sqlite',
    logging: false,
  });


const Venue = VenueModel(sequelize);
const Event = EventModel(sequelize);


Venue.hasMany(Event, { foreignKey: 'venueId', as: 'events' });
Event.belongsTo(Venue, { foreignKey: 'venueId', as: 'venue' });

if (process.env.NODE_ENV !== 'production') {
  g.__sequelize = sequelize;
}

export { sequelize, Venue, Event };