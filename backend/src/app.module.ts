import { Module } from '@nestjs/common';
import { ConfigModule } from './modules/config.module';
import { OrmModule } from './modules/orm.module';

@Module({
  imports: [ConfigModule, OrmModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
