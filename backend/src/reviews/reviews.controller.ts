import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateReviewDto, UpdateReviewDto } from './reviews.dto';
import { ReviewsService } from './reviews.service';
@Controller('reviews')
export class ReviewsController {
  constructor(private s: ReviewsService) {}
  @Get('provider/:id') list(
    @Param('id') id: string,
    @Query('page') p?: string,
    @Query('limit') l?: string,
  ) {
    return this.s.list(id, Number(p) || 1, Math.min(Number(l) || 20, 100));
  }
  @Post() @UseGuards(JwtAuthGuard) create(@Req() r: any, @Body() d: CreateReviewDto) {
    return this.s.create(r.user.sub, d);
  }
  @Patch(':id') @UseGuards(JwtAuthGuard) update(
    @Req() r: any,
    @Param('id') id: string,
    @Body() d: UpdateReviewDto,
  ) {
    return this.s.update(r.user.sub, id, d);
  }
  @Delete(':id') @UseGuards(JwtAuthGuard) remove(@Req() r: any, @Param('id') id: string) {
    return this.s.remove(r.user.sub, id);
  }
  @Post(':id/report') @UseGuards(JwtAuthGuard) report(@Req() r: any, @Param('id') id: string) {
    return this.s.report(r.user.sub, id);
  }
  @Post(':id/helpful') @UseGuards(JwtAuthGuard) helpful(@Req() r: any, @Param('id') id: string) {
    return this.s.helpful(r.user.sub, id);
  }
  @Post(':id/response') @UseGuards(JwtAuthGuard) respond(
    @Req() r: any,
    @Param('id') id: string,
    @Body('response') response: string,
  ) {
    return this.s.respond(r.user.sub, id, response);
  }
}
