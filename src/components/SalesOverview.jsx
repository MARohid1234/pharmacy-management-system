import {
  CalendarDays,
  Download,
  ChevronDown,
} from "lucide-react";

export default function SalesOverview() {
  return (
    <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">

      {/* Left */}

      <div>

        <h1 className="text-4xl font-bold text-[#00363D]">
          Sales Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Monitor your pharmacy sales performance and revenue.
        </p>

      </div>

      {/* Right */}

      <div className="flex flex-wrap gap-4">

        {/* Date */}

        <button
          className="
          h-12
          px-6
          rounded-full
          bg-white
          border
          flex
          items-center
          gap-2
          shadow-sm
          "
        >
          <CalendarDays size={18} />

          Last 7 Days

          <ChevronDown size={16} />
        </button>

        {/* Export */}

        <button
          className="
          h-12
          px-6
          rounded-full
          bg-[#00363D]
          text-white
          flex
          items-center
          gap-2
          hover:bg-[#01474F]
          transition
          "
        >
          <Download size={18} />

          Export Report
        </button>

      </div>

    </div>
  );
}