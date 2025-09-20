import request from "supertest";
import express from "express";
import * as userService from "../../src/services/userService";
import * as userController from "../../src/controllers/userController";
import { globalExceptionHandler } from "../../src/middlewares/globalExceptionHandler";
// import * as classValidator from "class-validator";

const app = express();
app.use(express.json());

// Routes for testing
app.post("/users/createUser", userController.createUser);
app.get("/users/getUsers", userController.getUsers);
app.get("/users/getUser/:id", userController.getUserById);
app.delete("/users/:id", userController.deleteUser);

// Add global error handler **after all routes**
app.use(globalExceptionHandler);
// Mock service methods
jest.mock("../../src/services/userService");
// jest.spyOn(classValidator, "validate").mockResolvedValue([]);

describe("User Controller", () => {
  let consoleSpy: jest.SpyInstance;

  beforeAll(() => {
    consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterAll(() => {
    consoleSpy.mockRestore();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create a user", async () => {
    //mocking the createUser method from service
    (userService.createUser as jest.Mock).mockResolvedValue({
      userId: 1,
      firstName: "Shon",
      lastName: "Yakult",
      email: "test@gmail.com",
      phoneNumber: "12312311",
      roles: [{ id: 2, name: "USER", users: [] }], // Role entity shape
      eid: "784199335431732",
    });

    //request here is supertest
    //app is an Express instance, not a running server.
    //Supertest can call the routes directly in-memory, without starting app.listen() or hitting localhost:8080.
    const res = await request(app).post("/users/createUser").send({
      firstName: "Shon",
      lastName: "Yakult",
      password: "young123",
      phoneNumber: "12312311",
      email: "test@gmail.com",
      eid: "784199335431732",
    });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      userId: 1,
      firstName: "Shon",
      lastName: "Yakult",
      email: "test@gmail.com",
      phoneNumber: "12312311",
      roles: ["USER"],
      eid: "784199335431732",
    });
    expect(userService.createUser).toHaveBeenCalledWith({
      firstName: "Shon",
      lastName: "Yakult",
      password: "young123",
      phoneNumber: "12312311",
      email: "test@gmail.com",
      eid: "784199335431732",
    });
  });

  it("should fetch all users", async () => {
    (userService.getUsers as jest.Mock).mockResolvedValue([
      {
        userId: 1,
        firstName: "Shon",
        lastName: "Jacob",
        email: "shon@example.com",
        phoneNumber: "971515151373",
        roles: ["USER"],
        eid: "784197335431728",
      },
      {
        userId: 2,
        firstName: "Alice",
        lastName: "Johnson",
        email: "alice@example.com",
        phoneNumber: "971515151374",
        roles: ["USER"],
        eid: "784199335431731",
      },
    ]);

    const res = await request(app).get("/users/getUsers");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      {
        userId: 1,
        firstName: "Shon",
        lastName: "Jacob",
        email: "shon@example.com",
        phoneNumber: "971515151373",
        roles: ["USER"],
        eid: "784197335431728",
      },
      {
        userId: 2,
        firstName: "Alice",
        lastName: "Johnson",
        email: "alice@example.com",
        phoneNumber: "971515151374",
        roles: ["USER"],
        eid: "784199335431731",
      },
    ]);
    expect(userService.getUsers).toHaveBeenCalled();
  });

  it("should fetch user by id", async () => {
    (userService.getUserById as jest.Mock).mockResolvedValue({
      userId: 2,
      firstName: "Alice",
      lastName: "Johnson",
      email: "alice@example.com",
      phoneNumber: "971515151374",
      roles: ["USER"],
      eid: "784199335431731",
    });

    const res = await request(app).get("/users/getUser/2");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      userId: 2,
      firstName: "Alice",
      lastName: "Johnson",
      email: "alice@example.com",
      phoneNumber: "971515151374",
      roles: ["USER"],
      eid: "784199335431731",
    });
    expect(userService.getUserById).toHaveBeenCalledWith(2);
  });

  it("should return 500 if userID doesnt exist", async () => {
    (userService.getUserById as jest.Mock).mockRejectedValue(
      new Error("User with ID 99 not found")
    );

    const res = await request(app).get("/users/getUser/99"); // path must match route

    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      status: "error",
      message: "User with ID 99 not found",
    });
  });

  it("should delete user", async () => {
    (userService.deleteUser as jest.Mock).mockResolvedValue({});

    const res = await request(app).delete("/users/1");

    expect(res.status).toBe(204);
    expect(res.body).toEqual({});
    expect(userService.deleteUser).toHaveBeenCalledWith(1);
  });

  it("should return 500 if deleting non-existing user", async () => {
    (userService.deleteUser as jest.Mock).mockRejectedValue(
      new Error("User not found")
    );

    const res = await request(app).delete("/users/99");

    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      status: "error",
      message: "Failed to delete user",
      details: "User not found",
    });
  });
});
