import { IsEmail, IsEnum, IsIn, IsOptional, IsString, Matches, MinLength } from 'class-validator';
import { Role } from '@prisma/client';

export class SignupDto {
  @IsEmail() email!: string;
  @IsOptional() @Matches(/^\+?[0-9\s-]{10,15}$/) phone?: string;
  @IsString() @MinLength(2) firstName!: string;
  @IsString() @MinLength(1) lastName!: string;
  @MinLength(8) password!: string;
  @IsOptional() @IsEnum(Role) role?: Role;
}
export class LoginDto {
  @IsString() identifier!: string;
  @MinLength(8) password!: string;
}
export class VerifyOtpDto {
  @Matches(/^\d{6}$/) code!: string;
  @IsOptional() @IsIn(['email-verification', 'phone-verification']) purpose?:
    'email-verification' | 'phone-verification';
}
export class ForgotPasswordDto {
  @IsString() identifier!: string;
}
export class ResetPasswordDto {
  @IsString() resetToken!: string;
  @MinLength(8) password!: string;
}
export class ChangePasswordDto {
  @MinLength(8) currentPassword!: string;
  @MinLength(8) newPassword!: string;
}
