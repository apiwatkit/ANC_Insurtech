import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Module } from '@nestjs/common';

import mikroOrmConfig from '../configuration/mikro-orm.config';
import {
  Insurer,
  Category,
  InsurancePlan,
  Coverage,
  PlanCoverage,
  PlanPremium,
  Order,
  OrderItem,
  Insured,
  InsuredPerson,
  OrderStatusHistory,
} from '@/entities';

const entities = [
  Insurer,
  Category,
  InsurancePlan,
  Coverage,
  PlanCoverage,
  PlanPremium,
  Order,
  OrderItem,
  Insured,
  InsuredPerson,
  OrderStatusHistory,
];
const repositoryModule = MikroOrmModule.forFeature(entities);

@Module({
  imports: [MikroOrmModule.forRoot(mikroOrmConfig), repositoryModule],
  exports: [repositoryModule],
})
export class OrmModule {}
