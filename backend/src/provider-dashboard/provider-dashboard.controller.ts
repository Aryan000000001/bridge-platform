import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';
import { ProviderDashboardService } from './provider-dashboard.service';
@Controller('provider-dashboard')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.PROVIDER)
export class ProviderDashboardController {
  constructor(private s: ProviderDashboardService) {}
  @Get() overview(@Req() r: any) {
    return this.s.overview(r.user.sub);
  }
}
