import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Unique,
} from '@mikro-orm/decorators/legacy';
import { Collection, OptionalProps } from '@mikro-orm/core';
import { InsuredPerson } from '.';

@Entity({ tableName: 'insureds' })
@Unique({ properties: ['nationalId'] })
export class Insured {
  [OptionalProps]?: 'createdAt' | 'updatedAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @Property({ type: 'string', length: 13, unique: true })
  nationalId!: string;

  @Property({ type: 'string', length: 100 })
  firstName!: string;

  @Property({ type: 'string', length: 100 })
  lastName!: string;

  @Property({ type: 'Date' })
  dateOfBirth!: Date;

  @OneToMany(() => InsuredPerson, (person) => person.insured)
  orderItems = new Collection<InsuredPerson>(this);

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();

  @Property({ onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt = new Date();
}
