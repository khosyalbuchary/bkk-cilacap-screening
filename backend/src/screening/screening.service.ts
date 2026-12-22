import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ScreeningStatus } from '@prisma/client';
import { CreateScreeningDto } from './dto/create-screening.dto';
import { UpdateScreeningStatusDto } from './dto/update-screening-status.dto';
import { QueryScheduleDto } from './dto/query-schedule.dto';

@Injectable()
export class ScreeningService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateScreeningDto) {
    const post = await this.prisma.quarantinePost.findUnique({
      where: { id: dto.postId },
    });
    if (!post) {
      throw new NotFoundException(`Pos karantina dengan ID ${dto.postId} tidak ditemukan`);
    }

    const visitDate = new Date(dto.visitDate);
    const startOfDay = new Date(visitDate);
    startOfDay.setUTCHours(0, 0, 0, 0);
    const endOfDay = new Date(visitDate);
    endOfDay.setUTCHours(23, 59, 59, 999);

    const bookedCount = await this.prisma.screening.count({
      where: {
        postId: dto.postId,
        visitDate: { gte: startOfDay, lte: endOfDay },
        status: { not: ScreeningStatus.CANCELLED },
      },
    });

    if (bookedCount >= post.dailyQuota) {
      throw new BadRequestException(
        `Kuota harian pos ${post.name} pada tanggal tersebut sudah penuh (${post.dailyQuota}/${post.dailyQuota})`,
      );
    }

    return this.prisma.screening.create({
      data: {
        nik: dto.nik,
        fullName: dto.fullName,
        email: dto.email,
        phone: dto.phone,
        category: dto.category,
        symptomsJson: dto.symptomsJson,
        aiSummary: dto.aiSummary,
        riskLevel: dto.riskLevel,
        visitDate,
        timeSlot: dto.timeSlot,
        postId: dto.postId,
        serviceId: dto.serviceId,
        userId: dto.userId,
      },
      include: {
        post: true,
        service: true,
        certificate: true,
      },
    });
  }

  async findAll(nik?: string) {
    return this.prisma.screening.findMany({
      where: nik ? { nik } : undefined,
      include: {
        post: true,
        service: true,
        certificate: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const screening = await this.prisma.screening.findUnique({
      where: { id },
      include: {
        post: true,
        service: true,
        certificate: true,
      },
    });
    if (!screening) {
      throw new NotFoundException(`Skrining dengan ID ${id} tidak ditemukan`);
    }
    return screening;
  }

  async updateStatus(id: string, dto: UpdateScreeningStatusDto) {
    await this.findOne(id);
    return this.prisma.screening.update({
      where: { id },
      data: { status: dto.status },
      include: {
        post: true,
        service: true,
        certificate: true,
      },
    });
  }

  async getSchedules(query: QueryScheduleDto) {
    const posts = await this.prisma.quarantinePost.findMany({
      where: query.postId ? { id: query.postId } : undefined,
      orderBy: { code: 'asc' },
    });

    const targetDate = query.date ? new Date(query.date) : new Date();
    const startOfDay = new Date(targetDate);
    startOfDay.setUTCHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setUTCHours(23, 59, 59, 999);

    return Promise.all(
      posts.map(async (post) => {
        const bookedCount = await this.prisma.screening.count({
          where: {
            postId: post.id,
            visitDate: { gte: startOfDay, lte: endOfDay },
            status: { not: ScreeningStatus.CANCELLED },
          },
        });

        return {
          postId: post.id,
          code: post.code,
          name: post.name,
          address: post.address,
          doctorInCharge: post.doctorInCharge,
          date: startOfDay.toISOString().split('T')[0],
          dailyQuota: post.dailyQuota,
          booked: bookedCount,
          available: Math.max(0, post.dailyQuota - bookedCount),
        };
      }),
    );
  }
}