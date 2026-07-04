import {
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

import { ShoppingBag } from "lucide-react";

const data = [
  { day: "Mon", value: 120 },
  { day: "Tue", value: 90 },
  { day: "Wed", value: 140 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 180 },
  { day: "Sat", value: 150 },
  { day: "Sun", value: 175 },
];

export default function TotalOrderCard() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-7 shadow-sm h-full">

      {/* Header */}

      <div className="flex justify-between items-start">

        <div>

          <h2 className="text-2xl font-bold text-[#00363D]">
            Total Order
          </h2>

          <div className="flex items-end gap-3 mt-4">

            <h1 className="text-5xl font-bold text-[#00363D]">
              $467
            </h1>

            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold">
              +25%
            </span>

          </div>

          <p className="text-gray-500 mt-3">
            Yeah! your orders increased by
            <span className="text-green-600 font-semibold">
              {" "}25{" "}
            </span>
            from last month.
          </p>

        </div>

        {/* Icon */}

        <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow">

          <ShoppingBag
            size={24}
            className="text-[#00363D]"
          />

        </div>

      </div>

      {/* Line Chart */}

      <div className="mt-8 h-[190px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart data={data}>

            <defs>

              <linearGradient
                id="salesGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="#F59E9E"
                  stopOpacity={0.45}
                />

                <stop
                  offset="100%"
                  stopColor="#F59E9E"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <Area
              type="monotone"
              dataKey="value"
              stroke="#E98A8A"
              strokeWidth={4}
              fill="url(#salesGradient)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}