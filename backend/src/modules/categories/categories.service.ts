import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/mysql';
import { Category } from '@/entities';

@Injectable()
export class CategoriesService {
  constructor(private readonly em: EntityManager) {}

  async findAll() {
    return this.em.find(
      Category,
      {},
      {
        orderBy: { id: 'ASC' },
      },
    );
  }
}
