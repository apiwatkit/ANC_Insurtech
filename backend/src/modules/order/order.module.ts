import { Module } from '@nestjs/common';

import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import {
  InsurancePlan,
  Insured,
  InsuredPerson,
  Order,
  OrderItem,
  OrderStatusHistory,
  PlanPremium,
} from '@/entities';

@Module({
  imports: [
    MikroOrmModule.forFeature([
      Order,
      OrderItem,
      OrderStatusHistory,
      Insured,
      InsuredPerson,
      InsurancePlan,
      PlanPremium,
    ]),
  ],
  controllers: [OrderController],
  providers: [OrderService],
  exports: [OrderService],
})
export class OrderModule {}
