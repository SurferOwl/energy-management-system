import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { PostgresError } from "../../utils/errors/postgresError.js";

dotenv.config();

export const sequelizeAuth = new Sequelize(String(process.env.AUTH_DB_URI), {
  dialect: "postgres",
  logging: false,
});

export const connectPostgresDB = async () => {
  try {
    await sequelizeAuth.authenticate();
    console.log("✅ Connected to auth_db");

    await import("../../models/auth.js");

    const alterOption = process.env.NODE_ENV === "development";

    await sequelizeAuth.sync({ alter: alterOption });
  } catch (error: any) {
    console.error("❌ Database connection error:", error);
    throw new PostgresError(error.message);
  }
};
