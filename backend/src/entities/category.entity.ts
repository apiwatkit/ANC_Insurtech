import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
} from '@mikro-orm/decorators/legacy';
import { Collection } from '@mikro-orm/core';
import { InsurancePlan } from '.';

@Entity({ tableName: 'categories' })
export class Category {
  @PrimaryKey({ type: 'number' })
  id!: number;

  @Property({ type: 'string', length: 50, unique: true })
  code!: string;

  @Property({ type: 'string', length: 255 })
  name!: string;

  @OneToMany(() => InsurancePlan, (plan) => plan.category)
  plans = new Collection<InsurancePlan>(this);
}
