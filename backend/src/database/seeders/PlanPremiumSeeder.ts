import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { PlanPremium } from '../../entities/plan-premium.entity';
import { InsurancePlan } from '../../entities/insurance-plan.entity';

export class PlanPremiumSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const plans = await em.find(InsurancePlan, {});

    const findPlan = (planCode: string) => {
      const plan = plans.find((item) => item.planCode === planCode);

      if (!plan) {
        throw new Error(`InsurancePlan not found: ${planCode}`);
      }

      return plan;
    };

    const premiums = [
      {
        planCode: 'MOTOR-001',
        minAge: 18,
        maxAge: 25,
        premium: '18000.00',
      },
      {
        planCode: 'MOTOR-001',
        minAge: 26,
        maxAge: 40,
        premium: '15000.00',
      },
      {
        planCode: 'MOTOR-001',
        minAge: 41,
        maxAge: 60,
        premium: '14000.00',
      },
      {
        planCode: 'MOTOR-002',
        minAge: 18,
        maxAge: 40,
        premium: '9500.00',
      },
      {
        planCode: 'MOTOR-002',
        minAge: 41,
        maxAge: 60,
        premium: '8500.00',
      },
      {
        planCode: 'HEALTH-001',
        minAge: 18,
        maxAge: 30,
        premium: '12000.00',
      },
      {
        planCode: 'HEALTH-001',
        minAge: 31,
        maxAge: 45,
        premium: '18000.00',
      },
      {
        planCode: 'HEALTH-001',
        minAge: 46,
        maxAge: 60,
        premium: '25000.00',
      },
    ];

    for (const item of premiums) {
      const plan = findPlan(item.planCode);

      const exists = await em.findOne(PlanPremium, {
        plan,
        minAge: item.minAge,
        maxAge: item.maxAge,
      });

      if (!exists) {
        const now = new Date();

        em.create(PlanPremium, {
          plan,
          minAge: item.minAge,
          maxAge: item.maxAge,
          premium: item.premium,
          effectiveFrom: now,
          effectiveTo: undefined,
          createdAt: now,
        });
      }
    }

    await em.flush();
  }
}
