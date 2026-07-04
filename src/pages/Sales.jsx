import SalesOverview from "../components/SalesOverview";
import SalesSummaryCards from "../components/SalesSummaryCards";
import TotalOrderCard from "../components/TotalOrderCard";
import RevenueCategoryChart from "../components/RevenueCategoryChart";
import WeeklySalesChart from "../components/WeeklySalesChart";

const Sales = () => {
  return (
    <div className="bg-[#97d8d0]/10 min-h-screen mt-24 p-6">

      {/* Overview */}
      <SalesOverview />

      {/* Summary + Order */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">

        <div className="xl:col-span-2">
          <SalesSummaryCards />
        </div>

        <div>
          <TotalOrderCard />
        </div>

      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">

        <RevenueCategoryChart />

        <div className="xl:col-span-2">

          <WeeklySalesChart />

        </div>

      </div>

    </div>
  );
};

export default Sales;