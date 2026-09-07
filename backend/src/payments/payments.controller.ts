import { Body, Controller, Headers, HttpCode, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaymentsService } from './payments.service';
@Controller('payments')
export class PaymentsController {
  constructor(private s: PaymentsService) {}
  @Post('checkout/:bookingId') @UseGuards(JwtAuthGuard) checkout(
    @Req() r: any,
    @Param('bookingId') id: string,
    @Headers('idempotency-key') key?: string,
  ) {
    if (!key) throw new Error('Idempotency-Key header is required');
    return this.s.checkout(r.user.sub, id, key);
  }
  @Post(':id/refund') @UseGuards(JwtAuthGuard) refund(@Param('id') id: string, @Body() b: any) {
    return this.s.refund(id, b.amount, b.reason);
  }
  @Post('webhook') @HttpCode(200) webhook(@Req() r: any, @Headers('stripe-signature') s: string) {
    return this.s.webhook(r.rawBody, s);
  }
}
