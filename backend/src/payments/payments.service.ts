import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@bridge/database';
import { StripeAdapter } from './stripe.adapter';
@Injectable()
export class PaymentsService {
  constructor(
    private p: PrismaService,
    private stripe: StripeAdapter,
  ) {}
  async checkout(customerId: string, bookingId: string, key: string) {
    const booking = await this.p.booking.findFirst({
      where: { id: bookingId, customerId },
      include: { service: true },
    });
    if (!booking) throw new NotFoundException('Booking not found');
    let payment = await this.p.payment.findUnique({ where: { idempotencyKey: key } });
    if (payment) return payment;
    const intent = await this.stripe.createIntent(Number(booking.total), 'INR', key, {
      bookingId,
      customerId,
    });
    payment = await this.p.payment.create({
      data: {
        bookingId,
        customerId,
        providerId: booking.providerId,
        providerPaymentIntentId: intent.id,
        idempotencyKey: key,
        amount: booking.total,
        discount: booking.discount,
        currency: 'INR',
        status: 'PENDING',
      },
    });
    await this.p.paymentAudit.create({ data: { paymentId: payment.id, event: 'INTENT_CREATED' } });
    return { payment, clientSecret: intent.clientSecret };
  }
  async refund(paymentId: string, amount?: number, reason = 'Admin initiated refund') {
    const payment = await this.p.payment.findUnique({ where: { id: paymentId } });
    if (!payment?.providerPaymentIntentId)
      throw new BadRequestException('Payment cannot be refunded');
    const result = await this.stripe.refund(payment.providerPaymentIntentId, amount);
    const refund = await this.p.refund.create({
      data: {
        paymentId,
        amount: amount ?? payment.amount,
        reason,
        status: result.status,
        providerRefundId: result.id,
      },
    });
    await this.p.payment.update({
      where: { id: paymentId },
      data: { status: amount ? 'PARTIALLY_REFUNDED' : 'REFUNDED' },
    });
    return refund;
  }
  async webhook(payload: Buffer, signature: string) {
    const event: any = this.stripe.verifyWebhook(payload, signature);
    const id = event.data?.object?.id;
    if (!id) return;
    const payment = await this.p.payment.findFirst({ where: { providerPaymentIntentId: id } });
    if (!payment) return;
    const map: any = {
      'payment_intent.succeeded': 'PAID',
      'payment_intent.payment_failed': 'FAILED',
      'payment_intent.canceled': 'CANCELLED',
      'charge.dispute.created': 'DISPUTED',
    };
    const status = map[event.type];
    if (status)
      await this.p.payment.update({
        where: { id: payment.id },
        data: {
          status,
          transactionTime: new Date(),
          failureReason: event.data?.object?.last_payment_error?.message,
        },
      });
    await this.p.paymentAudit.create({
      data: { paymentId: payment.id, event: event.type, payload: event },
    });
  }
}
