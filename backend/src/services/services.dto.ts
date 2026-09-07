import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
export class CategoryDto {
  @IsString() name!: string;
  @IsString() slug!: string;
  @IsOptional() @IsString() description?: string;
  @IsOptional() @IsString() parentId?: string;
}
export class ServiceDto {
  @IsString() name!: string;
  @IsString() slug!: string;
  @IsString() description!: string;
  @IsString() categoryId!: string;
  @IsIn(['FIXED', 'HOURLY']) pricingType!: string;
  @IsNumber() @Min(0) price!: number;
  @IsInt() @Min(1) durationMinutes!: number;
  @IsOptional() @IsArray() @IsString({ each: true }) images?: string[];
  @IsOptional() @IsArray() @IsString({ each: true }) tags?: string[];
  @IsOptional() faqs?: unknown;
  @IsOptional() availability?: unknown;
  @IsOptional() @IsIn(['DRAFT', 'PUBLISHED', 'ARCHIVED']) status?: string;
  @IsOptional() @IsBoolean() featured?: boolean;
  @IsOptional() @IsString() providerId?: string;
}
