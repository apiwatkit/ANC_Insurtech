import 'dotenv/config';
import { defineConfig } from '@mikro-orm/mysql';
import { UnderscoreNamingStrategy } from '@mikro-orm/core';

import { Insurer } from '../entities/insurer.entity';
import { Category } from '../entities/category.entity';
import { InsurancePlan } from '../entities/insurance-plan.entity';
import { Coverage } from '../entities/coverage.entity';
import { PlanCoverage } from '../entities/plan-coverage.entity';
import { PlanPremium } from '../entities/plan-premium.entity';
import { Order } from '../entities/order.entity';
import { OrderItem } from '../entities/order-item.entity';
import { Insured } from '../entities/insured.entity';
import { InsuredPerson } from '../entities/insured-person.entity';
import { OrderStatusHistory } from '../entities/order-status-history.entity';
import configuration from '.';
import { Migrator } from '@mikro-orm/migrations';
import { SeedManager } from '@mikro-orm/seeder';

const config = configuration();

export default defineConfig({
  ...config.database,

  entities: [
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
  ],

  namingStrategy: UnderscoreNamingStrategy,

  extensions: [Migrator, SeedManager],
  migrations: {
    path: './src/database/migrations',
    pathTs: './src/database/migrations',
    glob: '!(*.d).{js,ts}',
    tableName: 'mikro_orm_migrations',
  },
  seeder: {
    path: 'dist/database/seeders',
    pathTs: 'src/database/seeders',
    defaultSeeder: 'DatabaseSeeder',
    emit: 'ts',
  },

  debug: true,
});
