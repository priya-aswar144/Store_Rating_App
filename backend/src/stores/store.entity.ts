import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('stores')
export class Store {
  @PrimaryGeneratedColumn() id: number;
  @Column() name: string;
  @Column() email: string;
  @Column({ nullable: true }) address: string;
  @Column({ name: 'owner_id', nullable: true }) ownerId: number;
}
