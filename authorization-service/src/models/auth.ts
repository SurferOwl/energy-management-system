import { DataTypes, Model, Optional } from "sequelize";
import { sequelizeAuth } from "../config/db/dbConnection.js";
import argon2 from "argon2";

export interface AuthAttributes {
  id: number;
  username: string;
  password: string;
  role: "admin" | "client";
}

export interface AuthCreationAttributes extends Optional<AuthAttributes, "id"> { }

export class Auth extends Model<AuthAttributes, AuthCreationAttributes>
  implements AuthAttributes {
  declare id: number;
  declare username: string;
  declare password: string;
  declare role: "admin" | "client";

  public async verifyPassword(plainPassword: string): Promise<boolean> {
    return await argon2.verify(this.password, plainPassword);
  }

  public toJSON() {
    const attributes: any = { ...this.get() };
    delete attributes.password;
    return attributes;
  }
}

Auth.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("admin", "client"),
      allowNull: false,
      defaultValue: "client",
    }
  },
  {
    sequelize: sequelizeAuth,
    modelName: "Auth",
    tableName: "authorization",
  }
);
