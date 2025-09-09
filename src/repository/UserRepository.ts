import { User } from "../entities/UserEntity";
import { Repository } from "typeorm";

export const createUserRepository = (repo: Repository<User>) =>
  repo.extend({
    async isUnique(
      eid?: string,
      email?: string,
      phoneNumber?: string
    ): Promise<boolean> {
      const existing = await repo.findOne({
        where: [{ eid }, { email }, { phoneNumber }],
      });
      return !existing;
    },

    async createUser(data: Partial<User>): Promise<User> {
      const unique = await this.isUnique(
        data.eid,
        data.email,
        data.phoneNumber
      );
      if (!unique) {
        throw new Error("User with same EID, email, or phone already exists");
      }
      const user = repo.create(data);
      return await repo.save(user);
    },
  });
