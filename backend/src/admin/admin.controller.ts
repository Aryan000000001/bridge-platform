import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { AdminService } from './admin.service';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class AdminController {
  constructor(private readonly admin: AdminService) {}

  @Get('overview') overview() {
    return this.admin.overview();
  }
  @Get('bookings') bookings(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.admin.bookings(Number(page) || 1, Math.min(Number(limit) || 20, 100));
  }
  @Get('bookings/:id') booking(@Param('id') id: string) {
    return this.admin.booking(id);
  }
  @Get('payments') payments(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.admin.payments(Number(page) || 1, Math.min(Number(limit) || 20, 100));
  }
  @Get('reviews') reviews(@Query('page') page?: string, @Query('limit') limit?: string) {
    return this.admin.reviews(Number(page) || 1, Math.min(Number(limit) || 20, 100));
  }
}
