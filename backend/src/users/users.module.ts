import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Rating } from '../ratings/rating.entity';
import { Store } from '../stores/store.entity';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports:[TypeOrmModule.forFeature([User,Rating,Store]), AuthModule],
  controllers:[UsersController],
  providers:[UsersService],
})
export class UsersModule {}
