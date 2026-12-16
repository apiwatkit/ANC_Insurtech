import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
} from '@mikro-orm/decorators/legacy';
import { Collection, OptionalProps } from '@mikro-orm/core';
import { InsurancePlan } from '.';

@Entity({ tableName: 'insurers' })
export class Insurer {
  [OptionalProps]?: 'createdAt' | 'updatedAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @Property({ type: 'string', length: 255 })
  name!: string;

  @OneToMany(() => InsurancePlan, (plan) => plan.insurer)
  plans = new Collection<InsurancePlan>(this);

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();

  @Property({ onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt = new Date();
}
