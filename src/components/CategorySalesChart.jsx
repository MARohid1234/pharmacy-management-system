import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const data = [
  {
    month: "Jan",
    sales: 120,
  },
  {
    month: "Feb",
    sales: 180,
  },
  {
    month: "Mar",
    sales: 250,
  },
  {
    month: "Apr",
    sales: 320,
  },
  {
    month: "May",
    sales: 280,
  },
  {
    month: "Jun",
    sales: 350,
  },
];

export default function CategorySalesChart() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-[#00363D]">
          Monthly Category Sales
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          Sales overview
        </p>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="4 4" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="sales"
              radius={[10, 10, 0, 0]}
              fill="#0F766E"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}