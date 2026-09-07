import { Controller, Delete, Get, Param, Patch, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ChatService } from './chat.service';
@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private s: ChatService) {}
  @Get(':bookingId') history(
    @Req() r: any,
    @Param('bookingId') id: string,
    @Query('q') q?: string,
    @Query('page') p?: string,
  ) {
    return this.s.history(r.user.sub, id, q, Number(p) || 1);
  }
  @Patch(':bookingId/read') read(@Req() r: any, @Param('bookingId') id: string) {
    return this.s.read(r.user.sub, id);
  }
  @Patch(':bookingId/archive') archive(@Req() r: any, @Param('bookingId') id: string) {
    return this.s.archive(r.user.sub, id);
  }
  @Delete('messages/:id') remove(@Req() r: any, @Param('id') id: string) {
    return this.s.remove(r.user.sub, id);
  }
}
