import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Role } from '@prisma/client';
import { IsEmail, IsEnum, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'aibek@demo.kg' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Aibek Toktogulov' })
  @IsString()
  @MinLength(2)
  fullName: string;

  @ApiProperty({ example: 'TempPass123' })
  @IsString()
  @MinLength(8)
  password: string;

  @ApiPropertyOptional({ enum: Role, default: Role.MEMBER })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @ApiPropertyOptional({ example: 'Marketing' })
  @IsOptional()
  @IsString()
  department?: string;
}