// @ts-nocheck
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateServiceDto {
  @ApiProperty({ example: 'vaksinasi-meningitis-karantina' })
  @IsString()
  slug!: string;

  @ApiProperty({ example: 'Vaksinasi Meningitis Karantina' })
  @IsString()
  title!: string;

  @ApiProperty({ example: 'Vaksinasi' })
  @IsString()
  category!: string;

  @ApiProperty({
    example:
      'Layanan vaksinasi meningitis resmi disertai penerbitan e-ICV bagi pelaku perjalanan internasional.',
  })
  @IsString()
  description!: string;

  @ApiProperty({ example: '30 Menit' })
  @IsString()
  estimatedTime!: string;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;
}
