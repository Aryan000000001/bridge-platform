import { Module } from '@nestjs/common';
import { CustomerDashboardController } from './customer-dashboard.controller';
import { CustomerDashboardService } from './customer-dashboard.service';
@Module({ controllers: [CustomerDashboardController], providers: [CustomerDashboardService] })
export class CustomerDashboardModule {}
