import {
  Entity,
  Enum,
  ManyToOne,
  PrimaryKey,
  Property,
} from '@mikro-orm/decorators/legacy';
import { Order } from '.';
import { OrderStatus } from '../enums';

@Entity({ tableName: 'order_status_history' })
export class OrderStatusHistory {
  @PrimaryKey()
  id!: number;

  @ManyToOne(() => Order)
  order!: Order;

  @Enum({ items: () => OrderStatus, nullable: true })
  oldStatus?: OrderStatus;

  @Enum(() => OrderStatus)
  newStatus!: OrderStatus;

  @Property({ columnType: 'datetime' })
  changedAt = new Date();

  @Property({ type: 'text', nullable: true })
  remark?: string;
}
