import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityManager, wrap } from '@mikro-orm/mysql';
import { randomUUID } from 'crypto';

import {
  InsurancePlan,
  PlanPremium,
  Order,
  OrderItem,
  Insured,
  InsuredPerson,
  OrderStatusHistory,
} from '@/entities';

import { OrderStatus } from '@/enums';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(private readonly em: EntityManager) {}

  async create(dto: CreateOrderDto) {
    const orderedAt = new Date();

    const plan = await this.findActiveInsurancePlan(dto.planId);

    const nationalIds = dto.insuredPersons.map((person) => person.nationalId);
    this.checkDuplicateInsuredPersonsInOneOrder(nationalIds);

    return this.em.transactional(async (tx) => {
      const insuredRecords: {
        insured: Insured;
        age: number;
        premium: string;
      }[] = [];

      let totalPremiumCents = 0n;

      for (const person of dto.insuredPersons) {
        const dateOfBirth = new Date(`${person.dateOfBirth}T00:00:00.000Z`);

        this.checkDateOfBirth(dateOfBirth, person.dateOfBirth);

        const age = this.calculateAge(dateOfBirth, orderedAt);
        this.validateAge(age);

        const premiumRecord = await this.findPlanPremium(
          plan.id,
          age,
          orderedAt,
        );

        let insured = await this.findExistingInsured(person.nationalId);

        if (!insured) {
          insured = tx.create(Insured, {
            nationalId: person.nationalId,
            firstName: person.firstName,
            lastName: person.lastName,
            dateOfBirth,
          });
        } else {
          this.checkDateOfBirthNotMatchNationalID(
            insured.dateOfBirth,
            person.dateOfBirth,
          );

          insured.firstName = person.firstName;
          insured.lastName = person.lastName;
        }

        insuredRecords.push({
          insured,
          age,
          premium: premiumRecord.premium,
        });

        totalPremiumCents += this.toCents(premiumRecord.premium);
      }

      const orderNo = this.createOrderNo();

      const order = tx.create(Order, {
        orderNo,
        buyerFirstName: dto.buyerFirstName,
        buyerLastName: dto.buyerLastName,
        email: dto.email,
        phone: dto.phone,
        shippingAddress: dto.shippingAddress,
        status: OrderStatus.PLACED_ORDER,
        orderedAt,
      });

      const totalPremium = this.toMoneyString(totalPremiumCents);

      const orderItem = tx.create(OrderItem, {
        order,
        plan,
        planNameSnapshot: plan.name,
        insurerNameSnapshot: plan.insurer.name,
        premiumSnapshot: totalPremium,
      });

      const insuredPersons = insuredRecords.map((record) =>
        tx.create(InsuredPerson, {
          orderItem,
          insured: record.insured,
          ageAtPurchase: record.age,
          premiumSnapshot: record.premium,
        }),
      );

      const statusHistory = tx.create(OrderStatusHistory, {
        order,
        newStatus: OrderStatus.PLACED_ORDER,
        changedAt: orderedAt,
        remark: 'Order created',
      });

      tx.persist(order);
      tx.persist(orderItem);
      tx.persist(statusHistory);

      for (const record of insuredRecords) {
        tx.persist(record.insured);
      }

      for (const person of insuredPersons) {
        tx.persist(person);
      }

      await tx.flush();

      return {
        id: order.id,
        orderNo: order.orderNo,
        status: order.status,
        orderedAt: order.orderedAt,
        totalPremium,
        buyer: {
          firstName: order.buyerFirstName,
          lastName: order.buyerLastName,
          email: order.email,
          phone: order.phone,
        },
        plan: {
          id: plan.id,
          planCode: plan.planCode,
          name: orderItem.planNameSnapshot,
          insurerName: orderItem.insurerNameSnapshot,
        },
        insuredPersons: insuredRecords.map((record) => ({
          nationalId: record.insured.nationalId,
          firstName: record.insured.firstName,
          lastName: record.insured.lastName,
          ageAtPurchase: record.age,
          premium: record.premium,
        })),
      };
    });
  }

  async findOne(id: number) {
    const order = await this.em.findOne(
      Order,
      { id },
      {
        populate: [
          'items.plan',
          'items.plan.insurer',
          'items.plan.category',
          'items.insuredPersons.insured',
          'statusHistories',
        ],
      },
    );

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    return {
      id: order.id,
      orderNo: order.orderNo,
      status: order.status,
      orderedAt: order.orderedAt,
      buyer: {
        firstName: order.buyerFirstName,
        lastName: order.buyerLastName,
        email: order.email,
        phone: order.phone,
      },
      items: order.items.getItems().map((item) => ({
        planName: item.planNameSnapshot,
        insurerName: item.insurerNameSnapshot,
        totalPremium: item.premiumSnapshot,
        insuredPersons: item.insuredPersons.getItems().map((person) => ({
          firstName: person.insured.firstName,
          lastName: person.insured.lastName,
          ageAtPurchase: person.ageAtPurchase,
          premium: person.premiumSnapshot,
        })),
      })),
      statusHistories: order.statusHistories.getItems().map((history) => ({
        oldStatus: history.oldStatus,
        newStatus: history.newStatus,
        changedAt: history.changedAt,
        remark: history.remark,
      })),
    };
  }

  private calculateAge(dateOfBirth: Date, referenceDate: Date): number {
    let age = referenceDate.getUTCFullYear() - dateOfBirth.getUTCFullYear();

    const monthDifference =
      referenceDate.getUTCMonth() - dateOfBirth.getUTCMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        referenceDate.getUTCDate() < dateOfBirth.getUTCDate())
    ) {
      age--;
    }

    return age;
  }

  private toCents(value: string): bigint {
    const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(value);

    if (!match) {
      throw new BadRequestException('Invalid premium value');
    }

    const whole = BigInt(match[1]);
    const fraction = BigInt((match[2] ?? '').padEnd(2, '0'));

    return whole * 100n + fraction;
  }

  private toMoneyString(cents: bigint): string {
    const whole = cents / 100n;
    const fraction = (cents % 100n).toString().padStart(2, '0');

    return `${whole}.${fraction}`;
  }

  private async findActiveInsurancePlan(
    planId: number,
  ): Promise<InsurancePlan> {
    const plan = await this.em.findOne(
      InsurancePlan,
      {
        id: planId,
        isActive: true,
      },
      {
        populate: ['insurer'],
      },
    );

    if (!plan) {
      throw new NotFoundException('Insurance plan not found or inactive');
    }

    return plan;
  }

  private checkDuplicateInsuredPersonsInOneOrder(nationalIds: string[]) {
    if (new Set(nationalIds).size !== nationalIds.length) {
      throw new BadRequestException('Duplicate national ID in insured persons');
    }
  }

  private checkDateOfBirth(dateOfBirth: Date, personDateOfBirth: string) {
    if (
      Number.isNaN(dateOfBirth.getTime()) ||
      dateOfBirth.toISOString().slice(0, 10) !== personDateOfBirth
    ) {
      throw new BadRequestException('Invalid date of birth');
    }
  }

  private validateAge(age: number) {
    if (age < 0) {
      throw new BadRequestException('Date of birth cannot be in the future');
    }
  }

  private async findPlanPremium(
    planId: number,
    age: number,
    orderedAt: Date,
  ): Promise<PlanPremium> {
    const premiumRecords = await this.em.find(PlanPremium, {
      plan: planId,
      minAge: { $lte: age },
      maxAge: { $gte: age },
      $and: [
        {
          $or: [
            { effectiveFrom: null },
            { effectiveFrom: { $lte: orderedAt } },
          ],
        },
        {
          $or: [{ effectiveTo: null }, { effectiveTo: { $gte: orderedAt } }],
        },
      ],
    });

    if (premiumRecords.length === 0) {
      throw new BadRequestException(`No premium available for age ${age}`);
    }

    if (premiumRecords.length > 1) {
      throw new BadRequestException(
        `Multiple premium records found for age ${age}`,
      );
    }

    return premiumRecords[0];
  }

  private async findExistingInsured(
    nationalId: string,
  ): Promise<Insured | null> {
    const insured = await this.em.findOne(Insured, {
      nationalId: nationalId,
    });

    return insured;
  }

  private checkDateOfBirthNotMatchNationalID(
    insuredDateOfBirth: Date,
    personDateOfBirth: string,
  ) {
    if (insuredDateOfBirth.toISOString().slice(0, 10) !== personDateOfBirth) {
      throw new BadRequestException('Date of birth does not match national ID');
    }
  }

  private createOrderNo() {
    const orderNo = `ORD-${randomUUID()
      .replace(/-/g, '')
      .slice(0, 20)
      .toUpperCase()}`;

    return orderNo;
  }
}
