import {
  Search,
  Filter,
  SlidersHorizontal,
  MoreVertical,
  Pencil,
  Trash2,
  ChevronDown,
} from "lucide-react";

const salesData = [
  {
    id: 1,
    name: "Susan Williams",
    medicine: "Medicine Two",
    email: "gust@avoheritz.com",
    quantity: 1,
    price: "$152.00",
    date: "Apr 22, 2015 12:00 AM",
    image: "https://i.pravatar.cc/40?img=1",
  },
  {
    id: 2,
    name: "Bentley Howard",
    medicine: "Test Medicine",
    email: "gust@avoheritz.com",
    quantity: 1,
    price: "$196.00",
    date: "Apr 22, 2015 12:00 AM",
    image: "https://i.pravatar.cc/40?img=2",
  },
  {
    id: 3,
    name: "Evelyn Johnson",
    medicine: "Medicine One",
    email: "gust@avoheritz.com",
    quantity: 1,
    price: "$270.00",
    date: "Apr 22, 2015 12:00 AM",
    image: "https://i.pravatar.cc/40?img=3",
  },
];

export default function RecentSalesList() {
  return (
    <div className="select-none bg-[#EEF8F8] rounded-[40px] p-8">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">
        <h1 className="text-3xl font-semibold text-[#0B2E33]">
          Recent Sales List
        </h1>

        {/* Right Side */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Search */}
          <div className="flex items-center gap-3 px-5 h-14 bg-white rounded-full border border-gray-200">
            <Search size={18} className="text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              className="outline-none bg-transparent text-sm"
            />
          </div>

          {/* Filter */}
          <button className="h-14 px-6 rounded-full border border-gray-200 bg-white flex items-center gap-2 text-sm font-medium text-[#0B2E33]">
            <Filter size={16} />
            Filter
            <ChevronDown size={16} />
          </button>

          {/* Sort */}
          <button className="h-14 px-6 rounded-full border border-gray-200 bg-white flex items-center gap-2 text-sm font-medium text-[#0B2E33]">
            <SlidersHorizontal size={16} />
            Shot By
            <ChevronDown size={16} />
          </button>

          {/* More */}
          <button className="w-14 h-14 rounded-full border border-gray-200 bg-white flex items-center justify-center">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px]">
          {/* Table Header */}
          <thead>
            <tr className="text-left border-b border-gray-200">
              <th className="pb-5 font-medium text-[#0B2E33]">Name</th>
              <th className="pb-5 font-medium text-[#0B2E33]">Medicine</th>
              <th className="pb-5 font-medium text-[#0B2E33]">User Email</th>
              <th className="pb-5 font-medium text-[#0B2E33]">Quantity</th>
              <th className="pb-5 font-medium text-[#0B2E33]">Total Price</th>
              <th className="pb-5 font-medium text-[#0B2E33]">Date</th>
              <th className="pb-5"></th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {salesData.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-200 hover:bg-white/40 transition"
              >
                {/* Name */}
                <td className="py-6">
                  <div className="flex items-center gap-4">
                    <input type="checkbox" className="w-4 h-4" />
                    <img
                      src={item.image}
                      alt=""
                      className="w-11 h-11 rounded-full object-cover"
                    />
                    <p className="font-medium text-[#0B2E33] whitespace-nowrap">
                      {item.name}
                    </p>
                  </div>
                </td>

                {/* Medicine */}
                <td className="text-gray-700 whitespace-nowrap">
                  {item.medicine}
                </td>

                {/* Email */}
                <td className="text-gray-700 whitespace-nowrap">
                  {item.email}
                </td>

                {/* Quantity */}
                <td>
                  <div className="flex items-center gap-2">
                    <button className="w-7 h-7 rounded-full bg-[#DDECEC] flex items-center justify-center text-gray-600">
                      -
                    </button>
                    <span className="font-medium">{item.quantity}</span>
                    <button className="w-7 h-7 rounded-full bg-[#00363D] text-white flex items-center justify-center">
                      +
                    </button>
                  </div>
                </td>

                {/* Price */}
                <td className="font-medium text-[#0B2E33] whitespace-nowrap">
                  {item.price}
                </td>

                {/* Date */}
                <td className="text-gray-700 whitespace-nowrap">
                  {item.date}
                </td>

                {/* Actions */}
                <td>
                  <div className="flex items-center gap-4 text-gray-500">
                    <button className="hover:text-[#00363D] transition">
                      <Pencil size={18} />
                    </button>
                    <button className="hover:text-red-500 transition">
                      <Trash2 size={18} />
                    </button>
                    <button>
                      <MoreVertical size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= FOOTER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mt-8">
        {/* Pagination */}
        <div className="flex flex-wrap items-center gap-3">
          <button className="px-6 h-14 rounded-full border border-gray-200 bg-white text-[#0B2E33]">
            Prev
          </button>
          <button className="w-14 h-14 rounded-full border border-gray-200 bg-white">1</button>
          <button className="w-14 h-14 rounded-full bg-[#00363D] text-white">2</button>
          <button className="w-14 h-14 rounded-full border border-gray-200 bg-white">...</button>
          <button className="w-14 h-14 rounded-full border border-gray-200 bg-white">8</button>
          <button className="w-14 h-14 rounded-full border border-gray-200 bg-white">9</button>
          <button className="px-6 h-14 rounded-full border border-gray-200 bg-white text-[#0B2E33]">
            Next
          </button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <p className="text-sm text-gray-600">Showing of 120 Entries</p>
          <button className="h-14 px-6 rounded-full border border-gray-200 bg-white flex items-center gap-2">
            Show 3
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}