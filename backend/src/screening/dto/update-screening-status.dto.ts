import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { ScreeningStatus } from '@prisma/client';

export class UpdateScreeningStatusDto {
  @ApiProperty({ enum: ScreeningStatus, example: ScreeningStatus.VERIFIED })
  @IsEnum(ScreeningStatus)
  status: ScreeningStatus;
}