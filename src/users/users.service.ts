import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}

  findAll() {
    return this.repo.find({
      select: ['id', 'email', 'name', 'surname', 'age', 'createdAt'],
      order: { createdAt: 'DESC' },
    });
  }

  findAllPaginated(skip = 0, take = 20) {
    return this.repo.findAndCount({
      select: ['id', 'email', 'name', 'surname', 'age', 'createdAt'],
      order: { createdAt: 'DESC' },
      skip,
      take,
    });
  }

  findByEmail(email: string) {
    return this.repo.findOne({ where: { email } });
  }

  create(data: Partial<User>) {
    return this.repo.save(this.repo.create(data));
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }
}
