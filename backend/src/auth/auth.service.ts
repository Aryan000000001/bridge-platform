import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '@bridge/database';
import { Role, User } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { randomBytes, randomUUID } from 'crypto';
import { appConfig } from '../config/app.config';
import { LoginDto, SignupDto } from './dto';
import {
  EMAIL_PROVIDER,
  EmailProvider,
} from '../modules/notifications/email/email-provider.interface';
import { OtpSmsService } from './otp-sms.service';

const OTP_MINUTES = 10;
const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;
type PublicUser = Pick<
  User,
  'id' | 'email' | 'phone' | 'firstName' | 'lastName' | 'role' | 'emailVerified' | 'phoneVerified'
>;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    @Inject(EMAIL_PROVIDER) private readonly email: EmailProvider,
    private readonly sms: OtpSmsService,
  ) {}
  private publicUser(user: User): PublicUser {
    const { id, email, phone, firstName, lastName, role, emailVerified, phoneVerified } = user;
    return { id, email, phone, firstName, lastName, role, emailVerified, phoneVerified };
  }
  private async createOtp(userId: string, purpose: string) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    await this.prisma.otpCode.deleteMany({ where: { userId, purpose, consumedAt: null } });
    await this.prisma.otpCode.create({
      data: {
        userId,
        purpose,
        codeHash: await bcrypt.hash(code, 10),
        expiresAt: new Date(Date.now() + OTP_MINUTES * 60_000),
      },
    });
    return code;
  }
  private async sendOtp(user: Pick<User, 'id' | 'email' | 'firstName'>, purpose: string) {
    const code = await this.createOtp(user.id, purpose);
    const subject =
      purpose === 'password-reset' ? 'Reset your BRidge password' : 'Verify your BRidge account';
    await this.email.send({
      to: user.email,
      subject,
      html: `<p>Hello ${user.firstName},</p><p>Your BRidge verification code is <strong>${code}</strong>. It expires in ${OTP_MINUTES} minutes.</p>`,
    });
    return code;
  }
  private async tokens(user: User) {
    const payload = { sub: user.id, role: user.role, email: user.email };
    const accessToken = await this.jwt.signAsync(payload, {
      expiresIn: appConfig.jwtAccessExpiresIn as never,
    });
    const sessionId = randomUUID();
    const refreshSecret = randomBytes(48).toString('base64url');
    const refreshToken = `${sessionId}.${refreshSecret}`;
    await this.prisma.session.create({
      data: {
        id: sessionId,
        userId: user.id,
        refreshTokenHash: await bcrypt.hash(refreshSecret, 10),
        expiresAt: new Date(Date.now() + appConfig.jwtRefreshExpiresInDays * 86_400_000),
      },
    });
    return { accessToken, refreshToken, user: this.publicUser(user) };
  }
  async signup(input: SignupDto) {
    if (input.role === Role.ADMIN)
      throw new BadRequestException('Admin accounts cannot be self-registered');
    const existing = await this.prisma.user.findFirst({
      where: {
        OR: [
          { email: input.email.toLowerCase() },
          ...(input.phone ? [{ phone: input.phone }] : []),
        ],
      },
    });
    if (existing) throw new ConflictException('An account with those details already exists');
    const user = await this.prisma.user.create({
      data: {
        email: input.email.toLowerCase(),
        phone: input.phone,
        firstName: input.firstName,
        lastName: input.lastName,
        password: await bcrypt.hash(input.password, 12),
        role: input.role ?? Role.CUSTOMER,
      },
    });
    const code = await this.sendOtp(user, 'email-verification');
    if (user.phone)
      await this.sms.send(user.phone, await this.createOtp(user.id, 'phone-verification'));
    return {
      user: this.publicUser(user),
      verificationRequired: true,
      verificationToken: await this.jwt.signAsync(
        { sub: user.id, purpose: 'verification' },
        { expiresIn: '15m' },
      ),
      ...(appConfig.env !== 'production' ? { developmentOtp: code } : {}),
    };
  }
  async verifyOtp(userId: string, code: string, purpose = 'email-verification') {
    const otp = await this.prisma.otpCode.findFirst({
      where: {
        userId,
        purpose,
        consumedAt: null,
        expiresAt: { gt: new Date() },
        attempts: { lt: MAX_ATTEMPTS },
      },
      orderBy: { createdAt: 'desc' },
    });
    if (!otp || !(await bcrypt.compare(code, otp.codeHash))) {
      if (otp)
        await this.prisma.otpCode.update({
          where: { id: otp.id },
          data: { attempts: { increment: 1 } },
        });
      throw new BadRequestException('Invalid or expired verification code');
    }
    await this.prisma.otpCode.update({ where: { id: otp.id }, data: { consumedAt: new Date() } });
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: purpose === 'phone-verification' ? { phoneVerified: true } : { emailVerified: true },
    });
    return this.tokens(user);
  }
  async login(input: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ email: input.identifier.toLowerCase() }, { phone: input.identifier }] },
    });
    if (!user || !user.password) throw new UnauthorizedException('Invalid credentials');
    if (user.lockedUntil && user.lockedUntil > new Date()) {
      throw new HttpException(
        'Account temporarily locked. Try again later.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }
    if (!(await bcrypt.compare(input.password, user.password))) {
      const failures = user.failedLoginAttempts + 1;
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          failedLoginAttempts: failures,
          lockedUntil:
            failures >= MAX_ATTEMPTS ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null,
        },
      });
      throw new UnauthorizedException('Invalid credentials');
    }
    await this.prisma.user.update({
      where: { id: user.id },
      data: { failedLoginAttempts: 0, lockedUntil: null },
    });
    if (!user.emailVerified) {
      const code = await this.sendOtp(user, 'email-verification');
      return {
        verificationRequired: true,
        user: this.publicUser(user),
        verificationToken: await this.jwt.signAsync(
          { sub: user.id, purpose: 'verification' },
          { expiresIn: '15m' },
        ),
        ...(appConfig.env !== 'production' ? { developmentOtp: code } : {}),
      };
    }
    return this.tokens(user);
  }
  async refresh(refreshToken?: string) {
    if (!refreshToken) throw new UnauthorizedException('Refresh token is required');
    const [sessionId, refreshSecret] = refreshToken.split('.');
    if (!sessionId || !refreshSecret)
      throw new UnauthorizedException('Refresh token is invalid or expired');
    const session = await this.prisma.session.findFirst({
      where: { id: sessionId, expiresAt: { gt: new Date() } },
      include: { user: true },
    });
    if (session && (await bcrypt.compare(refreshSecret, session.refreshTokenHash))) {
      await this.prisma.session.delete({ where: { id: session.id } });
      return this.tokens(session.user);
    }
    throw new UnauthorizedException('Refresh token is invalid or expired');
  }
  async logout(refreshToken?: string) {
    if (!refreshToken) return;
    const [sessionId, refreshSecret] = refreshToken.split('.');
    if (!sessionId || !refreshSecret) return;
    const session = await this.prisma.session.findUnique({ where: { id: sessionId } });
    if (session && (await bcrypt.compare(refreshSecret, session.refreshTokenHash)))
      await this.prisma.session.delete({ where: { id: session.id } });
  }
  async forgotPassword(identifier: string) {
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ email: identifier.toLowerCase() }, { phone: identifier }] },
    });
    if (!user) return {};
    const code = await this.createOtp(user.id, 'password-reset');
    const resetToken = await this.jwt.signAsync(
      { sub: user.id, purpose: 'password-reset', code },
      { expiresIn: '10m' },
    );
    await this.email.send({
      to: user.email,
      subject: 'Reset your BRidge password',
      html: `<p>Hello ${user.firstName},</p><p>Use this secure link within 10 minutes to reset your password:</p><p><a href="${appConfig.appUrl}/reset-password?token=${encodeURIComponent(resetToken)}">Reset password</a></p>`,
    });
    return appConfig.env !== 'production' ? { developmentResetToken: resetToken } : {};
  }
  async resetPassword(resetToken: string, password: string) {
    try {
      const payload = await this.jwt.verifyAsync<{ sub: string; purpose: string; code: string }>(
        resetToken,
      );
      if (payload.purpose !== 'password-reset') throw new Error();
      await this.verifyOtp(payload.sub, payload.code, 'password-reset');
      await this.prisma.user.update({
        where: { id: payload.sub },
        data: { password: await bcrypt.hash(password, 12), passwordChangedAt: new Date() },
      });
      await this.prisma.session.deleteMany({ where: { userId: payload.sub } });
    } catch {
      throw new BadRequestException('Reset token is invalid or expired');
    }
  }
  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { id: userId } });
    if (!user.password || !(await bcrypt.compare(currentPassword, user.password)))
      throw new UnauthorizedException('Current password is incorrect');
    await this.prisma.user.update({
      where: { id: userId },
      data: { password: await bcrypt.hash(newPassword, 12), passwordChangedAt: new Date() },
    });
    await this.prisma.session.deleteMany({ where: { userId } });
  }
  async me(userId: string) {
    return this.publicUser(await this.prisma.user.findUniqueOrThrow({ where: { id: userId } }));
  }
}
