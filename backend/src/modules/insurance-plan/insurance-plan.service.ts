import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@mikro-orm/nestjs';
import { EntityRepository, FilterQuery } from '@mikro-orm/core';

import { InsurancePlan } from '@/entities';
import { FindInsurancePlansDto } from './dto/find-insurance-plans.dto';

@Injectable()
export class InsurancePlanService {
  constructor(
    @InjectRepository(InsurancePlan)
    private readonly insurancePlanRepository: EntityRepository<InsurancePlan>,
  ) {}

  async findAll(query: FindInsurancePlansDto) {
    const {
      page = 1,
      limit = 10,
      insurerId,
      categoryId,
      keyword,
      isActive,
    } = query;

    const where: FilterQuery<InsurancePlan> = {};

    if (insurerId !== undefined) {
      where.insurer = insurerId;
    }

    if (categoryId !== undefined) {
      where.category = categoryId;
    }

    if (isActive !== undefined) {
      where.isActive = isActive;
    }

    if (keyword?.trim()) {
      where.$or = [
        { name: { $like: `%${keyword.trim()}%` } },
        { planCode: { $like: `%${keyword.trim()}%` } },
      ];
    }

    const [plans, total] = await this.insurancePlanRepository.findAndCount(
      where,
      {
        populate: ['insurer', 'category'],
        limit,
        offset: (page - 1) * limit,
        orderBy: { createdAt: 'DESC' },
      },
    );

    return {
      data: plans,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const plan = await this.insurancePlanRepository.findOne(
      { id },
      {
        populate: ['insurer', 'category', 'coverages', 'premiums'],
      },
    );

    if (!plan) {
      throw new NotFoundException(`Insurance plan with ID ${id} not found`);
    }

    return plan;
  }
}
