import "reflect-metadata";
import dotenv from "dotenv";
// Load environment-specific .env file
const envFile = `.env.${process.env.NODE_ENV || "development"}`;
dotenv.config({ path: envFile });

import express from "express";
import cors from "cors";
import { AppDataSource } from "./config/database";
import userRoutes from "./routes/userRoutes";
import { runStartupSql } from "./config/startup-sql";
import { globalExceptionHandler } from "./middlewares/GlobalExceptionHandler";
const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("../swagger");

const app = express();
app.use(cors());
app.use(express.json());

// Serve Swagger documentation
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

app.use("/users", userRoutes);

//Healthcheck API
app.get("/health", (req, res) => res.send("OK"));

//global exception handler
app.use(globalExceptionHandler);

AppDataSource.initialize()
  .then(async () => {
    console.log(
      `Database connected to ${process.env.DB_NAME} on port ${process.env.DB_PORT}`
    );
    // Only run data.sql if not in production
    if (
      process.env.NODE_ENV === "development" ||
      process.env.NODE_ENV === "test"
    ) {
      await runStartupSql();
    }
    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
      console.log("Swagger docs at http://localhost:3000/api-docs");
    });
  })
  .catch((error) => console.log("DB connection error: ", error));
