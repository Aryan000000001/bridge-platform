import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CategoryDto, ServiceDto } from './services.dto';
import { ServicesService } from './services.service';
@Controller('services')
export class ServicesController {
  constructor(private s: ServicesService) {}
  @Get() list(
    @Query('q') q?: string,
    @Query('category') c?: string,
    @Query('status') st?: string,
    @Query('sort') sort?: string,
    @Query('page') p?: string,
    @Query('limit') l?: string,
  ) {
    return this.s.list(q, c, st, sort, Number(p) || 1, Math.min(Number(l) || 20, 100));
  }
  @Get('categories') categories() {
    return this.s.categories();
  }
  @Get(':slug') bySlug(@Param('slug') x: string) {
    return this.s.bySlug(x);
  }
  @Post() @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN) create(@Body() d: ServiceDto) {
    return this.s.create(d);
  }
  @Patch(':id') @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN) update(
    @Param('id') id: string,
    @Body() d: ServiceDto,
  ) {
    return this.s.update(id, d);
  }
  @Delete(':id') @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN) delete(
    @Param('id') id: string,
  ) {
    return this.s.delete(id);
  }
  @Post('categories') @UseGuards(JwtAuthGuard, RolesGuard) @Roles(Role.ADMIN) category(
    @Body() d: CategoryDto,
  ) {
    return this.s.createCategory(d);
  }
}
