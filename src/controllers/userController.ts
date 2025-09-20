import { NextFunction, Request, Response } from "express";
import * as userService from "../services/userService";
import { ErrorResponse } from "../models/ErrorResponse";
import { CreateUserDto } from "../models/user/CreateUserDTO";
import { validate } from "class-validator";
import { UserResponseDTO } from "../models/user/UserResponseDTO";

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a user
 *     description: Create a new user with USER role
 *     responses:
 *       200:
 *         description: A JSON object with user data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateUser'
 *       400:
 *         description: Failed to create user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 */
export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userDto = Object.assign(new CreateUserDto(), req.body);
  const errors = await validate(userDto);
  if (errors.length > 0) {
    const formattedErrors = errors.map((err) => ({
      field: err.property,
      constraints: err.constraints,
    }));
    return res
      .status(400)
      .json({ message: "Validation failed", errors: formattedErrors });
  }

  try {
    const user = await userService.createUser(req.body);

    // Convert saved User entity to DTO
    const userResponse = new UserResponseDTO(
      user.userId,
      user.firstName,
      user.lastName,
      user.email,
      user.phoneNumber,
      user.roles.map((role) => role.name), // map Role entities to string names
      user.eid
    );
    res.status(201).json(userResponse);
  } catch (error) {
    console.error("Error creating user:", error);
    const errorResponse = new ErrorResponse(
      "Failed to create user",
      error instanceof Error ? error.message : String(error)
    );

    res.status(400).json(errorResponse);
  }
};

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Retrieve all users
 *     description: Returns a list of all users including their roles
 *     responses:
 *       200:
 *         description: A JSON array of user objects with roles
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 */
export const getUsers = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await userService.getUsers(next);
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    const errorResponse = new ErrorResponse(
      "Failed to fetch users",
      error instanceof Error ? error.message : String(error)
    );

    res.status(500).json(errorResponse);
  }
};

/**
 * @swagger
 * /users/:id:
 *   get:
 *     summary: Retrieve user by ID
 *     description: Return user if exists, else error
 *     responses:
 *       200:
 *         description: A user JSON object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 */
export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = Number(req.params.id); // 👈 take from path params

    if (isNaN(userId)) {
      return res
        .status(400)
        .json(new ErrorResponse("Invalid user id", "id must be a number"));
    }

    const user = await userService.getUserById(userId);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

/**
 * @swagger
 * /users/:id:
 *   delete:
 *     summary: Delete user by ID
 *     description: Returns empty body with 204, else error
 *     responses:
 *       204:
 *         description: {}
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *
 */
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.params.id); // 👈 take from path params

    if (isNaN(userId)) {
      return res
        .status(400)
        .json(new ErrorResponse("Invalid user id", "id must be a number"));
    }
    await userService.deleteUser(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting user:", error);

    const errorResponse = new ErrorResponse(
      "Failed to delete user",
      error instanceof Error ? error.message : String(error)
    );

    res.status(500).json(errorResponse);
  }
};
