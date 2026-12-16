import { Controller, Get } from '@nestjs/common';

import { InsurersService } from './insurers.service';

@Controller('insurers')
export class InsurersController {
  constructor(private readonly insurersService: InsurersService) {}

  @Get()
  findAll() {
    return this.insurersService.findAll();
  }
}
