import { useEffect, useState } from "react";

import insuranceService from "../../services/insurance.service";

import type { InsurancePlan, PaginationMeta } from "../../types/insurance.type";

function InsurancePage() {
  const [plans, setPlans] = useState<InsurancePlan[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        setError(null);

        const result = await insuranceService.getInsurancePlans({
          page: 1,
          limit: 10,
        });

        setPlans(result.data);
        setMeta(result.meta);
      } catch {
        setError("ไม่สามารถโหลดรายการประกันภัยได้");
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  if (loading) {
    return <div className="p-8">กำลังโหลดข้อมูล...</div>;
  }

  if (error) {
    return <div className="p-8 text-red-500">{error}</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900">แผนประกันภัย</h1>

      <p className="mt-2 text-gray-500">
        พบแผนประกันภัยทั้งหมด {meta?.total ?? 0} รายการ
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="rounded-xl border border-gray-200 bg-white p-6"
          >
            <span className="text-sm text-blue-600">{plan.category.name}</span>

            <h2 className="mt-2 text-lg font-semibold text-gray-900">
              {plan.name}
            </h2>

            <p className="mt-2 text-sm text-gray-500">{plan.description}</p>

            <div className="mt-4 border-t pt-4">
              <p className="text-sm text-gray-600">
                บริษัท: {plan.insurer.name}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                รหัสแผน: {plan.planCode}
              </p>
            </div>
          </div>
        ))}
      </div>

      {meta && (
        <p className="mt-6 text-sm text-gray-500">
          หน้า {meta.page} / {meta.totalPages}
        </p>
      )}
    </div>
  );
}

export default InsurancePage;
