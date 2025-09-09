import { DataSource } from "typeorm";

import dotenv from "dotenv";
import path from "path";

// Load the environment file based on NODE_ENV
const envFile = path.resolve(
  __dirname,
  `../../.env.${process.env.NODE_ENV || "development"}`
);
dotenv.config({ path: envFile });

// Optional: log to check
console.log("DB_USER =", process.env.DB_USER);
console.log("DB_NAME =", process.env.DB_NAME);

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  synchronize: true, // auto-create tables in dev, set to false during migration
  logging: false,
  entities: [path.join(__dirname, "../entities/*.{ts,js}")],
  migrations: ["src/migrations/*.ts"],
  subscribers: [],
});
