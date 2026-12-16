import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';

import { InsurancePlanService } from './insurance-plan.service';
import { FindInsurancePlansDto } from './dto/find-insurance-plans.dto';

@Controller('insurance-plans')
export class InsurancePlanController {
  constructor(private readonly insurancePlanService: InsurancePlanService) {}

  @Get()
  findAll(@Query() query: FindInsurancePlansDto) {
    return this.insurancePlanService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.insurancePlanService.findOne(id);
  }
}
