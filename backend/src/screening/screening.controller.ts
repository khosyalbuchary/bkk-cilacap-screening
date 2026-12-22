import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ScreeningService } from './screening.service';
import { CreateScreeningDto } from './dto/create-screening.dto';
import { UpdateScreeningStatusDto } from './dto/update-screening-status.dto';
import { QueryScheduleDto } from './dto/query-schedule.dto';

@ApiTags('Screening & Schedule')
@Controller('screening')
export class ScreeningController {
  constructor(private readonly screeningService: ScreeningService) {}

  @Post()
  @ApiOperation({ summary: 'Daftar skrining baru' })
  @ApiResponse({ status: 201, description: 'Pendaftaran skrining berhasil dibuat.' })
  @ApiResponse({ status: 400, description: 'Kuota harian penuh atau input tidak valid.' })
  @ApiResponse({ status: 404, description: 'Pos karantina tidak ditemukan.' })
  create(@Body() dto: CreateScreeningDto) {
    return this.screeningService.create(dto);
  }

  @Get('schedules')
  @ApiOperation({ summary: 'Cek jadwal & sisa kuota pos karantina' })
  @ApiResponse({ status: 200, description: 'Daftar jadwal dan ketersediaan kuota harian.' })
  getSchedules(@Query() query: QueryScheduleDto) {
    return this.screeningService.getSchedules(query);
  }

  @Get()
  @ApiOperation({ summary: 'Ambil daftar semua skrining (opsional filter NIK)' })
  @ApiQuery({ name: 'nik', required: false, description: 'Filter berdasarkan NIK peserta' })
  findAll(@Query('nik') nik?: string) {
    return this.screeningService.findAll(nik);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Ambil detail skrining berdasarkan ID' })
  @ApiResponse({ status: 404, description: 'Skrining tidak ditemukan.' })
  findOne(@Param('id') id: string) {
    return this.screeningService.findOne(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update status skrining (PENDING, VERIFIED, COMPLETED, CANCELLED)' })
  @ApiResponse({ status: 200, description: 'Status skrining berhasil diperbarui.' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateScreeningStatusDto) {
    return this.screeningService.updateStatus(id, dto);
  }
}