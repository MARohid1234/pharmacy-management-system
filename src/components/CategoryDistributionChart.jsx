import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Antibiotics", value: 45 },
  { name: "Vitamins", value: 30 },
  { name: "Pain Relief", value: 20 },
  { name: "Diabetes", value: 15 },
  { name: "Others", value: 10 },
];

const COLORS = [
  "#0F766E",
  "#14B8A6",
  "#22C55E",
  "#F59E0B",
  "#EF4444",
];

export default function CategoryDistributionChart() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-6 shadow-sm">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-2xl font-bold text-[#00363D]">
            Category Distribution
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Products by category
          </p>
        </div>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={120}
              dataKey="value"
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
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