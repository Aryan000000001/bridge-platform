import { Controller, Get, Patch, Param, Query, Req, UseGuards } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('notifications')
@UseGuards(JwtAuthGuard)
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get()
  async list(@Req() req: any, @Query('page') page = '1', @Query('limit') limit = '20') {
    return this.notificationService.list(
      req.user.id,
      Math.max(1, Number(page)),
      Math.min(100, Math.max(1, Number(limit))),
    );
  }

  @Patch(':id/read')
  async markRead(@Req() req: any, @Param('id') id: string) {
    return this.notificationService.markRead(req.user.id, id);
  }

  @Patch('read-all')
  async markAllRead(@Req() req: any) {
    return this.notificationService.markAllRead(req.user.id);
  }
}
