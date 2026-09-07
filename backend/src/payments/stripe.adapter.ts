import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import Stripe from 'stripe';
import { PaymentProvider } from './payment-provider';
@Injectable()
export class StripeAdapter implements PaymentProvider {
  private stripe?: Stripe;
  private webhookSecret?: string;
  constructor() {
    if (process.env.STRIPE_SECRET_KEY) {
      this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      this.webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    }
  }
  private ready() {
    if (!this.stripe)
      throw new ServiceUnavailableException('Stripe is not configured. Set STRIPE_SECRET_KEY.');
    return this.stripe;
  }
  async createIntent(
    amount: number,
    currency: string,
    key: string,
    metadata: Record<string, string>,
  ) {
    const intent = await this.ready().paymentIntents.create(
      {
        amount: Math.round(amount * 100),
        currency: currency.toLowerCase(),
        automatic_payment_methods: { enabled: true },
        metadata,
      },
      { idempotencyKey: key },
    );
    if (!intent.client_secret)
      throw new ServiceUnavailableException('Stripe did not return a client secret');
    return { id: intent.id, clientSecret: intent.client_secret, status: intent.status };
  }
  async refund(intentId: string, amount?: number) {
    const r = await this.ready().refunds.create({
      payment_intent: intentId,
      ...(amount ? { amount: Math.round(amount * 100) } : {}),
    });
    return { id: r.id, status: r.status ?? 'PENDING' };
  }
  verifyWebhook(payload: Buffer, signature: string) {
    if (!this.stripe || !this.webhookSecret)
      throw new ServiceUnavailableException(
        'Stripe webhook is not configured. Set STRIPE_WEBHOOK_SECRET.',
      );
    return this.stripe.webhooks.constructEvent(payload, signature, this.webhookSecret);
  }
}
