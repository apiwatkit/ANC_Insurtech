import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { Insured } from '../../entities/insured.entity';

export class InsuredSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const insureds = [
      {
        nationalId: '1101700203451',
        firstName: 'กิตติ',
        lastName: 'สุขใจ',
        dateOfBirth: new Date('1990-05-15'),
      },
      {
        nationalId: '1101700203452',
        firstName: 'พิมพ์ชนก',
        lastName: 'ใจดี',
        dateOfBirth: new Date('1995-08-20'),
      },
      {
        nationalId: '1101700203453',
        firstName: 'ธนกร',
        lastName: 'มั่นคง',
        dateOfBirth: new Date('1985-03-10'),
      },
    ];

    for (const item of insureds) {
      const exists = await em.findOne(Insured, {
        nationalId: item.nationalId,
      });

      if (!exists) {
        const now = new Date();

        em.create(Insured, {
          ...item,
          createdAt: now,
          updatedAt: now,
        });
      }
    }

    await em.flush();
  }
}
