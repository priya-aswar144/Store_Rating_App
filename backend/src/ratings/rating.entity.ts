import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
@Entity('ratings')
export class Rating {
  @PrimaryGeneratedColumn() id: number;
  @Column({ name: 'user_id' }) userId: number;
  @Column({ name: 'store_id' }) storeId: number;
  @Column() rating: number;
}
