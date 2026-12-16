import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';

import { ConfigModule } from './config.module';
import { InsurancePlanModule } from './insurance-plan/insurance-plan.module';
import { OrderModule } from './order/order.module';

import mikroOrmConfig from '../configuration/mikro-orm.config';
import { CategoriesModule } from './categories/categories.module';
import { InsurersModule } from './insurers/insurers.module';

@Module({
  imports: [
    ConfigModule,
    MikroOrmModule.forRoot(mikroOrmConfig),
    InsurancePlanModule,
    OrderModule,
    CategoriesModule,
    InsurersModule,
  ],
})
export class AppModule {}
