import request from "supertest";
import { AppDataSource } from "../../src/config/database";
import { runStartupSql } from "../../src/config/startup-sql";
import express from "express";
import * as userService from "../../src/services/userService";
import * as userController from "../../src/controllers/userController";
import { globalExceptionHandler } from "../../src/middlewares/globalExceptionHandler";

const app = express();
app.use(express.json());

// Routes for testing
app.post("/users/createUser", userController.createUser);
app.get("/users/getUsers", userController.getUsers);
app.get("/users/getUser/:id", userController.getUserById);
app.delete("/users/:id", userController.deleteUser);

// Add global error handler **after all routes**
app.use(globalExceptionHandler);

describe("User Integration Test", () => {
  beforeAll(async () => {
    await AppDataSource.initialize();
    await runStartupSql(); // 👈 seeds roles/admin/etc. automatically
  });

  afterAll(async () => {
    await AppDataSource.destroy();
  });

  it("should create a user with role USER", async () => {
    const res = await request(app).post("/users/createUser").send({
      firstName: "Shon",
      lastName: "Yakult",
      password: "young123",
      phoneNumber: "12312311",
      email: "test@gmail.com",
      eid: "784199335431732",
    });

    expect(res.status).toBe(201);
    expect(res.body.roles).toContain("USER");
  });
});
