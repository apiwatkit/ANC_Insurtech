import {
  Entity,
  PrimaryKey,
  Property,
  ManyToOne,
  Unique,
} from '@mikro-orm/decorators/legacy';
import { Insured, OrderItem } from '.';

@Entity({ tableName: 'insured_persons' })
@Unique({ properties: ['orderItem', 'insured'] })
export class InsuredPerson {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => OrderItem)
  orderItem!: OrderItem;

  @ManyToOne(() => Insured)
  insured!: Insured;

  // Age at purchase time
  @Property()
  ageAtPurchase!: number;

  // Premium for this insured person at purchase time
  @Property({ columnType: 'decimal(12,2)' })
  premiumSnapshot!: string;

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();
}
