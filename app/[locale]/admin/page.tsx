import type { Metadata } from "next";
import { getAllLands }         from "@/src/backend/services/land.service";
import { getAllServices }      from "@/src/backend/services/service.service";
import { getAllConstructions } from "@/src/backend/services/construction.service";

export const metadata: Metadata = { title: "Dashboard" };

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={["mt-1 text-3xl font-bold", color].join(" ")}>{value}</p>
    </div>
  );
}

export default async function AdminDashboard() {
  const { total: landTotal }         = await getAllLands();
  const { total: serviceTotal }      = await getAllServices();
  const { total: constructionTotal } = await getAllConstructions();

  return (
    <div>
      <h1 className="mb-6 text-xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Mặt bằng"   value={landTotal}         color="text-blue-600" />
        <StatCard label="Dịch vụ"    value={serviceTotal}      color="text-purple-600" />
        <StatCard label="Xây dựng"   value={constructionTotal} color="text-orange-600" />
      </div>

      <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-medium text-amber-800">Phase 7 pending</p>
        <p className="text-xs text-amber-600 mt-1">
          Dashboard hiển thị dữ liệu mock. Kết nối database trong Phase 7.
        </p>
      </div>
    </div>
  );
}
