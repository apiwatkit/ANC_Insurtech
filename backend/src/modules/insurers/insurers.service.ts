import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/mysql';
import { Insurer } from '@/entities';

@Injectable()
export class InsurersService {
  constructor(private readonly em: EntityManager) {}

  async findAll() {
    return this.em.find(
      Insurer,
      {},
      {
        orderBy: { id: 'ASC' },
      },
    );
  }
}
