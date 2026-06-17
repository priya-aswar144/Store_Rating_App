import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { User } from './user.entity';
import { Store } from '../stores/store.entity';
import { Rating } from '../ratings/rating.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(Store) private stores: Repository<Store>,
    @InjectRepository(Rating) private ratings: Repository<Rating>,
  ) {}

  async list(q:any) {
    const where:any = {};
    if (q.name) where.name = Like(`%${q.name}%`);
    if (q.email) where.email = Like(`%${q.email}%`);
    if (q.address) where.address = Like(`%${q.address}%`);
    if (q.role) where.role = q.role;
    const order:any = {};
    if (q.sort) order[q.sort] = (q.dir||'ASC').toUpperCase();
    const list = await this.users.find({ where, order });
    return list.map(u => ({ id:u.id, name:u.name, email:u.email, address:u.address, role:u.role }));
  }

  async detail(id:number) {
    const u = await this.users.findOne({ where:{ id } });
    if (!u) return null;
    const out:any = { id:u.id, name:u.name, email:u.email, address:u.address, role:u.role };
    if (u.role === 'owner') {
      const store = await this.stores.findOne({ where:{ ownerId: u.id } });
      if (store) {
        const { avg } = await this.ratings.createQueryBuilder('r')
          .select('AVG(r.rating)','avg').where('r.store_id = :id',{ id: store.id }).getRawOne();
        out.rating = Number(avg) || 0;
      }
    }
    return out;
  }

  async stats() {
    return {
      users: await this.users.count(),
      stores: await this.stores.count(),
      ratings: await this.ratings.count(),
    };
  }
}
