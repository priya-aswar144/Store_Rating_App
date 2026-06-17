import { IsEmail, IsString, Matches, IsOptional, MaxLength, Length } from 'class-validator';
const pwRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-={}\[\]:;"'<>,.?/\\|`~]).{8,16}$/;

export class RegisterDto {
  @Length(20,60) name: string;
  @IsEmail() email: string;
  @Matches(pwRegex,{ message:'Password 8-16 chars, 1 uppercase, 1 special' }) password: string;
  @IsOptional() @MaxLength(400) address?: string;
}
export class LoginDto { @IsEmail() email:string; @IsString() password:string; }
export class UpdatePasswordDto { @Matches(pwRegex) newPassword:string; }
