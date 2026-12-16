import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { Order } from '../../entities/order.entity';
import { OrderStatus } from '@/enums';

export class OrderSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const orders = [
      {
        orderNo: 'ORD-2026-0001',
        buyerFirstName: 'สมชาย',
        buyerLastName: 'ใจดี',
        email: 'somchai@example.com',
        phone: '0812345678',
        shippingAddress: '99 ถนนสุขุมวิท แขวงคลองตัน เขตวัฒนา กรุงเทพมหานคร 10110',
        status: OrderStatus.PLACED_ORDER,
        orderedAt: new Date('2026-12-10T09:00:00'),
      },
      {
        orderNo: 'ORD-2026-0002',
        buyerFirstName: 'สมหญิง',
        buyerLastName: 'รักดี',
        email: 'somying@example.com',
        phone: '0898765432',
        shippingAddress:
          '88 ถนนพหลโยธิน แขวงสามเสนใน เขตพญาไท กรุงเทพมหานคร 10400',
        status: OrderStatus.PLACED_ORDER,
        orderedAt: new Date('2026-12-11T10:30:00'),
      },
      {
        orderNo: 'ORD-2026-0003',
        buyerFirstName: 'วิชัย',
        buyerLastName: 'มั่นคง',
        email: 'wichai@example.com',
        phone: '0861234567',
        shippingAddress: '55 ถนนสีลม แขวงสีลม เขตบางรัก กรุงเทพมหานคร 10500',
        status: OrderStatus.PLACED_ORDER,
        orderedAt: new Date('2026-12-12T14:15:00'),
      },
    ];

    for (const order of orders) {
      const exists = await em.findOne(Order, {
        orderNo: order.orderNo,
      });

      if (!exists) {
        const now = new Date();

        em.create(Order, {
          ...order,
          createdAt: now,
          updatedAt: now,
        });
      }
    }

    await em.flush();
  }
}
