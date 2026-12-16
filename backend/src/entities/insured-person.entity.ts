import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';
import { Insured, OrderItem } from '.';
import { OptionalProps } from '@mikro-orm/core';

@Entity({ tableName: 'insured_persons' })
@Unique({ properties: ['orderItem', 'insured'] })
export class InsuredPerson {
  [OptionalProps]?: 'createdAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @ManyToOne(() => OrderItem)
  orderItem!: OrderItem;

  @ManyToOne(() => Insured)
  insured!: Insured;

  // Age at purchase time
  @Property({ type: 'number' })
  ageAtPurchase!: number;

  // Premium for this insured person at purchase time
  @Property({
    type: 'decimal',
    precision: 15,
    scale: 2,
  })
  premiumSnapshot!: string;

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
