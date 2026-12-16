import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Category } from '../../entities/category.entity';

export class CategorySeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const categories = [
      {
        code: 'LIFE',
        name: 'ประกันชีวิต',
      },
      {
        code: 'HEALTH',
        name: 'ประกันสุขภาพ',
      },
      {
        code: 'MOTOR',
        name: 'ประกันภัยรถยนต์',
      },
      {
        code: 'PA',
        name: 'ประกันอุบัติเหตุส่วนบุคคล',
      },
      {
        code: 'TRAVEL',
        name: 'ประกันภัยการเดินทาง',
      },
      {
        code: 'PROPERTY',
        name: 'ประกันภัยทรัพย์สิน',
      },
    ];

    for (const category of categories) {
      const exists = await em.findOne(Category, {
        code: category.code,
      });

      if (!exists) {
        em.create(Category, category);
      }
    }

    await em.flush();
  }
}
