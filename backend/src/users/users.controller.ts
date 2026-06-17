import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles, RolesGuard } from '../auth/roles.guard';
import { UsersService } from './users.service';
import { AuthService } from '../auth/auth.service';
import { RegisterDto } from '../auth/dto';
import { IsIn } from 'class-validator';

class CreateUserDto extends RegisterDto { @IsIn(['admin','user','owner']) role: 'admin'|'user'|'owner'; }

@Controller('users')
@UseGuards(AuthGuard('jwt'), RolesGuard)
export class UsersController {
  constructor(private users: UsersService, private auth: AuthService) {}

  @Get('stats') @Roles('admin') stats() { return this.users.stats(); }
  @Get() @Roles('admin') list(@Query() q:any) { return this.users.list(q); }
  @Get(':id') @Roles('admin') detail(@Param('id') id:string) { return this.users.detail(+id); }
  @Post() @Roles('admin') create(@Body() dto: CreateUserDto) { return this.auth.register(dto, dto.role); }
}
