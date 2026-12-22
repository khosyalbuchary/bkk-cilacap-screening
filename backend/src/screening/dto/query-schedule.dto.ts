import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsOptional, IsString } from 'class-validator';

export class QueryScheduleDto {
  @ApiPropertyOptional({ example: '2026-12-25', description: 'Filter tanggal kunjungan' })
  @IsDateString()
  @IsOptional()
  date?: string;

  @ApiPropertyOptional({ example: 'clxpost123...', description: 'Filter berdasarkan ID Pos Karantina' })
  @IsString()
  @IsOptional()
  postId?: string;
}