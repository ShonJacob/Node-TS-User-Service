import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToMany,
  JoinTable,
} from "typeorm";
import { Card } from "./CardEntity";
import { Role } from "./RoleEntity";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  userId!: number;

  @Column({ length: 50 })
  firstName!: string;

  @Column({ length: 50 })
  lastName!: string;

  @Column({ length: 100, unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ unique: true })
  phoneNumber!: string;

  @OneToMany(() => Card, (card) => card.user)
  cards!: Card[];

  @Column({ length: 15, unique: true })
  eid!: string;

  @ManyToMany(() => Role, { eager: true, cascade: true }) // auto-fetch roles, cascade delete role join table
  @JoinTable({
    name: "user_roles", // join table name
    joinColumn: { name: "user_id", referencedColumnName: "userId" },
    inverseJoinColumn: { name: "role_id", referencedColumnName: "id" },
  })
  roles!: Role[]; //roles are stored in role table. and mapped in joinTable
}
