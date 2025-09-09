import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from "typeorm";
import { User } from "./UserEntity";
import { RoleName } from "../models/enums/RoleName";

@Entity()
export class Role {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: "enum",
    enum: RoleName,
    unique: true,
  })
  name!: RoleName;

  // Inverse side of the many-to-many relation
  @ManyToMany(() => User, (user) => user.roles)
  users!: User[];
}
