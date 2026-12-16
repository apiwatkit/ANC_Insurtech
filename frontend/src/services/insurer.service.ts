import api from "./api";

import type { Insurer } from "../types/insurance.type";

const BASE_URL = "/insurers";

const insurerService = {
  async getInsurers(): Promise<Insurer[]> {
    const response = await api.get<Insurer[]>(BASE_URL);

    return response.data;
  },
};

export default insurerService;
