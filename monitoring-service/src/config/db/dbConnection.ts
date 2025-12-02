import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import { PostgresError } from "../../utils/errors/postgresError.js";

dotenv.config();

export const sequelizeMeasurement = new Sequelize(String(process.env.MEASUREMENT_DB_URI), {
  dialect: "postgres",
  logging: false,
});

export const connectPostgresDB = async () => {
  try {
    await sequelizeMeasurement.authenticate();
    console.log("✅ Connected to measurement_db");

    await import("../../models/measurement.js");
    await import("../../models/hourlyTotal.js");

    const alterOption = process.env.NODE_ENV === "development";

    await sequelizeMeasurement.sync({ alter: alterOption });
  } catch (error: any) {
    console.error("❌ Database connection error:", error);
    throw new PostgresError(error.message);
  }
};
