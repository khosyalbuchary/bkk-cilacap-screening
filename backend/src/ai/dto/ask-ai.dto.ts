// @ts-nocheck
import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AskAiDto {
  @ApiProperty({
    example:
      'Saya batuk lebih dari 2 minggu dan sering berkeringat di malam hari. Apakah saya perlu skrining TB?',
  })
  @IsString()
  @MinLength(5)
  prompt!: string;
}
