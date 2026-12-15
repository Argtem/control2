import { DataTypes } from 'sequelize';

export default function (sequelize) {
  return sequelize.define('Event', {
    title: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false },
    venueId: { type: DataTypes.INTEGER, allowNull: false },
  }, { tableName: 'events' });
}