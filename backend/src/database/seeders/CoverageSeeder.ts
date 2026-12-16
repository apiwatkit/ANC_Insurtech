import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';
import { Coverage } from '../../entities/coverage.entity';

export class CoverageSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const coverages = [
      {
        name: 'คุ้มครองความเสียหายต่อตัวรถยนต์',
        description: 'คุ้มครองความเสียหายต่อตัวรถยนต์จากอุบัติเหตุ',
      },
      {
        name: 'คุ้มครองความรับผิดต่อบุคคลภายนอก',
        description: 'คุ้มครองความเสียหายต่อชีวิต ร่างกาย และทรัพย์สินของบุคคลภายนอก',
      },
      {
        name: 'คุ้มครองรถยนต์สูญหายและไฟไหม้',
        description: 'คุ้มครองกรณีรถยนต์สูญหายหรือได้รับความเสียหายจากไฟไหม้',
      },
      {
        name: 'ค่ารักษาพยาบาล',
        description: 'คุ้มครองค่ารักษาพยาบาลจากอุบัติเหตุ',
      },
      {
        name: 'เงินชดเชยกรณีเสียชีวิต',
        description: 'จ่ายเงินชดเชยตามเงื่อนไขความคุ้มครอง',
      },
      {
        name: 'ค่าห้องพักผู้ป่วยใน',
        description: 'คุ้มครองค่าห้องพักระหว่างเข้ารับการรักษาในโรงพยาบาล',
      },
    ];

    for (const coverage of coverages) {
      const exists = await em.findOne(Coverage, {
        name: coverage.name,
      });

      if (!exists) {
        em.create(Coverage, {
          ...coverage,
          createdAt: new Date(),
        });
      }
    }

    await em.flush();
  }
}
