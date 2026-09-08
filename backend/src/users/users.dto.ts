import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
  MinLength,
} from 'class-validator';
export class UpdateProfileDto {
  @IsOptional() @IsString() @MinLength(1) firstName?: string;
  @IsOptional() @IsString() @MinLength(1) lastName?: string;
  @IsOptional() @IsEmail() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() bio?: string;
  @IsOptional() @IsString() locale?: string;
  @IsOptional() @IsBoolean() notificationsEnabled?: boolean;
}
export class AddressDto {
  @IsString() label!: string;
  @IsString() line1!: string;
  @IsOptional() @IsString() line2?: string;
  @IsString() city!: string;
  @IsOptional() @IsString() state?: string;
  @IsOptional() @IsString() postalCode?: string;
  @IsOptional() @IsBoolean() isDefault?: boolean;
}
export class ProviderProfileDto {
  @IsOptional() @IsInt() @Min(0) @Max(80) experienceYears?: number;
  @IsOptional() @IsArray() @IsString({ each: true }) skills?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) certifications?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) portfolioUrls?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) languages?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) serviceAreas?: string[];
  @IsOptional() availability?: Record<string, unknown>;
  @IsOptional() @IsString() bio?: string;
}
export class AdminUserDto {
  @IsOptional() @IsString() role?: 'CUSTOMER' | 'PROVIDER' | 'ADMIN';
  @IsOptional() @IsBoolean() suspended?: boolean;
  @IsOptional() @IsString() providerStatus?: 'APPROVED' | 'REJECTED' | 'PENDING';
  @IsOptional() @IsString() rejectionReason?: string;
}
export class AvatarDto {
  @IsUrl({ protocols: ['https'], require_protocol: true }) url!: string;
}
