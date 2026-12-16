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
  @PrimaryKey()
  id!: number;

  @Property({ length: 50, unique: true })
  code!: string;

  @Property({ length: 255 })
  name!: string;

  @OneToMany(() => InsurancePlan, (plan) => plan.category)
  plans = new Collection<InsurancePlan>(this);
}
