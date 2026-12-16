import { Module } from '@nestjs/common';
import { InsurancePlanController } from './insurance-plan.controller';
import { InsurancePlanService } from './insurance-plan.service';
import { OrmModule } from '../orm.module';

@Module({
  imports: [OrmModule],
  controllers: [InsurancePlanController],
  providers: [InsurancePlanService],
  exports: [InsurancePlanService],
})
export class InsurancePlanModule {}
