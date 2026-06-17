import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles, RolesGuard } from '../auth/roles.guard';
import { RatingsService } from './ratings.service';
import { IsInt, Max, Min } from 'class-validator';

class RateDto { @IsInt() storeId:number; @IsInt() @Min(1) @Max(5) rating:number; }

@Controller('ratings')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class RatingsController {
  constructor(private svc: RatingsService) {}
  @Post() @Roles('user') rate(@Req() req:any, @Body() dto: RateDto) {
    return this.svc.upsert(req.user.id, dto.storeId, dto.rating);
  }
}
