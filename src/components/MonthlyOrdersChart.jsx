import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", orders: 120 },
  { month: "Feb", orders: 180 },
  { month: "Mar", orders: 240 },
  { month: "Apr", orders: 300 },
  { month: "May", orders: 260 },
  { month: "Jun", orders: 340 },
  { month: "Jul", orders: 390 },
];

export default function MonthlyOrdersChart() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-6 shadow-sm">

      {/* Header */}

      <div className="flex justify-between items-center mb-6">

        <div>

          <h2 className="text-2xl font-bold text-[#00363D]">
            Monthly Orders
          </h2>

          <p className="text-gray-500 text-sm">
            Orders received each month
          </p>

        </div>

      </div>

      {/* Chart */}

      <div className="h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="orders"
              fill="#0F766E"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}