import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';
import { Coverage, InsurancePlan } from '.';

@Entity({ tableName: 'plan_coverages' })
@Unique({ properties: ['plan', 'coverage'] })
export class PlanCoverage {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => InsurancePlan)
  plan!: InsurancePlan;

  @ManyToOne(() => Coverage)
  coverage!: Coverage;

  @Property({ columnType: 'decimal(15,2)' })
  sumInsured!: string;

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
