import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { StripeAdapter } from './stripe.adapter';
@Module({ controllers: [PaymentsController], providers: [PaymentsService, StripeAdapter] })
export class PaymentsModule {}
