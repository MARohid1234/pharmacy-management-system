import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

const data = [
  { day: "Mon", sales: 4200 },
  { day: "Tue", sales: 6800 },
  { day: "Wed", sales: 5400 },
  { day: "Thu", sales: 8200 },
  { day: "Fri", sales: 7300 },
  { day: "Sat", sales: 9100 },
  { day: "Sun", sales: 6200 },
];

const colors = [
  "#F8A5A5",
  "#74D6C7",
  "#D9EE82",
  "#74D6C7",
  "#F8A5A5",
  "#74D6C7",
  "#D9EE82",
];

export default function WeeklySalesChart() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-7 shadow-sm h-full">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center mb-8 gap-4">

        <div>

          <h2 className="text-2xl font-bold text-[#00363D]">
            Weekly Sales
          </h2>

          <p className="text-gray-500 mt-2">
            Pharmacy sales performance this week.
          </p>

        </div>

        <div className="flex gap-5 text-sm">

          <div className="flex items-center gap-2">

            <div className="w-3 h-3 rounded-full bg-[#74D6C7]" />

            <span>Revenue</span>

          </div>

          <div className="flex items-center gap-2">

            <div className="w-3 h-3 rounded-full bg-[#F8A5A5]" />

            <span>Orders</span>

          </div>

          <div className="flex items-center gap-2">

            <div className="w-3 h-3 rounded-full bg-[#D9EE82]" />

            <span>Profit</span>

          </div>

        </div>

      </div>

      {/* Chart */}

      <div className="h-[360px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            barCategoryGap={25}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis dataKey="day" />

            <YAxis />

            <Tooltip
              formatter={(value) => [`$${value}`, "Sales"]}
            />

            <Bar
              dataKey="sales"
              radius={[12, 12, 0, 0]}
            >

              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={colors[index]}
                />
              ))}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Footer */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

        <div className="bg-white rounded-2xl p-5">

          <p className="text-gray-500">
            Weekly Revenue
          </p>

          <h3 className="text-3xl font-bold text-[#00363D] mt-2">
            $42,500
          </h3>

        </div>

        <div className="bg-white rounded-2xl p-5">

          <p className="text-gray-500">
            Weekly Orders
          </p>

          <h3 className="text-3xl font-bold text-[#00363D] mt-2">
            564
          </h3>

        </div>

        <div className="bg-white rounded-2xl p-5">

          <p className="text-gray-500">
            Weekly Profit
          </p>

          <h3 className="text-3xl font-bold text-[#00363D] mt-2">
            $13,820
          </h3>

        </div>

      </div>

    </div>
  );
}