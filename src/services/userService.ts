import { NextFunction } from "express";
import { AppDataSource } from "../config/database";
import { User } from "../entities/UserEntity";
import { UserResponseDTO } from "../models/user/UserResponseDTO";
import { createUserRepository } from "../repository/UserRepository";
import { Role } from "../entities/RoleEntity";
import { RoleName } from "../models/enums/RoleName";
import bcrypt from "bcryptjs";

const userRepository = createUserRepository(AppDataSource.getRepository(User));
const roleRepository = AppDataSource.getRepository(Role);

export const createUser = async (data: Partial<User>) => {
  // Hash password
  data.password = await bcrypt.hash(data.password!, 10);
  // Always assign default USER role
  const defaultRole = await roleRepository.findOneBy({ name: RoleName.USER });
  if (!defaultRole) throw new Error('Default role "USER" not found');

  data.roles = [defaultRole];

  const user = userRepository.create(data); //optional step to create an entity
  return await userRepository.save(user);
};

export const getUsers = async (next: NextFunction) => {
  try {
    const users = await userRepository.find({ relations: ["roles"] });
    // Map roles to role names only
    return users.map(
      (user) =>
        new UserResponseDTO(
          user.userId,
          user.firstName,
          user.lastName,
          user.email,
          user.phoneNumber,
          user.roles.map((role) => role.name),
          user.eid
        )
    );
  } catch (error) {
    // console.error("Service error in getUsers:", error);
    // throw error;
    next(error);
  }
};

export const getUserById = async (userId: number): Promise<UserResponseDTO> => {
  const user = await userRepository.findOne({
    where: { userId },
    relations: ["roles"], // ensure roles are loaded
  });

  if (!user) {
    throw new Error(`User with ID ${userId} not found`);
  }

  return new UserResponseDTO(
    user.userId,
    user.firstName,
    user.lastName,
    user.email,
    user.phoneNumber,
    user.roles.map((role) => role.name),
    user.eid
  );
};

export const deleteUser = async (userId: number) => {
  return await userRepository.delete(userId);
};
