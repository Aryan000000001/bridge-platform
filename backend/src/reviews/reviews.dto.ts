import { IsArray, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
export class CreateReviewDto {
  @IsString() bookingId!: string;
  @IsInt() @Min(1) @Max(5) rating!: number;
  @IsString() body!: string;
  @IsOptional() @IsArray() @IsString({ each: true }) photos?: string[];
}
export class UpdateReviewDto {
  @IsOptional() @IsInt() @Min(1) @Max(5) rating?: number;
  @IsOptional() @IsString() body?: string;
  @IsOptional() @IsArray() @IsString({ each: true }) photos?: string[];
}
