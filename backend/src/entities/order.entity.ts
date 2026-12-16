import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Enum,
} from '@mikro-orm/decorators/legacy';
import { Collection, OptionalProps } from '@mikro-orm/core';
import { OrderStatus } from '../enums';
import { OrderItem, OrderStatusHistory } from '.';

@Entity({ tableName: 'orders' })
export class Order {
  [OptionalProps]?: 'createdAt' | 'updatedAt';

  @PrimaryKey({ type: 'number' })
  id!: number;

  @Property({ type: 'string', length: 50, unique: true })
  orderNo!: string;

  // Buyer information
  @Property({ type: 'string', length: 100 })
  buyerFirstName!: string;

  @Property({ type: 'string', length: 100 })
  buyerLastName!: string;

  @Property({ type: 'string', length: 255 })
  email!: string;

  @Property({ type: 'string', length: 30 })
  phone!: string;

  @Property({ type: 'text' })
  shippingAddress!: string;

  // Order status
  @Enum(() => OrderStatus)
  status: OrderStatus = OrderStatus.PLACED_ORDER;

  @Property({ type: 'Date' })
  orderedAt = new Date();

  @Property({ type: 'Date', nullable: true })
  paidAt?: Date;

  @Property({ type: 'Date', nullable: true })
  cancelledAt?: Date;

  // Relations
  @OneToMany(() => OrderItem, (item) => item.order)
  items = new Collection<OrderItem>(this);

  @OneToMany(() => OrderStatusHistory, (history) => history.order)
  statusHistories = new Collection<OrderStatusHistory>(this);

  @Property({ onCreate: () => new Date() })
  createdAt = new Date();

  @Property({ onCreate: () => new Date(), onUpdate: () => new Date() })
  updatedAt = new Date();
}
