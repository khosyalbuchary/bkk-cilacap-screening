import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { RiskLevel } from '@prisma/client';

export class CreateScreeningDto {
  @ApiProperty({ example: '3301012345670001', description: 'NIK Peserta' })
  @IsString()
  @IsNotEmpty()
  nik: string;

  @ApiProperty({ example: 'Budi Santoso', description: 'Nama lengkap peserta' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ example: 'budi@example.com', description: 'Email aktif peserta' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '081234567890', description: 'Nomor telepon/WhatsApp' })
  @IsString()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({ example: 'TB', description: 'Kategori skrining (misal: TB, HIV, Umrah)' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({
    example: '{"batuk":true,"demam":false}',
    description: 'Data gejala dalam format JSON string',
  })
  @IsString()
  @IsNotEmpty()
  symptomsJson: string;

  @ApiPropertyOptional({ example: 'Risiko rendah berdasarkan gejala awal.' })
  @IsString()
  @IsOptional()
  aiSummary?: string;

  @ApiPropertyOptional({ enum: RiskLevel, default: RiskLevel.LOW })
  @IsEnum(RiskLevel)
  @IsOptional()
  riskLevel?: RiskLevel;

  @ApiProperty({ example: '2026-12-25', description: 'Tanggal kunjungan (ISO 8601)' })
  @IsDateString()
  visitDate: string;

  @ApiProperty({ example: '09:00-10:00', description: 'Slot waktu kunjungan' })
  @IsString()
  @IsNotEmpty()
  timeSlot: string;

  @ApiProperty({ example: 'clxpost123...', description: 'ID Pos Karantina (QuarantinePost)' })
  @IsString()
  @IsNotEmpty()
  postId: string;

  @ApiPropertyOptional({ example: 'clxsvc123...', description: 'ID Layanan Medis (opsional)' })
  @IsString()
  @IsOptional()
  serviceId?: string;

  @ApiPropertyOptional({ example: 'clxuser123...', description: 'ID User (opsional)' })
  @IsString()
  @IsOptional()
  userId?: string;
}