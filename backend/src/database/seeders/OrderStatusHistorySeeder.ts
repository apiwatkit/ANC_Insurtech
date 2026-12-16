import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { OrderStatusHistory } from '../../entities/order-status-history.entity';
import { Order } from '../../entities/order.entity';
import { OrderStatus } from '@/enums';

export class OrderStatusHistorySeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    const orders = await em.find(Order, {});

    const findOrder = (orderNo: string) => {
      const order = orders.find((item) => item.orderNo === orderNo);

      if (!order) {
        throw new Error(`Order not found: ${orderNo}`);
      }

      return order;
    };

    const histories = [
      {
        orderNo: 'ORD-2026-0001',
        oldStatus: undefined,
        newStatus: OrderStatus.PLACED_ORDER,
        changedAt: new Date('2026-12-10T09:00:00'),
        remark: 'สร้างคำสั่งซื้อเรียบร้อยแล้ว',
      },
      {
        orderNo: 'ORD-2026-0002',
        oldStatus: undefined,
        newStatus: OrderStatus.PLACED_ORDER,
        changedAt: new Date('2026-12-11T10:30:00'),
        remark: 'สร้างคำสั่งซื้อเรียบร้อยแล้ว',
      },
      {
        orderNo: 'ORD-2026-0003',
        oldStatus: undefined,
        newStatus: OrderStatus.PLACED_ORDER,
        changedAt: new Date('2026-12-12T14:15:00'),
        remark: 'สร้างคำสั่งซื้อเรียบร้อยแล้ว',
      },
    ];

    for (const item of histories) {
      const order = findOrder(item.orderNo);

      const exists = await em.findOne(OrderStatusHistory, {
        order,
        newStatus: item.newStatus,
        changedAt: item.changedAt,
      });

      if (!exists) {
        em.create(OrderStatusHistory, {
          order,
          oldStatus: item.oldStatus,
          newStatus: item.newStatus,
          changedAt: item.changedAt,
          remark: item.remark,
        });
      }
    }

    await em.flush();
  }
}
