import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { InsurancePlan } from '../../entities/insurance-plan.entity';
import { Insurer } from '../../entities/insurer.entity';
import { Category } from '../../entities/category.entity';

export class InsurancePlanSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const insurers = await em.find(Insurer, {
      name: {
        $in: ['ประกัน A', 'ประกัน B', 'ประกัน C', 'ประกัน D'],
      },
    });

    const insurerMap = new Map(
      insurers.map((insurer) => [insurer.name, insurer]),
    );

    const categories = await em.find(Category, {});

    const categoryMap = new Map(
      categories.map((category) => [category.code, category]),
    );

    const requiredInsurers = ['ประกัน A', 'ประกัน B', 'ประกัน C', 'ประกัน D'];

    for (const name of requiredInsurers) {
      if (!insurerMap.has(name)) {
        throw new Error(
          `Insurer ${name} not found. Please run InsurerSeeder first.`,
        );
      }
    }

    const motorCategory = categoryMap.get('MOTOR');
    const healthCategory = categoryMap.get('HEALTH');

    if (!motorCategory || !healthCategory) {
      throw new Error('Category not found. Please run CategorySeeder first.');
    }

    const plans = [
      {
        insurer: insurerMap.get('ประกัน A')!,
        category: motorCategory,
        planCode: 'MOTOR-001',
        name: 'ประกันภัยรถยนต์ชั้น 1',
        description: 'ประกันภัยรถยนต์ประเภท 1',
      },
      {
        insurer: insurerMap.get('ประกัน B')!,
        category: motorCategory,
        planCode: 'MOTOR-002',
        name: 'ประกันภัยรถยนต์ชั้น 2+',
        description: 'ประกันภัยรถยนต์ประเภท 2 พลัส',
      },
      {
        insurer: insurerMap.get('ประกัน C')!,
        category: motorCategory,
        planCode: 'MOTOR-003',
        name: 'ประกันภัยรถยนต์ชั้น 3+',
        description: 'ประกันภัยรถยนต์ประเภท 3 พลัส',
      },
      {
        insurer: insurerMap.get('ประกัน D')!,
        category: motorCategory,
        planCode: 'MOTOR-004',
        name: 'ประกันภัยรถยนต์ชั้น 1 แบบประหยัด',
        description: 'ประกันภัยรถยนต์ประเภท 1 สำหรับผู้ต้องการเบี้ยประหยัด',
      },
      {
        insurer: insurerMap.get('ประกัน A')!,
        category: healthCategory,
        planCode: 'HEALTH-001',
        name: 'ประกันสุขภาพเหมาจ่าย',
        description: 'ประกันสุขภาพแบบเหมาจ่ายค่ารักษาพยาบาล',
      },
      {
        insurer: insurerMap.get('ประกัน B')!,
        category: healthCategory,
        planCode: 'HEALTH-002',
        name: 'ประกันสุขภาพผู้ป่วยใน',
        description: 'ประกันสุขภาพเน้นความคุ้มครองผู้ป่วยใน',
      },
      {
        insurer: insurerMap.get('ประกัน C')!,
        category: healthCategory,
        planCode: 'HEALTH-003',
        name: 'ประกันสุขภาพครอบครัว',
        description: 'ประกันสุขภาพสำหรับสมาชิกในครอบครัว',
      },
      {
        insurer: insurerMap.get('ประกัน D')!,
        category: healthCategory,
        planCode: 'HEALTH-004',
        name: 'ประกันสุขภาพแบบพื้นฐาน',
        description: 'ประกันสุขภาพสำหรับความคุ้มครองพื้นฐาน',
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
        });
      }
    }

    await em.flush();
  }
}
