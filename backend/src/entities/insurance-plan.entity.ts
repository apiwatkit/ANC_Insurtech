import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  OneToMany,
} from '@mikro-orm/decorators/legacy';
import { Collection, OptionalProps } from '@mikro-orm/core';
import { Category, Insurer, OrderItem, PlanCoverage, PlanPremium } from '.';

@Entity({ tableName: 'insurance_plans' })
export class InsurancePlan {
  [OptionalProps]?: 'createdAt' | 'updatedAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @ManyToOne(() => Insurer)
  insurer!: Insurer;

  @ManyToOne(() => Category)
  category!: Category;

  @Property({ type: 'string', length: 100, unique: true })
  planCode!: string;

  @Property({ type: 'string', length: 255 })
  name!: string;

  @Property({ type: 'text', nullable: true })
  description?: string;

  @Property({ default: true })
  isActive = true;

  @OneToMany(() => PlanCoverage, (coverage) => coverage.plan)
  coverages = new Collection<PlanCoverage>(this);

  @OneToMany(() => PlanPremium, (premium) => premium.plan)
  premiums = new Collection<PlanPremium>(this);

  @OneToMany(() => OrderItem, (item) => item.plan)
  orderItems = new Collection<OrderItem>(this);

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();

  @Property({ onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt = new Date();
}
