import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class VerificationTokenGuard implements CanActivate {
  constructor(private readonly jwt: JwtService) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<Request & { user?: { sub: string } }>();
    const token = request.headers.authorization?.replace(/^Bearer\s+/i, '');
    if (!token) throw new UnauthorizedException('Verification token is required');
    try {
      const payload = await this.jwt.verifyAsync<{ sub: string; purpose?: string }>(token);
      if (payload.purpose !== 'verification')
        throw new UnauthorizedException('Verification token is invalid');
      request.user = { sub: payload.sub };
      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;
      throw new UnauthorizedException('Verification token is invalid or expired');
    }
  }
}
