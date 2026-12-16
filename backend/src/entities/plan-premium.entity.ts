import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Index,
} from '@mikro-orm/decorators/legacy';
import { InsurancePlan } from '.';

@Entity({ tableName: 'plan_premiums' })
@Index({ properties: ['plan', 'minAge', 'maxAge'] })
export class PlanPremium {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => InsurancePlan)
  plan!: InsurancePlan;

  @Property()
  minAge!: number;

  @Property()
  maxAge!: number;

  @Property({ columnType: 'decimal(12,2)' })
  premium!: string;

  @Property({ columnType: 'date' })
  effectiveFrom!: Date;

  @Property({ columnType: 'date', nullable: true })
  effectiveTo?: Date;

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
