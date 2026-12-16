import { Module } from '@nestjs/common';
import { InsurancePlanController } from './insurance-plan.controller';
import { InsurancePlanService } from './insurance-plan.service';
import { InsurancePlan } from '@/entities';
import { MikroOrmModule } from '@mikro-orm/nestjs';

@Module({
  imports: [MikroOrmModule.forFeature([InsurancePlan])],
  controllers: [InsurancePlanController],
  providers: [InsurancePlanService],
  exports: [InsurancePlanService],
})
export class InsurancePlanModule {}
