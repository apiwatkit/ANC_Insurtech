import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";

import insuranceService from "../../services/insurance.service";
import categoryService from "../../services/category.service";
import insurerService from "../../services/insurer.service";

import type {
  InsurancePlan,
  PaginationMeta,
  Category,
  Insurer,
} from "../../types/insurance.type";

import { Link } from "react-router-dom";

function InsurancePage() {
  const [plans, setPlans] = useState<InsurancePlan[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [insurers, setInsurers] = useState<Insurer[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);

  const [page, setPage] = useState(1);
  const limit = 6;

  const [keyword, setKeyword] = useState("");
  const [categoryId, setCategoryId] = useState<number | undefined>();
  const [insurerId, setInsurerId] = useState<number | undefined>();

  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load categories and insurers
  useEffect(() => {
    let isMounted = true;

    const fetchFilters = async () => {
      try {
        setFilterLoading(true);

        const [categoryData, insurerData] = await Promise.all([
          categoryService.getCategories(),
          insurerService.getInsurers(),
        ]);

        if (isMounted) {
          setCategories(categoryData);
          setInsurers(insurerData);
        }
      } catch {
        if (isMounted) {
          setError("ไม่สามารถโหลดข้อมูลตัวกรองได้");
        }
      } finally {
        if (isMounted) {
          setFilterLoading(false);
        }
      }
    };

    fetchFilters();

    return () => {
      isMounted = false;
    };
  }, []);

  // Load insurance plans
  useEffect(() => {
    let isMounted = true;

    const fetchPlans = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await insuranceService.getInsurancePlans({
          page,
          limit,
          keyword: keyword.trim() || undefined,
          categoryId,
          insurerId,
        });

        if (isMounted) {
          setPlans(response.data);
          setMeta(response.meta);
        }
      } catch {
        if (isMounted) {
          setError("ไม่สามารถโหลดข้อมูลแผนประกันได้");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPlans();

    return () => {
      isMounted = false;
    };
  }, [page, limit, keyword, categoryId, insurerId]);

  const handlePrevious = () => {
    setPage((current) => Math.max(1, current - 1));
  };

  const handleNext = () => {
    setPage((current) => Math.min(meta?.totalPages ?? current, current + 1));
  };

  const handleReset = () => {
    setKeyword("");
    setCategoryId(undefined);
    setInsurerId(undefined);
    setPage(1);
  };

  const hasFilters =
    keyword.trim() !== "" ||
    categoryId !== undefined ||
    insurerId !== undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">แผนประกันภัย</h1>

        <p className="mt-2 text-gray-500">เลือกแผนประกันภัยที่เหมาะกับคุณ</p>

        {meta && (
          <p className="mt-2 text-sm text-gray-400">
            พบทั้งหมด {meta.total} รายการ
          </p>
        )}
      </div>

      {/* Filters */}
      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">ค้นหาและกรองแผนประกัน</h2>

          {hasFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
            >
              <X size={16} />
              ล้างตัวกรอง
            </button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Keyword */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              ค้นหาแผนประกัน
            </label>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={keyword}
                onChange={(event) => {
                  setKeyword(event.target.value);
                  setPage(1);
                }}
                placeholder="ชื่อแผน หรือรหัสแผน"
                className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              หมวดหมู่ประกัน
            </label>

            <select
              value={categoryId ?? ""}
              onChange={(event) => {
                setCategoryId(
                  event.target.value ? Number(event.target.value) : undefined,
                );
                setPage(1);
              }}
              disabled={filterLoading}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
            >
              <option value="">ทุกหมวดหมู่</option>

              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Insurer */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              บริษัทประกัน
            </label>

            <select
              value={insurerId ?? ""}
              onChange={(event) => {
                setInsurerId(
                  event.target.value ? Number(event.target.value) : undefined,
                );
                setPage(1);
              }}
              disabled={filterLoading}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
            >
              <option value="">ทุกบริษัท</option>

              {insurers.map((insurer) => (
                <option key={insurer.id} value={insurer.id}>
                  {insurer.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="py-16 text-center text-gray-500">
          กำลังโหลดข้อมูล...
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-600">{error}</div>
      )}

      {/* Empty */}
      {!loading && !error && plans.length === 0 && (
        <div className="rounded-lg border border-gray-200 bg-white py-16 text-center text-gray-500">
          ไม่พบแผนประกันภัย
        </div>
      )}

      {/* Insurance Plans */}
      {!loading && !error && plans.length > 0 && (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <Link
                key={plan.id}
                to={`/insurance/${plan.id}`}
                className="rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
                  {plan.category.name}
                </span>

                <h2 className="mt-4 text-lg font-semibold text-gray-900">
                  {plan.name}
                </h2>

                <p className="mt-2 min-h-12 text-sm text-gray-500">
                  {plan.description}
                </p>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <p className="text-sm text-gray-600">{plan.insurer.name}</p>

                  <p className="mt-1 text-xs text-gray-400">
                    รหัสแผน: {plan.planCode}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {meta && meta.totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={page === 1 || loading}
                className="flex items-center gap-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} />
                ก่อนหน้า
              </button>

              <span className="text-sm text-gray-600">
                หน้า {meta.page} / {meta.totalPages}
              </span>

              <button
                type="button"
                onClick={handleNext}
                disabled={page >= meta.totalPages || loading}
                className="flex items-center gap-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ถัดไป
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default InsurancePage;
