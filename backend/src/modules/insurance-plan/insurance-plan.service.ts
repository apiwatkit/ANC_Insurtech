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
    const { page = 1, limit = 10, insurerId, categoryId, keyword } = query;

    const where: FilterQuery<InsurancePlan> = {};
    where.isActive = true;

    if (insurerId !== undefined) {
      where.insurer = insurerId;
    }

    if (categoryId !== undefined) {
      where.category = categoryId;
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
      { id, isActive: true },
      {
        populate: ['insurer', 'category', 'coverages.coverage', 'premiums'],
      },
    );

    if (!plan) {
      throw new NotFoundException(`Insurance plan with ID ${id} not found`);
    }

    return plan;
  }
}
