import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Unique,
} from '@mikro-orm/decorators/legacy';
import { Collection } from '@mikro-orm/core';
import { InsuredPerson } from '.';

@Entity({ tableName: 'insureds' })
@Unique({ properties: ['nationalId'] })
export class Insured {
  @PrimaryKey()
  id!: number;

  @Property({ length: 13 })
  nationalId!: string;

  @Property({ length: 100 })
  firstName!: string;

  @Property({ length: 100 })
  lastName!: string;

  @Property({ columnType: 'date' })
  dateOfBirth!: Date;

  @OneToMany(() => InsuredPerson, (person) => person.insured)
  orderItems = new Collection<InsuredPerson>(this);

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();

  @Property({ onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt = new Date();
}
