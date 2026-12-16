export interface Insurer {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  code: string;
  name: string;
}

export interface Coverage {
  id: number;
  name: string;
  description?: string;
  createdAt: string;
}

export interface InsurancePlan {
  id: number;
  insurer: Insurer;
  category: Category;
  planCode: string;
  name: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface InsurancePlanCoverage {
  id: number;
  plan: number;
  coverage: Coverage;
  sumInsured: string;
  createdAt: string;
}

export interface PlanPremium {
  id: number;
  plan: number;
  minAge: number;
  maxAge: number;
  premium: string;
  effectiveFrom: string;
  effectiveTo: string | null;
  createdAt: string;
}

export interface InsurancePlanDetail extends InsurancePlan {
  coverages: InsurancePlanCoverage[];
  premiums: PlanPremium[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface InsurancePlanQuery {
  page?: number;
  limit?: number;
  insurerId?: number;
  categoryId?: number;
  keyword?: string;
}
