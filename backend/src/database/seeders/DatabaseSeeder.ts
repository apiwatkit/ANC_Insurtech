import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { InsurerSeeder } from './InsurerSeeder';
import { CategorySeeder } from './CategorySeeder';
import { InsurancePlanSeeder } from './InsurancePlanSeeder';
import { CoverageSeeder } from './CoverageSeeder';
import { PlanCoverageSeeder } from './PlanCoverageSeeder';
import { PlanPremiumSeeder } from './PlanPremiumSeeder';
import { OrderSeeder } from './OrderSeeder';
import { OrderItemSeeder } from './OrderItemSeeder';
import { InsuredSeeder } from './InsuredSeeder';
import { InsuredPersonSeeder } from './InsuredPersonSeeder';
import { OrderStatusHistorySeeder } from './OrderStatusHistorySeeder';

export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    await this.call(em, [
      InsurerSeeder,
      CategorySeeder,
      InsurancePlanSeeder,
      CoverageSeeder,
      PlanCoverageSeeder,
      PlanPremiumSeeder,
      OrderSeeder,
      OrderItemSeeder,
      InsuredSeeder,
      InsuredPersonSeeder,
      OrderStatusHistorySeeder,
    ]);
  }
}
