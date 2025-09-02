import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity()
export class Application {
  @PrimaryGeneratedColumn() id: number;

  @Column() name: string;
  @Column() email: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  user?: User | null;

  @CreateDateColumn() createdAt: Date;
}
