import {
  CalendarDays,
  ChevronDown,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function SalesSummaryCards() {
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-7 shadow-sm">

      {/* Header */}

      <div className="flex justify-between items-start flex-wrap gap-4">

        <div>

          <h2 className="text-2xl font-bold text-[#00363D]">
            Total Sale
          </h2>

          <h1 className="text-5xl font-bold text-[#00363D] mt-5">
            $1,952.34
          </h1>

          <p className="text-gray-500 mt-2">
            Yeah! your sales have surged by
            <span className="font-semibold text-green-600">
              {" "}
              $723.12
            </span>
            {" "}from last month.
          </p>

        </div>

        {/* Date */}

        <button className="h-12 px-5 rounded-full bg-white border flex items-center gap-2 shadow-sm">

          <CalendarDays size={18} />

          Last 7 Days

          <ChevronDown size={16} />

        </button>

      </div>

      {/* Sales Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">

        {/* Card 1 */}

        <div className="rounded-[25px] bg-[#F8C9CC] p-5">

          <p className="text-gray-700">
            In-Store Sales
          </p>

          <h2 className="text-4xl font-bold text-[#00363D] mt-3">
            $5,704.00
          </h2>

          <div className="mt-5 flex justify-end">

            <span className="flex items-center gap-1 bg-[#FFDCE0] px-3 py-1 rounded-full text-green-700 text-sm">

              <TrendingUp size={15} />

              +25%

            </span>

          </div>

        </div>

        {/* Card 2 */}

        <div className="rounded-[25px] bg-[#AEEAE3] p-5">

          <p className="text-gray-700">
            Online Sales
          </p>

          <h2 className="text-4xl font-bold text-[#00363D] mt-3">
            $2,304.00
          </h2>

          <div className="mt-5 flex justify-end">

            <span className="flex items-center gap-1 bg-[#C8F5F0] px-3 py-1 rounded-full text-red-600 text-sm">

              <TrendingDown size={15} />

              -9%

            </span>

          </div>

        </div>

        {/* Card 3 */}

        <div className="rounded-[25px] bg-[#D9F5A9] p-5">

          <p className="text-gray-700">
            Total Sales
          </p>

          <h2 className="text-4xl font-bold text-[#00363D] mt-3">
            $7,704.00
          </h2>

          <div className="mt-5 flex justify-end">

            <span className="flex items-center gap-1 bg-[#ECFFD0] px-3 py-1 rounded-full text-green-700 text-sm">

              <TrendingUp size={15} />

              +25%

            </span>

          </div>

        </div>

      </div>

    </div>
  );
}