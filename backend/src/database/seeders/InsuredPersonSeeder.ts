import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { InsuredPerson } from '../../entities/insured-person.entity';
import { OrderItem } from '../../entities/order-item.entity';
import { Insured } from '../../entities/insured.entity';

export class InsuredPersonSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const orderItems = await em.find(
      OrderItem,
      {},
      {
        populate: ['order', 'plan'],
      },
    );

    const insureds = await em.find(Insured, {});

    const findOrderItem = (orderNo: string, planCode: string) => {
      const orderItem = orderItems.find(
        (item) =>
          item.order.orderNo === orderNo && item.plan.planCode === planCode,
      );

      if (!orderItem) {
        throw new Error(`OrderItem not found: ${orderNo} / ${planCode}`);
      }

      return orderItem;
    };

    const findInsured = (nationalId: string) => {
      const insured = insureds.find((item) => item.nationalId === nationalId);

      if (!insured) {
        throw new Error(`Insured not found: ${nationalId}`);
      }

      return insured;
    };

    const insuredPeople = [
      {
        orderNo: 'ORD-2026-0001',
        planCode: 'MOTOR-001',
        nationalId: '1101700203451',
        ageAtPurchase: 36,
        premiumSnapshot: '15000.00',
      },
      {
        orderNo: 'ORD-2026-0002',
        planCode: 'HEALTH-001',
        nationalId: '1101700203452',
        ageAtPurchase: 31,
        premiumSnapshot: '18000.00',
      },
      {
        orderNo: 'ORD-2026-0003',
        planCode: 'MOTOR-002',
        nationalId: '1101700203453',
        ageAtPurchase: 41,
        premiumSnapshot: '9500.00',
      },
    ];

    for (const item of insuredPeople) {
      const orderItem = findOrderItem(item.orderNo, item.planCode);
      const insured = findInsured(item.nationalId);

      const exists = await em.findOne(InsuredPerson, {
        orderItem,
        insured,
      });

      if (!exists) {
        em.create(InsuredPerson, {
          orderItem,
          insured,
          ageAtPurchase: item.ageAtPurchase,
          premiumSnapshot: item.premiumSnapshot,
          createdAt: new Date(),
        });
      }
    }

    await em.flush();
  }
}
