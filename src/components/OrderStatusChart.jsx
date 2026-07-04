import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  {
    name: "Completed",
    value: 210,
  },
  {
    name: "Pending",
    value: 18,
  },
  {
    name: "Cancelled",
    value: 17,
  },
];

const COLORS = [
  "#10B981",
  "#F59E0B",
  "#EF4444",
];

export default function OrderStatusChart() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-6 shadow-sm">

      <div className="mb-5">

        <h2 className="text-2xl font-bold text-[#00363D]">
          Order Status
        </h2>

        <p className="text-gray-500 text-sm">
          Order distribution overview
        </p>

      </div>

      <div className="h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={110}
              dataKey="value"
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}