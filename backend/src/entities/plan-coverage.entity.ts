import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';
import { Coverage, InsurancePlan } from '.';
import { OptionalProps } from '@mikro-orm/core';

@Entity({ tableName: 'plan_coverages' })
@Unique({ properties: ['plan', 'coverage'] })
export class PlanCoverage {
  [OptionalProps]?: 'createdAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @ManyToOne(() => InsurancePlan)
  plan!: InsurancePlan;

  @ManyToOne(() => Coverage)
  coverage!: Coverage;

  @Property({ type: 'decimal', precision: 15, scale: 2 })
  sumInsured!: string;

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
