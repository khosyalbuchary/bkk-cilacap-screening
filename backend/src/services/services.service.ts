import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  findAllServices() {
    return this.prisma.medicalService.findMany({
      orderBy: { createdAt: 'asc' },
    });
  }

  async findServiceById(id: string) {
    const service = await this.prisma.medicalService.findUnique({
      where: { id },
    });
    if (!service) {
      throw new NotFoundException('Layanan medis tidak ditemukan');
    }
    return service;
  }

  async createService(dto: CreateServiceDto) {
    const existing = await this.prisma.medicalService.findUnique({
      where: { slug: dto.slug },
    });
    if (existing) {
      throw new ConflictException('Slug layanan sudah digunakan');
    }
    return this.prisma.medicalService.create({
      data: {
        slug: dto.slug,
        title: dto.title,
        category: dto.category,
        description: dto.description,
        estimatedTime: dto.estimatedTime,
        price: dto.price ?? 0,
      },
    });
  }

  async updateService(id: string, dto: UpdateServiceDto) {
    await this.findServiceById(id);
    return this.prisma.medicalService.update({
      where: { id },
      data: dto,
    });
  }

  async deleteService(id: string) {
    await this.findServiceById(id);
    return this.prisma.medicalService.delete({
      where: { id },
    });
  }

  findAllPosts() {
    return this.prisma.quarantinePost.findMany({
      orderBy: { code: 'asc' },
    });
  }
}
