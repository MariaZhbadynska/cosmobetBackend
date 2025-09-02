import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MaxLength } from 'class-validator';

export class CreateApplicationDto {
  @ApiProperty() @IsString() @MaxLength(100) name: string;
  @ApiProperty() @IsEmail() email: string;
}
