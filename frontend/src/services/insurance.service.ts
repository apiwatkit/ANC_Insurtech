import api from "./api";

import type {
  InsurancePlan,
  InsurancePlanDetail,
  InsurancePlanQuery,
  PaginatedResponse,
} from "../types/insurance.type";

const BASE_URL = "/insurance-plans";

const insuranceService = {
  async getInsurancePlans(
    params: InsurancePlanQuery = {},
  ): Promise<PaginatedResponse<InsurancePlan>> {
    const response = await api.get<PaginatedResponse<InsurancePlan>>(BASE_URL, {
      params,
    });

    return response.data;
  },

  async getInsurancePlanById(id: number): Promise<InsurancePlanDetail> {
    const response = await api.get<InsurancePlanDetail>(`${BASE_URL}/${id}`);

    return response.data;
  },
};

export default insuranceService;
