import { DataTypes } from 'sequelize';

export default function (sequelize) {
  return sequelize.define('Venue', {
    name: { type: DataTypes.STRING, allowNull: false, unique: true },
    city: { type: DataTypes.STRING, allowNull: false },
  }, { tableName: 'venues' });
}