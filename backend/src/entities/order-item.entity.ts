import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  OneToMany,
} from '@mikro-orm/decorators/legacy';
import { Collection } from '@mikro-orm/core';
import { InsurancePlan, InsuredPerson, Order } from '.';

@Entity({ tableName: 'order_items' })
export class OrderItem {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Order)
  order!: Order;

  @ManyToOne(() => InsurancePlan)
  plan!: InsurancePlan;

  // Snapshot of plan information at purchase time
  @Property({ length: 255 })
  planNameSnapshot!: string;

  @Property({ length: 255 })
  insurerNameSnapshot!: string;

  // Total premium of all insured persons in this item
  @Property({ columnType: 'decimal(12,2)' })
  premiumSnapshot!: string;

  @OneToMany(() => InsuredPerson, (person) => person.orderItem)
  insuredPersons = new Collection<InsuredPerson>(this);

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
