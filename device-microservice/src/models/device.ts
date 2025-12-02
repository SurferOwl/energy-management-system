import { DataTypes, Model, Optional } from "sequelize";
import { sequelizeDevice } from "../config/db/dbConnection.js";

interface DeviceAttributes {
  id: number;
  userId: number;
  name: string;
  maxConsumption: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface DeviceCreationAttributes extends Optional<DeviceAttributes, "id"> { }

export class Device
  extends Model<DeviceAttributes, DeviceCreationAttributes>
  implements DeviceAttributes {
  declare id: number;
  declare userId: number;
  declare name: string;
  declare maxConsumption: number;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;

  public toJSON() {
    const attributes: any = { ...this.get() };
    return attributes;
  }
}

Device.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "userDevices", key: "id" },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    maxConsumption: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: { min: 0 },
    }
  },
  {
    sequelize: sequelizeDevice,
    modelName: "Device",
    tableName: "devices",
  }
);
