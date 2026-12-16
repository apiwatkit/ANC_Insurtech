import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { Insurer } from '../../entities/insurer.entity';

export class InsurerSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const now = new Date();

    const insurers = [
      {
        name: 'บริษัท วิริยะประกันภัย จำกัด (มหาชน)',
      },
      {
        name: 'บริษัท กรุงเทพประกันภัย จำกัด (มหาชน)',
      },
      {
        name: 'บริษัท ทิพยประกันภัย จำกัด (มหาชน)',
      },
    ];

    for (const insurer of insurers) {
      const exists = await em.findOne(Insurer, {
        name: insurer.name,
      });

      if (!exists) {
        em.create(Insurer, {
          ...insurer,
          createdAt: now,
          updatedAt: now,
        });
      }
    }
  }
}
