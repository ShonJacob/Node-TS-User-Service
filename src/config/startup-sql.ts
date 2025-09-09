import fs from "fs";
import path from "path";
import { AppDataSource } from "./database";

export const runStartupSql = async () => {
  const filePath = path.join(__dirname, "../../data.sql");
  const sql = fs.readFileSync(filePath, "utf8");
  const statements = sql
    .split(";")
    .map((stmt) => stmt.trim())
    .filter((stmt) => stmt.length > 0);

  for (const stmt of statements) {
    await AppDataSource.query(stmt);
  }
  console.log("✅ Startup SQL script executed");
};
