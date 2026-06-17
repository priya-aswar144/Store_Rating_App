import { Body, Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles, RolesGuard } from '../auth/roles.guard';
import { StoresService } from './stores.service';
import { IsEmail, IsOptional, Length, MaxLength, IsInt } from 'class-validator';

class CreateStoreDto {
  @Length(1,60) name:string;
  @IsEmail() email:string;
  @IsOptional() @MaxLength(400) address?:string;
  @IsOptional() @IsInt() ownerId?: number;
}

@Controller('stores')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class StoresController {
  constructor(private stores: StoresService) {}

  @Get() list(@Req() req:any, @Query() q:any) {
    return this.stores.list(q, req.user.role === 'user' ? req.user.id : undefined);
  }
  @Post() @Roles('admin') create(@Body() dto: CreateStoreDto) { return this.stores.create(dto); }
  @Get('owner/dashboard') @Roles('owner') owner(@Req() req:any) {
    return this.stores.ownerDashboard(req.user.id);
  }
}
