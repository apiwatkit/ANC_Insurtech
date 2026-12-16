import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { OrderItem } from '../../entities/order-item.entity';
import { Order } from '../../entities/order.entity';
import { InsurancePlan } from '../../entities/insurance-plan.entity';

export class OrderItemSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const orders = await em.find(Order, {});
    const plans = await em.find(InsurancePlan, {}, { populate: ['insurer'] });

    const findOrder = (orderNo: string) => {
      const order = orders.find((item) => item.orderNo === orderNo);

      if (!order) {
        throw new Error(`Order not found: ${orderNo}`);
      }

      return order;
    };

    const findPlan = (planCode: string) => {
      const plan = plans.find((item) => item.planCode === planCode);

      if (!plan) {
        throw new Error(`InsurancePlan not found: ${planCode}`);
      }

      return plan;
    };

    const orderItems = [
      {
        orderNo: 'ORD-2026-0001',
        planCode: 'MOTOR-001',
        premiumSnapshot: '15000.00',
      },
      {
        orderNo: 'ORD-2026-0002',
        planCode: 'HEALTH-001',
        premiumSnapshot: '18000.00',
      },
      {
        orderNo: 'ORD-2026-0003',
        planCode: 'MOTOR-002',
        premiumSnapshot: '9500.00',
      },
    ];

    for (const item of orderItems) {
      const order = findOrder(item.orderNo);
      const plan = findPlan(item.planCode);

      const exists = await em.findOne(OrderItem, {
        order,
        plan,
      });

      if (!exists) {
        em.create(OrderItem, {
          order,
          plan,
          planNameSnapshot: plan.name,
          insurerNameSnapshot: plan.insurer.name,
          premiumSnapshot: item.premiumSnapshot,
          createdAt: new Date(),
        });
      }
    }

    await em.flush();
  }
}
