import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { appConfig } from '../config/app.config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { RolesGuard } from './roles.guard';
import { EmailModule } from '../modules/notifications/email/email.module';
import { VerificationTokenGuard } from './verification-token.guard';
import { OtpSmsService } from './otp-sms.service';

@Module({
  imports: [JwtModule.register({ global: true, secret: appConfig.jwtSecret }), EmailModule],
  controllers: [AuthController],
  providers: [AuthService, JwtAuthGuard, RolesGuard, VerificationTokenGuard, OtpSmsService],
  exports: [AuthService, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}
