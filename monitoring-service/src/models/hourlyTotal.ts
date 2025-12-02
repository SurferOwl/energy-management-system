import { DataTypes, Model, Optional } from "sequelize";
import { sequelizeMeasurement } from "../config/db/dbConnection.js";

export interface HourlyTotalAttributes {
  id: number;
  deviceId: number;
  hourStart: Date;
  totalW: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface HourlyTotalCreationAttributes extends Optional<HourlyTotalAttributes, "id"> {}

export class HourlyTotal
  extends Model<HourlyTotalAttributes, HourlyTotalCreationAttributes>
  implements HourlyTotalAttributes
{
  declare id: number;
  declare deviceId: number;
  declare hourStart: Date;
  declare totalW: number;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

HourlyTotal.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    deviceId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "deviceMeasurements", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    hourStart: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    totalW: {
      type: DataTypes.FLOAT,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize: sequelizeMeasurement,
    modelName: "HourlyTotal",
    tableName: "hourly_totals",
    indexes: [
      { unique: true, fields: ["deviceId", "hourStart"] },
    ],
  }
);
