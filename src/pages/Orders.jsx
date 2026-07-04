import OrderStatsCards from "../components/OrderStatsCards";
import MonthlyOrdersChart from "../components/MonthlyOrdersChart";
import OrderStatusChart from "../components/OrderStatusChart";
import OrdersTable from "../components/OrdersTable";

import {
  ShoppingCart,
  Clock3,
  BadgeCheck,
  XCircle,
} from "lucide-react";

const Orders = () => {
  return (
    <div className="mt-24 p-6 bg-[#97d8d0]/10 min-h-screen">

      {/* Title */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-[#00363D]">
          Orders Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage customer orders and monitor sales performance.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <OrderStatsCards
          title="Total Orders"
          value="245"
          icon={<ShoppingCart size={30} />}
          color="bg-[#EEF8F8]"
        />

        <OrderStatsCards
          title="Pending Orders"
          value="18"
          icon={<Clock3 size={30} />}
          color="bg-[#FFF7E5]"
        />

        <OrderStatsCards
          title="Completed Orders"
          value="210"
          icon={<BadgeCheck size={30} />}
          color="bg-[#EEFFF4]"
        />

        <OrderStatsCards
          title="Cancelled Orders"
          value="17"
          icon={<XCircle size={30} />}
          color="bg-[#FFF0F0]"
        />

      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        <MonthlyOrdersChart />

        <OrderStatusChart />

      </div>

      {/* Orders Table */}

      <div className="mt-8">

        <OrdersTable />

      </div>

    </div>
  );
};

export default Orders;