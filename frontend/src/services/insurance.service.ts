import api from "./api";

import type {
  InsurancePlan,
  InsurancePlanDetail,
  InsurancePlanQuery,
  PaginatedResponse,
} from "../types/insurance.type";

const BASE_URL = "/insurance-plans";

const insuranceService = {
  // Get insurance plans with pagination
  async getInsurancePlans(
    params: InsurancePlanQuery = {},
  ): Promise<PaginatedResponse<InsurancePlan>> {
    const response = await api.get<PaginatedResponse<InsurancePlan>>(BASE_URL, {
      params,
    });

    return response.data;
  },

  // Get insurance plan detail by ID
  async getInsurancePlanById(id: number): Promise<InsurancePlanDetail> {
    const response = await api.get<InsurancePlanDetail>(`${BASE_URL}/${id}`);

    return response.data;
  },
};

export default insuranceService;
