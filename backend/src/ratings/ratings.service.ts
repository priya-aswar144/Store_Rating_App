import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';

@Injectable()
export class RatingsService {
  constructor(@InjectRepository(Rating) private repo: Repository<Rating>) {}
  async upsert(userId:number, storeId:number, rating:number) {
    const existing = await this.repo.findOne({ where:{ userId, storeId } });
    if (existing) { existing.rating = rating; return this.repo.save(existing); }
    return this.repo.save({ userId, storeId, rating });
  }
}
