import { EntityManager } from '@mikro-orm/core';
import { Seeder } from '@mikro-orm/seeder';

import { CategorySeeder } from './CategorySeeder';
import { InsurerSeeder } from './InsurerSeeder';
import { InsurancePlanSeeder } from './InsurancePlanSeeder';
import { CoverageSeeder } from './CoverageSeeder';
import { PlanCoverageSeeder } from './PlanCoverageSeeder';
import { PlanPremiumSeeder } from './PlanPremiumSeeder';

export class DatabaseSeeder extends Seeder {
  async run(em: EntityManager): Promise<void> {
    await this.call(em, [
      CategorySeeder,
      InsurerSeeder,
      InsurancePlanSeeder,
      CoverageSeeder,
      PlanCoverageSeeder,
      PlanPremiumSeeder,
    ]);
  }
}
