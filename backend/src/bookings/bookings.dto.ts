import { IsDateString, IsOptional, IsString, MinLength } from 'class-validator';
export class CreateBookingDto {
  @IsString() serviceId!: string;
  @IsOptional() @IsString() providerId?: string;
  @IsDateString() scheduledAt!: string;
  @IsOptional() @IsString() addressId?: string;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsString() couponCode?: string;
}
export class RescheduleBookingDto {
  @IsDateString() scheduledAt!: string;
}
export class BookingStatusDto {
  @IsString() status!: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
}
