import { DataTypes, Model, Optional } from "sequelize";
import { sequelizeUser } from "../config/db/dbConnection.js";
import argon2 from "argon2";

export interface UserAttributes {
  id: number;
  firstName: string;
  lastName: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserCreationAttributes extends Optional<UserAttributes, "id"> {}

export class User extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes {
  declare id: number;
  declare firstName: string;
  declare lastName: string;
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;

}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    }
  },
  {
    sequelize: sequelizeUser,
    modelName: "User",
    tableName: "users",
  }
);
