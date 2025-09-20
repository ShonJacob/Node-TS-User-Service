import { NextFunction } from "express";
import { AppDataSource } from "../config/database";
import { User } from "../entities/UserEntity";
import { UserResponseDTO } from "../models/user/UserResponseDTO";
import { createUserRepository } from "../repository/UserRepository";
import { Role } from "../entities/RoleEntity";
import { RoleName } from "../models/enums/RoleName";
import bcrypt from "bcryptjs";
import { Card } from "../entities/CardEntity";

const userRepository = createUserRepository(AppDataSource.getRepository(User));
const roleRepository = AppDataSource.getRepository(Role);
const cardRepository = AppDataSource.getRepository(Card);

export const createUser = async (data: Partial<User>) => {
  return await userRepository.manager.transaction(async (manager) => {
    // Hash password
    data.password = await bcrypt.hash(data.password!, 10);

    // Always assign default USER role
    const defaultRole = await manager.findOne(Role, {
      where: { name: RoleName.USER },
    });
    if (!defaultRole) throw new Error('Default role "USER" not found');

    data.roles = [defaultRole];

    // Create user entity
    const user = manager.create(User, data);

    // Save user (roles will be added to join table)
    return await manager.save(user);
  });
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
  return await userRepository.manager.transaction(async (manager) => {
    const user = await manager.findOne(User, {
      where: { userId },
      relations: ["roles", "cards"],
    });

    if (!user) {
      throw new Error("User not found");
    }

    // Remove role mappings from join table, we need to remove join table manually as is it ON DELETE SET NULL for ManyToOne
    if (user.roles?.length) {
      await manager
        .createQueryBuilder()
        .relation(User, "roles")
        .of(user)
        .remove(user.roles);
    }

    // Delete the user
    await manager.delete(User, userId);
  });
};
