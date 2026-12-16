import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { PlanCoverage } from '../../entities/plan-coverage.entity';
import { InsurancePlan } from '../../entities/insurance-plan.entity';
import { Coverage } from '../../entities/coverage.entity';

export class PlanCoverageSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const plans = await em.find(InsurancePlan, {});
    const coverages = await em.find(Coverage, {});

    const findPlan = (planCode: string) => {
      const plan = plans.find((item) => item.planCode === planCode);

      if (!plan) {
        throw new Error(`InsurancePlan not found: ${planCode}`);
      }

      return plan;
    };

    const findCoverage = (name: string) => {
      const coverage = coverages.find((item) => item.name === name);

      if (!coverage) {
        throw new Error(`Coverage not found: ${name}`);
      }

      return coverage;
    };

    const planCoverages = [
      {
        planCode: 'MOTOR-001',
        coverageName: 'คุ้มครองความเสียหายต่อตัวรถยนต์',
        sumInsured: '500000.00',
      },
      {
        planCode: 'MOTOR-001',
        coverageName: 'คุ้มครองความรับผิดต่อบุคคลภายนอก',
        sumInsured: '1000000.00',
      },
      {
        planCode: 'MOTOR-001',
        coverageName: 'คุ้มครองรถยนต์สูญหายและไฟไหม้',
        sumInsured: '500000.00',
      },
      {
        planCode: 'MOTOR-002',
        coverageName: 'คุ้มครองความรับผิดต่อบุคคลภายนอก',
        sumInsured: '1000000.00',
      },
      {
        planCode: 'MOTOR-002',
        coverageName: 'คุ้มครองรถยนต์สูญหายและไฟไหม้',
        sumInsured: '500000.00',
      },
      {
        planCode: 'HEALTH-001',
        coverageName: 'ค่ารักษาพยาบาล',
        sumInsured: '1000000.00',
      },
      {
        planCode: 'HEALTH-001',
        coverageName: 'ค่าห้องพักผู้ป่วยใน',
        sumInsured: '5000.00',
      },
    ];

    for (const item of planCoverages) {
      const plan = findPlan(item.planCode);
      const coverage = findCoverage(item.coverageName);

      const exists = await em.findOne(PlanCoverage, {
        plan,
        coverage,
      });

      if (!exists) {
        em.create(PlanCoverage, {
          plan,
          coverage,
          sumInsured: item.sumInsured,
          createdAt: new Date(),
        });
      }
    }

    await em.flush();
  }
}
