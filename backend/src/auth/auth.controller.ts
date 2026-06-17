import { Body, Controller, Post, Put, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { LoginDto, RegisterDto, UpdatePasswordDto } from './dto';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}
  @Post('register') register(@Body() dto: RegisterDto) { return this.auth.register(dto, 'user'); }
  @Post('login') login(@Body() dto: LoginDto) { return this.auth.login(dto); }

  @UseGuards(AuthGuard('jwt'))
  @Put('password') update(@Req() req:any, @Body() dto: UpdatePasswordDto) {
    return this.auth.updatePassword(req.user.id, dto.newPassword);
  }
}
