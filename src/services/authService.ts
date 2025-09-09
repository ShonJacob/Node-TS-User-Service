import { In } from "typeorm";
import { AppDataSource } from "../config/database";
import { Role } from "../entities/RoleEntity";
import { User } from "../entities/UserEntity";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

const userRepo = AppDataSource.getRepository(User);
const roleRepo = AppDataSource.getRepository(Role);

export const register = async (
  firstName: string,
  lastName: string,
  eid: string,
  email: string,
  password: string,
  phone: string,
  roleNames: string[] = ["USER"]
) => {
  //1. Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);
  // 2. Fetch Role entities for the given roleNames

  const roles = await roleRepo.findBy({ name: In(roleNames) });

  // 3. Create User instance
  const newUser = new User();
  newUser.firstName = firstName;
  newUser.lastName = lastName;
  newUser.eid = eid;
  newUser.phoneNumber = phone;
  newUser.email = email;
  newUser.roles = roles;

  const user = userRepo.create({
    firstName,
    lastName,
    password: hashedPassword,
    roles,
  });
  return await userRepo.save(user);
};
