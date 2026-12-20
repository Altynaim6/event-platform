import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Demo Company LLC' })
  @IsString()
  @MinLength(2)
  companyName: string;

  @ApiProperty({ example: 'Altynai Munduzbaeva' })
  @IsString()
  @MinLength(2)
  fullName: string;

  @ApiProperty({ example: 'admin@demo.kg' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'StrongPass123' })
  @IsString()
  @MinLength(8)
  password: string;
}