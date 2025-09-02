import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto';
import { JwtAuthGuard } from '../auth/jwt.guard';

@ApiTags('applications')
@Controller('applications')
export class ApplicationsController {
  constructor(private readonly service: ApplicationsService) {}

  @Post()
  create(@Body() dto: CreateApplicationDto, @Req() req: any) {
    const u = req?.user;
    const userId = u?.userId || u?.sub || u?.id || null;

    return this.service.create({
      name: dto.name,
      email: dto.email,
      user: userId ? ({ id: userId } as any) : null,
    });
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get()
  list() {
    return this.service.findAll();
  }
}
