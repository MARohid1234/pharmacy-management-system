import CategoryStatsCards from "../components/CategoryStatsCards";
import CategoryDistributionChart from "../components/CategoryDistributionChart";
import CategorySalesChart from "../components/CategorySalesChart";
import CategoriesTable from "../components/CategoriesTable";

import {
  Layers3,
  CircleCheckBig,
  TriangleAlert,
  PackageX,
} from "lucide-react";

const Categories = () => {
  return (
    <div className="mt-24 p-6 bg-[#97d8d0]/10 min-h-screen">

      {/* ================= PAGE TITLE ================= */}

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#00363D]">
          Categories Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage medicine categories and monitor category statistics.
        </p>
      </div>

      {/* ================= STATS ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <CategoryStatsCards
          title="Total Categories"
          value="24"
          icon={<Layers3 size={30} />}
          color="bg-[#EAF7F7]"
        />

        <CategoryStatsCards
          title="Active Categories"
          value="20"
          icon={<CircleCheckBig size={30} />}
          color="bg-[#EAFBF2]"
        />

        <CategoryStatsCards
          title="Low Stock"
          value="03"
          icon={<TriangleAlert size={30} />}
          color="bg-[#FFF8E6]"
        />

        <CategoryStatsCards
          title="Out Of Stock"
          value="01"
          icon={<PackageX size={30} />}
          color="bg-[#FFECEC]"
        />
      </div>

      {/* ================= CHARTS ================= */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        <CategoryDistributionChart />

        <CategorySalesChart />

      </div>

      {/* ================= TABLE ================= */}

      <div className="mt-8">

        <CategoriesTable />

      </div>

    </div>
  );
};

export default Categories;