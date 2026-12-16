import { Module } from '@nestjs/common';
import { MikroOrmModule } from '@mikro-orm/nestjs';

import { ConfigModule } from './config.module';
import { InsurancePlanModule } from './insurance-plan/insurance-plan.module';
import { OrderModule } from './order/order.module';

import mikroOrmConfig from '../configuration/mikro-orm.config';

@Module({
  imports: [
    ConfigModule,
    MikroOrmModule.forRoot(mikroOrmConfig),
    InsurancePlanModule,
    OrderModule,
  ],
})
export class AppModule {}
