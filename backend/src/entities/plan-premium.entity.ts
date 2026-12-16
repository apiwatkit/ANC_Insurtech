import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Index,
} from '@mikro-orm/decorators/legacy';
import { InsurancePlan } from '.';
import { OptionalProps } from '@mikro-orm/core';

@Entity({ tableName: 'plan_premiums' })
@Index({ properties: ['plan', 'minAge', 'maxAge'] })
export class PlanPremium {
  [OptionalProps]?: 'createdAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @ManyToOne(() => InsurancePlan)
  plan!: InsurancePlan;

  @Property({ type: 'number' })
  minAge!: number;

  @Property({ type: 'number' })
  maxAge!: number;

  @Property({ type: 'decimal', precision: 15, scale: 2 })
  premium!: string;

  @Property({ type: 'Date', nullable: true })
  effectiveFrom!: Date;

  @Property({ type: 'Date', columnType: 'date', nullable: true })
  effectiveTo?: Date;

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
