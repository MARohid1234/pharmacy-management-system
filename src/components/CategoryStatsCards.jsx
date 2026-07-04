import { TrendingUp } from "lucide-react";

const CategoryStatsCards = ({
  title,
  value,
  icon,
  color,
}) => {
  return (
    <div
      className={`${color} rounded-[35px] p-6 shadow-sm hover:shadow-md transition-all duration-300`}
    >
      {/* Top */}

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 font-medium text-sm">
            {title}
          </p>

          <h1 className="text-5xl font-bold mt-4 text-[#00363D]">
            {value}
          </h1>

        </div>

        <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-[#00363D] shadow-sm">

          {icon}

        </div>

      </div>

      {/* Bottom */}

      <div className="mt-8 flex items-center gap-2">

        <TrendingUp
          size={18}
          className="text-green-500"
        />

        <span className="text-sm text-gray-600">
          +12% from last month
        </span>

      </div>
    </div>
  );
};

export default CategoryStatsCards;