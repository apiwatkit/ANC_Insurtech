import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import insuranceService from "../../services/insurance.service";

import type { InsurancePlanDetail } from "../../types/insurance.type";

function InsurancePlanDetailPage() {
  const { id } = useParams();

  const [plan, setPlan] = useState<InsurancePlanDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchPlan = async () => {
      const planId = Number(id);

      if (!id || !Number.isInteger(planId) || planId < 1) {
        setError("รหัสแผนประกันไม่ถูกต้อง");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await insuranceService.getInsurancePlanById(planId);

        if (isMounted) {
          setPlan(response);
        }
      } catch {
        if (isMounted) {
          setError("ไม่พบข้อมูลแผนประกัน");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchPlan();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const formatCurrency = (value: string) => {
    return new Intl.NumberFormat("th-TH", {
      style: "currency",
      currency: "THB",
      maximumFractionDigits: 0,
    }).format(Number(value));
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/insurance"
        className="mb-8 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        กลับไปหน้าแผนประกัน
      </Link>

      {loading && (
        <div className="py-16 text-center text-gray-500">
          กำลังโหลดข้อมูล...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-lg bg-red-50 p-4 text-red-600">{error}</div>
      )}

      {!loading && !error && plan && (
        <div className="space-y-8">
          {/* Plan Information */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
            <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600">
              {plan.category.name}
            </span>

            <h1 className="mt-4 text-2xl font-bold text-gray-900">
              {plan.name}
            </h1>

            <p className="mt-3 text-gray-500">{plan.description}</p>

            <div className="mt-6 grid gap-4 border-t border-gray-100 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-gray-400">บริษัทประกัน</p>
                <p className="mt-1 font-medium text-gray-900">
                  {plan.insurer.name}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-400">รหัสแผนประกัน</p>
                <p className="mt-1 font-medium text-gray-900">
                  {plan.planCode}
                </p>
              </div>
            </div>
          </section>

          {/* Coverages */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold">รายละเอียดความคุ้มครอง</h2>

            {plan.coverages.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-gray-200 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">
                      {item.coverage.name}
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                      {item.coverage.description}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-xs text-gray-500">ทุนประกัน</p>

                    <p className="text-lg font-bold text-blue-600">
                      ฿{Number(item.sumInsured).toLocaleString("th-TH")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Premiums */}
          <section className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-gray-900">
              เบี้ยประกันตามช่วงอายุ
            </h2>

            {plan.premiums.length === 0 ? (
              <p className="mt-4 text-sm text-gray-500">
                ไม่มีข้อมูลเบี้ยประกัน
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-500">
                      <th className="px-4 py-3 font-medium">ช่วงอายุ</th>
                      <th className="px-4 py-3 text-right font-medium">
                        เบี้ยประกัน
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-100">
                    {plan.premiums.map((premium) => (
                      <tr key={premium.id}>
                        <td className="px-4 py-4 text-gray-700">
                          {premium.minAge} - {premium.maxAge} ปี
                        </td>

                        <td className="px-4 py-4 text-right font-semibold text-gray-900">
                          {formatCurrency(premium.premium)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default InsurancePlanDetailPage;
