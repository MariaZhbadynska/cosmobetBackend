import { IsEmail, IsInt, Min, Max, IsString, MinLength } from 'class-validator';

export class RegisterDto {
  @IsString() name: string;
  @IsString() surname: string;
  @IsInt() @Min(18) @Max(120) age: number;
  @IsEmail() email: string;
  @IsString() @MinLength(6) password: string;
}
