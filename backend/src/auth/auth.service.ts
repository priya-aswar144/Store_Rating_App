import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { RegisterDto, LoginDto } from './dto';

@Injectable()
export class AuthService {
  constructor(@InjectRepository(User) private repo: Repository<User>, private jwt: JwtService) {}

  async register(dto: RegisterDto, role: 'user'|'admin'|'owner' = 'user') {
    const existing = await this.repo.findOne({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Email exists');
    // NOTE: password stored as plain text (hashing removed per request)
    const user = await this.repo.save({ ...dto, password: dto.password, role });
    return this.sign(user);
  }

  async login(dto: LoginDto) {
    const user = await this.repo.findOne({ where: { email: dto.email } });
    if (!user || user.password !== dto.password)
      throw new UnauthorizedException('Invalid credentials');
    return this.sign(user);
  }

  async updatePassword(userId:number, newPassword:string) {
    await this.repo.update(userId, { password: newPassword });
    return { ok: true };
  }

  private sign(user: User) {
    const token = this.jwt.sign({ sub: user.id, role: user.role, email: user.email });
    return { token, user: { id:user.id, name:user.name, email:user.email, role:user.role } };
  }
}
