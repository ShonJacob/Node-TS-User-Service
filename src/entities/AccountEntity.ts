import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Account {
  @PrimaryGeneratedColumn()
  accountNo!: string;

  @Column()
  accountType!: string;

  @Column()
  ifscCode!: string;
}
