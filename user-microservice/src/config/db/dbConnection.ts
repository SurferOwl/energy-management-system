import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { PostgresError } from "../../utils/errors/postgresError.js";

dotenv.config();

export const sequelizeUser = new Sequelize(String(process.env.USER_DB_URI), {
  dialect: "postgres",
  logging: false,
});

export const connectPostgresDB = async () => {
  try {
    await sequelizeUser.authenticate();
    console.log("✅ Connected to user_db");

    await import("../../models/user.js");

    const alterOption = process.env.NODE_ENV === "development";

    await sequelizeUser.sync({ alter: alterOption });
  } catch (error: any) {
    console.error("❌ Database connection error:", error);
    throw new PostgresError(error.message);
  }
};
