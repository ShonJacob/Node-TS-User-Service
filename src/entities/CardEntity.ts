import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { User } from "./UserEntity";

@Entity()
export class Card {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  cardNumber!: string;

  @Column()
  cardType!: string;

  @Column({ type: "decimal", precision: 20, scale: 2, default: 0 })
  limit!: string; // Use string to avoid precision loss

  @ManyToOne(() => User, (user) => user.cards, { onDelete: "CASCADE" })
  user!: User;
}
