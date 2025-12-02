import { DataTypes, Model, Optional } from "sequelize";
import { sequelizeMeasurement } from "../config/db/dbConnection.js";

interface DeviceMeasurementAttributes {
  id: number;
  maxConsumption: number;
}

interface DeviceMeasurementCreationAttributes extends Optional<DeviceMeasurementAttributes, "id"> { }

export class DeviceMeasurement
  extends Model<DeviceMeasurementAttributes, DeviceMeasurementCreationAttributes>
  implements DeviceMeasurementAttributes {
  declare id: number;
  declare maxConsumption: number;
}

DeviceMeasurement.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    maxConsumption: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize: sequelizeMeasurement,
    modelName: "DeviceMeasurement",
    tableName: "deviceMeasurements",
  }
);
