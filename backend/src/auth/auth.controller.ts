import { Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import {
  ChangePasswordDto,
  ForgotPasswordDto,
  LoginDto,
  ResetPasswordDto,
  SignupDto,
  VerifyOtpDto,
} from './dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { VerificationTokenGuard } from './verification-token.guard';
import { appConfig } from '../config/app.config';

type AuthRequest = Request & { user: { sub: string } };
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  private setRefresh(response: Response, token: string) {
    response.cookie('bridge_refresh', token, {
      httpOnly: true,
      secure: appConfig.isProduction,
      sameSite: appConfig.cookieSameSite,
      domain: appConfig.cookieDomain,
      path: '/auth',
      maxAge: appConfig.jwtRefreshExpiresInDays * 86_400_000,
    });
  }
  @Post('signup') async signup(@Body() dto: SignupDto) {
    return this.auth.signup(dto);
  }
  @Post('login') @HttpCode(200) async login(
    @Body() dto: LoginDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.auth.login(dto);
    if ('refreshToken' in result) {
      this.setRefresh(response, result.refreshToken);
      const { refreshToken: _refreshToken, ...body } = result;
      return body;
    }
    return result;
  }
  @Post('verify-otp') @UseGuards(VerificationTokenGuard) async verifyOtp(
    @Req() request: AuthRequest,
    @Body() dto: VerifyOtpDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.auth.verifyOtp(request.user.sub, dto.code, dto.purpose);
    this.setRefresh(response, result.refreshToken);
    const { refreshToken: _refreshToken, ...body } = result;
    return body;
  }
  @Post('refresh') @HttpCode(200) async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    const result = await this.auth.refresh(request.cookies?.bridge_refresh);
    this.setRefresh(response, result.refreshToken);
    const { refreshToken: _refreshToken, ...body } = result;
    return body;
  }
  @Post('logout') @HttpCode(204) async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    await this.auth.logout(request.cookies?.bridge_refresh);
    response.clearCookie('bridge_refresh', {
      path: '/auth',
      secure: appConfig.isProduction,
      sameSite: appConfig.cookieSameSite,
      domain: appConfig.cookieDomain,
    });
  }
  @Post('forgot-password') @HttpCode(200) async forgotPassword(@Body() dto: ForgotPasswordDto) {
    await this.auth.forgotPassword(dto.identifier);
    return { message: 'If an account exists, reset instructions have been sent.' };
  }
  @Post('reset-password') @HttpCode(204) async resetPassword(@Body() dto: ResetPasswordDto) {
    await this.auth.resetPassword(dto.resetToken, dto.password);
  }
  @Post('change-password') @HttpCode(204) @UseGuards(JwtAuthGuard) async changePassword(
    @Req() request: AuthRequest,
    @Body() dto: ChangePasswordDto,
  ) {
    await this.auth.changePassword(request.user.sub, dto.currentPassword, dto.newPassword);
  }
  @Get('me') @UseGuards(JwtAuthGuard) async me(@Req() request: AuthRequest) {
    return this.auth.me(request.user.sub);
  }
}
