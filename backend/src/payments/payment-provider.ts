export type PaymentIntentResult = { id: string; clientSecret: string; status: string };
export interface PaymentProvider {
  createIntent(
    amount: number,
    currency: string,
    idempotencyKey: string,
    metadata: Record<string, string>,
  ): Promise<PaymentIntentResult>;
  refund(intentId: string, amount?: number): Promise<{ id: string; status: string }>;
  verifyWebhook(payload: Buffer, signature: string): unknown;
}
