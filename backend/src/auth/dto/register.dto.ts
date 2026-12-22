// @ts-nocheck
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'khosy@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'rahasia123', minLength: 6 })
  @IsString()
  @MinLength(6)
  password!: string;

  @ApiProperty({ example: 'Khosy Al Buchary' })
  @IsString()
  fullName!: string;

  @ApiPropertyOptional({ example: '3301012345678901' })
  @IsOptional()
  @IsString()
  nik?: string;

  @ApiPropertyOptional({ example: '081234567890' })
  @IsOptional()
  @IsString()
  phone?: string;
}
