import { DataTypes, Model, Optional } from "sequelize";
import { sequelizeDevice } from "../config/db/dbConnection.js";

interface UserDeviceAttributes {
  id: number;
}

interface UserDeviceCreationAttributes extends Optional<UserDeviceAttributes, "id"> { }

export class UserDevice
  extends Model<UserDeviceAttributes, UserDeviceCreationAttributes>
  implements UserDeviceAttributes {
  declare id: number;
}

UserDevice.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    }
  },
  {
    sequelize: sequelizeDevice,
    modelName: "UserDevice",
    tableName: "userDevices",
  }
);
