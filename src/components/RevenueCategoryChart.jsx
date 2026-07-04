import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  {
    name: "Pain Relief",
    value: 45,
    amount: "$18,240",
  },
  {
    name: "Diabetes",
    value: 30,
    amount: "$12,450",
  },
  {
    name: "Antibiotics",
    value: 25,
    amount: "$9,860",
  },
];

const COLORS = [
  "#00C2A8",
  "#FF8A8A",
  "#B9E769",
];

export default function RevenueCategoryChart() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-7 shadow-sm">

      {/* Header */}

      <div className="mb-8">

        <h2 className="text-2xl font-bold text-[#00363D]">
          Revenue by Category
        </h2>

        <p className="text-gray-500 mt-2">
          Sales distribution across medicine categories.
        </p>

      </div>

      {/* Chart */}

      <div className="relative h-[300px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              innerRadius={75}
              outerRadius={105}
              paddingAngle={5}
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

        {/* Center Text */}

        <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none">

          <p className="text-gray-500 text-sm">
            Total Revenue
          </p>

          <h2 className="text-3xl font-bold text-[#00363D]">
            $40.5K
          </h2>

        </div>

      </div>

      {/* Category List */}

      <div className="mt-8 space-y-5">

        {data.map((item, index) => (

          <div
            key={index}
            className="flex justify-between items-center"
          >

            <div className="flex items-center gap-3">

              <div
                className="w-4 h-4 rounded-full"
                style={{
                  backgroundColor: COLORS[index],
                }}
              />

              <div>

                <h3 className="font-semibold text-[#00363D]">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.value}% of sales
                </p>

              </div>

            </div>

            <h3 className="font-bold text-[#00363D]">
              {item.amount}
            </h3>

          </div>

        ))}

      </div>

    </div>
  );
}
