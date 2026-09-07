import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CustomerDashboardService } from './customer-dashboard.service';
@Controller('customer-dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.CUSTOMER)
export class CustomerDashboardController {
  constructor(private s: CustomerDashboardService) {}
  @Get() overview(@Req() r: any) {
    return this.s.overview(r.user.sub);
  }
}
