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
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Role } from '@prisma/client';
import {
  AddressDto,
  AdminUserDto,
  AvatarDto,
  ProviderProfileDto,
  UpdateProfileDto,
} from './users.dto';
import { UsersService } from './users.service';
type RequestUser = { user: { sub: string } };
@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get('me') me(@Req() r: RequestUser) {
    return this.users.me(r.user.sub);
  }
  @Patch('me') update(@Req() r: RequestUser, @Body() d: UpdateProfileDto) {
    return this.users.update(r.user.sub, d);
  }
  @Delete('me') remove(@Req() r: RequestUser) {
    return this.users.removeAccount(r.user.sub);
  }
  @Post('me/addresses') address(@Req() r: RequestUser, @Body() d: AddressDto) {
    return this.users.addAddress(r.user.sub, d);
  }
  @Patch('me/addresses/:id') updateAddress(
    @Req() r: RequestUser,
    @Param('id') id: string,
    @Body() d: AddressDto,
  ) {
    return this.users.updateAddress(r.user.sub, id, d);
  }
  @Delete('me/addresses/:id') deleteAddress(@Req() r: RequestUser, @Param('id') id: string) {
    return this.users.deleteAddress(r.user.sub, id);
  }
  @Patch('me/provider-profile') provider(@Req() r: RequestUser, @Body() d: ProviderProfileDto) {
    return this.users.providerProfile(r.user.sub, d);
  }
  @Patch('me/avatar') avatar(@Req() r: RequestUser, @Body() dto: AvatarDto) {
    return this.users.uploadAvatar(r.user.sub, dto.url);
  }
  @Get('providers/:id') publicProvider(@Param('id') id: string) {
    return this.users.publicProvider(id);
  }
  @Get() @UseGuards(RolesGuard) @Roles(Role.ADMIN) list(
    @Query('q') q?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.users.list(q, Number(page) || 1, Math.min(Number(limit) || 20, 100));
  }
  @Patch(':id/admin') @UseGuards(RolesGuard) @Roles(Role.ADMIN) admin(
    @Param('id') id: string,
    @Body() d: AdminUserDto,
  ) {
    return this.users.adminUpdate(id, d);
  }
}
