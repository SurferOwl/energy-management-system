import { DataTypes, Model, Optional } from "sequelize";
import { sequelizeMeasurement } from "../config/db/dbConnection.js";
import argon2 from "argon2";

export interface MeasurementAttributes {
  id: number;
  deviceId: number;
  measurementW: number;
  timestamp: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface MeasurementCreationAttributes extends Optional<MeasurementAttributes, "id"> {}

export class Measurement extends Model<MeasurementAttributes, MeasurementCreationAttributes>
  implements MeasurementAttributes {
  declare id: number;
  declare deviceId: number;
  declare measurementW: number;
  declare timestamp: Date;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;

}

Measurement.init(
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
    measurementW: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      allowNull: false,
    }
  },
  {
    sequelize: sequelizeMeasurement,
    modelName: "Measurement",
    tableName: "measurements",
  }
);
