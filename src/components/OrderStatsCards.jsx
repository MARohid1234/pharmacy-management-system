import { TrendingUp } from "lucide-react";

const OrderStatsCards = ({
  title,
  value,
  icon,
  color,
}) => {
  return (
    <div
      className={`${color} rounded-[35px] p-6 shadow-sm hover:shadow-lg duration-300`}
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500">
            {title}
          </p>

          <h1 className="text-5xl font-bold text-[#00363D] mt-3">
            {value}
          </h1>

        </div>

        <div className="w-16 h-16 rounded-full bg-white flex justify-center items-center shadow">

          {icon}

        </div>

      </div>

      <div className="mt-8 flex items-center gap-2">

        <TrendingUp
          size={18}
          className="text-green-500"
        />

        <span className="text-sm text-gray-600">
          +8.5% this month
        </span>

      </div>

    </div>
  );
};

export default OrderStatsCards;