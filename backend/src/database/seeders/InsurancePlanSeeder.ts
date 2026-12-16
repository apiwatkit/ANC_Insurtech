import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { InsurancePlan } from '../../entities/insurance-plan.entity';
import { Insurer } from '../../entities/insurer.entity';
import { Category } from '../../entities/category.entity';

export class InsurancePlanSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const now = new Date();

    const insurer = await em.findOne(Insurer, {
      name: 'บริษัท วิริยะประกันภัย จำกัด (มหาชน)',
    });

    const motorCategory = await em.findOne(Category, {
      code: 'MOTOR',
    });

    const healthCategory = await em.findOne(Category, {
      code: 'HEALTH',
    });

    if (!insurer) {
      throw new Error('Insurer not found. Please run InsurerSeeder first.');
    }

    if (!motorCategory || !healthCategory) {
      throw new Error('Category not found. Please run CategorySeeder first.');
    }

    const plans = [
      {
        insurer,
        category: motorCategory,
        planCode: 'MOTOR-001',
        name: 'ประกันภัยรถยนต์ชั้น 1',
        description: 'ประกันภัยรถยนต์ประเภท 1',
      },
      {
        insurer,
        category: motorCategory,
        planCode: 'MOTOR-002',
        name: 'ประกันภัยรถยนต์ชั้น 2+',
        description: 'ประกันภัยรถยนต์ประเภท 2 พลัส',
      },
      {
        insurer,
        category: motorCategory,
        planCode: 'MOTOR-003',
        name: 'ประกันภัยรถยนต์ชั้น 3+',
        description: 'ประกันภัยรถยนต์ประเภท 3 พลัส',
      },
      {
        insurer,
        category: healthCategory,
        planCode: 'HEALTH-001',
        name: 'ประกันสุขภาพเหมาจ่าย',
        description: 'ประกันสุขภาพแบบเหมาจ่ายค่ารักษาพยาบาล',
      },
    ];

    for (const plan of plans) {
      const exists = await em.findOne(InsurancePlan, {
        planCode: plan.planCode,
      });

      if (!exists) {
        em.create(InsurancePlan, {
          ...plan,
          isActive: true,
          createdAt: now,
          updatedAt: now,
        });
      }
    }

    await em.flush();
  }
}
