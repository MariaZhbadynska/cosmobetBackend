import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Application } from './application.entity';

@Injectable()
export class ApplicationsService {
  constructor(@InjectRepository(Application) private readonly repo: Repository<Application>) {}

  create(data: Partial<Application>) {
    return this.repo.save(this.repo.create(data));
  }

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }
}
