import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateBookingDto, RescheduleBookingDto, BookingStatusDto } from './bookings.dto';
import { BookingsService } from './bookings.service';
@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private s: BookingsService) {}
  @Post() create(@Req() r: any, @Body() d: CreateBookingDto) {
    return this.s.create(r.user.sub, d);
  }
  @Get() list(@Req() r: any, @Query('page') p?: string, @Query('limit') l?: string) {
    return this.s.list(r.user.sub, r.user.role, Number(p) || 1, Math.min(Number(l) || 20, 100));
  }
  @Patch(':id/status') status(@Req() r: any, @Param('id') id: string, @Body() d: BookingStatusDto) {
    return this.s.updateStatus(id, r.user.sub, r.user.role, d.status);
  }
  @Patch(':id/reschedule') reschedule(
    @Req() r: any,
    @Param('id') id: string,
    @Body() d: RescheduleBookingDto,
  ) {
    return this.s.reschedule(id, r.user.sub, d.scheduledAt);
  }
}
