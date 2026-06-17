import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './store.entity';
import { Rating } from '../ratings/rating.entity';
import { User } from '../users/user.entity';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store) private stores: Repository<Store>,
    @InjectRepository(Rating) private ratings: Repository<Rating>,
    @InjectRepository(User) private users: Repository<User>,
  ) {}

  async create(dto:any) { return this.stores.save(dto); }

  async list(q:any, userId?:number) {
    const qb = this.stores.createQueryBuilder('s')
      .leftJoin('ratings','r','r.store_id = s.id')
      .select(['s.id AS id','s.name AS name','s.email AS email','s.address AS address'])
      .addSelect('AVG(r.rating)','avg')
      .groupBy('s.id');
    if (q.name) qb.andWhere('s.name LIKE :n',{ n:`%${q.name}%` });
    if (q.address) qb.andWhere('s.address LIKE :a',{ a:`%${q.address}%` });
    if (q.sort) qb.orderBy(`s.${q.sort}`, (q.dir||'ASC').toUpperCase());
    const rows = await qb.getRawMany();

    if (userId) {
      const myRatings = await this.ratings.find({ where:{ userId } });
      const map = new Map(myRatings.map(r => [r.storeId, r.rating]));
      return rows.map(r => ({ ...r, avg:Number(r.avg)||0, myRating: map.get(r.id) || null }));
    }
    return rows.map(r => ({ ...r, avg:Number(r.avg)||0 }));
  }

  async ownerDashboard(ownerId:number) {
    const store = await this.stores.findOne({ where:{ ownerId } });
    if (!store) throw new NotFoundException('No store assigned');
    const raters = await this.ratings.createQueryBuilder('r')
      .innerJoin('users','u','u.id = r.user_id')
      .select(['u.id AS id','u.name AS name','u.email AS email','r.rating AS rating'])
      .where('r.store_id = :id',{ id: store.id }).getRawMany();
    const { avg } = await this.ratings.createQueryBuilder('r')
      .select('AVG(r.rating)','avg').where('r.store_id = :id',{ id: store.id }).getRawOne();
    return { store, average: Number(avg)||0, raters };
  }
}
