import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
} from '@mikro-orm/decorators/legacy';
import { Collection, OptionalProps } from '@mikro-orm/core';
import { PlanCoverage } from '.';

@Entity({ tableName: 'coverages' })
export class Coverage {
  [OptionalProps]?: 'createdAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @Property({ type: 'string', length: 255 })
  name!: string;

  @Property({ type: 'text', nullable: true })
  description?: string;

  @OneToMany(() => PlanCoverage, (coverage) => coverage.coverage)
  planCoverages = new Collection<PlanCoverage>(this);

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
