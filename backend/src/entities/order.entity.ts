import {
  Entity,
  PrimaryKey,
  Property,
  OneToMany,
  Enum,
} from '@mikro-orm/decorators/legacy';
import { Collection } from '@mikro-orm/core';
import { OrderStatus } from '../enums';
import { OrderItem, OrderStatusHistory } from '.';

@Entity({ tableName: 'orders' })
export class Order {
  @PrimaryKey()
  id!: number;

  @Property({ length: 50, unique: true })
  orderNo!: string;

  // Buyer information
  @Property({ length: 100 })
  buyerFirstName!: string;

  @Property({ length: 100 })
  buyerLastName!: string;

  @Property({ length: 255 })
  email!: string;

  @Property({ length: 30 })
  phone!: string;

  @Property({ type: 'text' })
  shippingAddress!: string;

  // Order status
  @Enum(() => OrderStatus)
  status: OrderStatus = OrderStatus.PLACED_ORDER;

  @Property({ columnType: 'datetime' })
  orderedAt = new Date();

  @Property({ columnType: 'datetime', nullable: true })
  paidAt?: Date;

  @Property({ columnType: 'datetime', nullable: true })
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
