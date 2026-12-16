import api from "./api";

import type { Category } from "../types/insurance.type";

const BASE_URL = "/categories";

const categoryService = {
  async getCategories(): Promise<Category[]> {
    const response = await api.get<Category[]>(BASE_URL);

    return response.data;
  },
};

export default categoryService;
