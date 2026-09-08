import {
  BadRequestException,
  Body,
  Controller,
  Headers,
  HttpCode,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PaymentsService } from './payments.service';

type AuthenticatedRequest = { user: { sub: string; role: Role }; rawBody: Buffer };
class RefundDto {
  @IsOptional() @IsNumber() @Min(0.01) amount?: number;
  @IsOptional() @IsString() reason?: string;
}
@Controller('payments')
export class PaymentsController {
  constructor(private s: PaymentsService) {}
  @Post('checkout/:bookingId') @UseGuards(JwtAuthGuard) checkout(
    @Req() r: AuthenticatedRequest,
    @Param('bookingId') id: string,
    @Headers('idempotency-key') key?: string,
  ) {
    if (!key) throw new BadRequestException('Idempotency-Key header is required');
    return this.s.checkout(r.user.sub, id, key);
  }
  @Post(':id/refund') @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN) refund(
    @Param('id') id: string,
    @Body() b: RefundDto,
  ) {
    return this.s.refund(id, b.amount, b.reason);
  }
  @Post('webhook') @HttpCode(200) webhook(
    @Req() r: AuthenticatedRequest,
    @Headers('stripe-signature') s: string,
  ) {
    return this.s.webhook(r.rawBody, s);
  }
}
