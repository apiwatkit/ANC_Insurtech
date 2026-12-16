import { Module } from '@nestjs/common';
import { ConfigModule } from './config.module';
import { OrmModule } from './orm.module';
import { InsurancePlanModule } from './insurance-plan/insurance-plan.module';

@Module({
  imports: [ConfigModule, OrmModule, InsurancePlanModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
