import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { NotificationPreferencesService } from './notification-preferences.service';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('notifications/preferences')
@UseGuards(JwtAuthGuard)
export class NotificationPreferencesController {
  constructor(private readonly preferencesService: NotificationPreferencesService) {}

  @Get()
  async get(@Req() req: any) {
    return this.preferencesService.get(req.user.id);
  }

  @Patch()
  async update(@Req() req: any, @Body() data: Record<string, boolean>) {
    return this.preferencesService.update(req.user.id, data);
  }
}
