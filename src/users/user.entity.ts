import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn() id: number;

  @Column({ unique: true }) email: string;
  @Column() passwordHash: string;

  @Column({ nullable: true }) name: string;
  @Column({ nullable: true }) surname: string;
  @Column('int', { nullable: true }) age: number;

  @CreateDateColumn() createdAt: Date;
}
