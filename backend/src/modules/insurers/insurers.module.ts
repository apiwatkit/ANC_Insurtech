import { Module } from '@nestjs/common';

import { InsurersController } from './insurers.controller';
import { InsurersService } from './insurers.service';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { Insurer } from '@/entities';

@Module({
  imports: [MikroOrmModule.forFeature([Insurer])],
  controllers: [InsurersController],
  providers: [InsurersService],
  exports: [InsurersService],
})
export class InsurersModule {}
