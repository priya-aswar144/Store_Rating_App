import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
export type Role = 'admin' | 'user' | 'owner';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn() id: number;
  @Column() name: string;
  @Column({ unique: true }) email: string;
  @Column() password: string;
  @Column({ nullable: true }) address: string;
  @Column({ type: 'enum', enum: ['admin','user','owner'], default: 'user' }) role: Role;
}
