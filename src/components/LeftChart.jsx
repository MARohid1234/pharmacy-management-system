import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const data = [
  { name: "Purchases", value: 42 },
  { name: "Suppliers", value: 28 },
  { name: "Sales", value: 18 },
  { name: "No Sales", value: 12 },
];

const COLORS = ["#D9F99D", "#99F6E4", "#F9A8D4", "#E5E7EB"];

export default function LeftChart() {
  return (
    <div className="relative w-full h-[450px]">
      {/* Percentage Bubbles */}
      <div className="absolute left-[255px] top-1  z-20 bg-white w-16 h-16 rounded-full shadow flex items-center justify-center font-semibold">
        42%
      </div>

      <div className="absolute left-22 top-40 z-20 bg-white w-16 h-16 rounded-full shadow flex items-center justify-center font-semibold">
        28%
      </div>

      <div className="absolute right-50 bottom-29 z-20 bg-white w-16 h-16 rounded-full shadow flex items-center justify-center font-semibold">
        18%
      </div>

      <div className="absolute right-25 top-52 z-20 bg-white w-16 h-16 rounded-full shadow flex items-center justify-center font-semibold">
        12%
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={90}
            outerRadius={145}
            paddingAngle={2}
          >
            {data.map((item, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>

          {/* Center Text */}
          <text
            x="50%"
            y="47%"
            textAnchor="middle"
            fill="#6B7280"
            fontSize="18"
          >
            Total
          </text>

          <text
            x="50%"
            y="57%"
            textAnchor="middle"
            fill="#111827"
            fontSize="42"
            fontWeight="700"
          >
            755K
          </text>
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-4">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-2">
            {/* <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: COLORS[index] }}
            /> */}
            {/* <span>{item.name}</span> */}
          </div>
        ))}
      </div>
    </div>
  );
}