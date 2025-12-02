import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { PostgresError } from "../../utils/errors/postgresError.js";

dotenv.config();

export const sequelizeDevice = new Sequelize(String(process.env.DEVICE_DB_URI), {
  dialect: "postgres",
  logging: false,
});

export const connectPostgresDB = async () => {
  try {
    await sequelizeDevice.authenticate();
    console.log("✅ Connected to device_db");

    await import("../../models/device.js");

    const alterOption = process.env.NODE_ENV === "development";
    await sequelizeDevice.sync({ alter: alterOption });

  } catch (error: any) {
    console.error("❌ Database connection error:", error);
    throw new PostgresError(error.message);
  }
};
