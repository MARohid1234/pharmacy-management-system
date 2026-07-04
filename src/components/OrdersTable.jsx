import { useState } from "react";

import {
  Search,
  Filter,
  SlidersHorizontal,
  ChevronDown,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const orders = [
  {
    id: 1,
    customer: "John Smith",
    avatar: "https://i.pravatar.cc/45?img=11",
    orderNo: "ORD-1001",
    medicine: "Paracetamol, Vitamin C",
    quantity: 5,
    total: "$125.00",
    payment: "Paid",
    status: "Completed",
    date: "28 Jun 2026",
  },
  {
    id: 2,
    customer: "Sarah Johnson",
    avatar: "https://i.pravatar.cc/45?img=12",
    orderNo: "ORD-1002",
    medicine: "Amoxicillin",
    quantity: 2,
    total: "$48.00",
    payment: "Pending",
    status: "Processing",
    date: "27 Jun 2026",
  },
  {
    id: 3,
    customer: "Michael Brown",
    avatar: "https://i.pravatar.cc/45?img=13",
    orderNo: "ORD-1003",
    medicine: "Ibuprofen",
    quantity: 3,
    total: "$78.00",
    payment: "Paid",
    status: "Completed",
    date: "26 Jun 2026",
  },
  {
    id: 4,
    customer: "Emily Davis",
    avatar: "https://i.pravatar.cc/45?img=14",
    orderNo: "ORD-1004",
    medicine: "Insulin",
    quantity: 1,
    total: "$210.00",
    payment: "Failed",
    status: "Cancelled",
    date: "25 Jun 2026",
  },
];

export default function OrdersTable() {
    const [search, setSearch] = useState("");

const filteredOrders = orders.filter((order) =>
  order.customer.toLowerCase().includes(search.toLowerCase()) ||
  order.orderNo.toLowerCase().includes(search.toLowerCase())
);

const handleDelete = (customer) => {
  const confirmDelete = window.confirm(
    `Delete order for ${customer}?`
  );

  if (confirmDelete) {
    alert("Order deleted successfully.");
  }
};
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-8 shadow-sm">

      {/* Header */}

      <div className="flex flex-col xl:flex-row justify-between gap-6 mb-8">

        <div>
          <h2 className="text-3xl font-bold text-[#00363D]">
            Orders List
          </h2>

          <p className="text-gray-500 mt-2">
            Manage all customer orders.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">

          {/* Search */}

          <div className="flex items-center h-12 px-4 bg-white border rounded-full">

            <Search size={18} className="text-gray-500" />

          <input
  type="text"
  placeholder="Search customer or order..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="ml-2 bg-transparent outline-none w-52"
/>
          </div>

          {/* Filter */}

          <button className="h-12 px-5 bg-white border rounded-full flex items-center gap-2">
            <Filter size={16} />
            Filter
            <ChevronDown size={16} />
          </button>

          {/* Sort */}

          <button className="h-12 px-5 bg-white border rounded-full flex items-center gap-2">
            <SlidersHorizontal size={16} />
            Sort By
            <ChevronDown size={16} />
          </button>

          {/* Export */}

          <button className="h-12 px-5 bg-white border rounded-full flex items-center gap-2">
            <Download size={16} />
            Export
          </button>

          {/* Add */}

          <button className="h-12 px-6 rounded-full bg-[#00363D] text-white flex items-center gap-2 hover:bg-[#01454e]">

            <Plus size={18} />

            Add Order

          </button>

        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full min-w-[1200px]">

          <thead>

            <tr className="border-b border-gray-300">

              <th className="text-left py-4">Customer</th>

              <th className="text-left py-4">Order ID</th>

              <th className="text-left py-4">Medicines</th>

              <th className="text-left py-4">Qty</th>

              <th className="text-left py-4">Total</th>

              <th className="text-left py-4">Payment</th>

              <th className="text-left py-4">Status</th>

              <th className="text-left py-4">Date</th>

              <th className="text-center py-4">Actions</th>

            </tr>

          </thead>

         <tbody>
  {filteredOrders.length > 0 ? (
    filteredOrders.map((order) => (
      <tr
        key={order.id}
        className="border-b border-gray-200 hover:bg-[#F8FFFF] transition-all duration-300"
      >
        {/* دلته خپل هماغه موجود Row paste کړه */}

        {/* Customer */}
        <td className="py-5">
          <div className="flex items-center gap-3">
            <img
              src={order.avatar}
              alt={order.customer}
              className="w-11 h-11 rounded-full"
            />

            <div>
              <h3 className="font-semibold text-[#00363D]">
                {order.customer}
              </h3>

              <p className="text-sm text-gray-500">
                Customer
              </p>
            </div>
          </div>
        </td>

        {/* Order ID */}
        <td>{order.orderNo}</td>

        {/* Medicine */}
        <td>{order.medicine}</td>

        {/* Quantity */}
        <td>{order.quantity}</td>

        {/* Total */}
        <td>{order.total}</td>

        {/* Payment */}
        <td>
          <span
            className={`px-4 py-2 rounded-full text-sm ${
              order.payment === "Paid"
                ? "bg-green-100 text-green-700"
                : order.payment === "Pending"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {order.payment}
          </span>
        </td>

        {/* Status */}
        <td>
          <span
            className={`px-4 py-2 rounded-full text-sm ${
              order.status === "Completed"
                ? "bg-green-100 text-green-700"
                : order.status === "Processing"
                ? "bg-blue-100 text-blue-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {order.status}
          </span>
        </td>

        {/* Date */}
        <td>{order.date}</td>

        {/* Actions */}
        <td>
          <div className="flex justify-center gap-4">
            <button className="text-blue-600 hover:scale-110">
              <Eye size={18} />
            </button>

            <button className="text-green-600 hover:scale-110">
              <Pencil size={18} />
            </button>

            <button
              onClick={() => handleDelete(order.customer)}
              className="text-red-600 hover:scale-110"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </td>
      </tr>
    ))
  ) : (
    <tr>
      <td
        colSpan={9}
        className="text-center py-12 text-gray-500 text-lg"
      >
        No Orders Found
      </td>
    </tr>
  )}
</tbody>

        </table>

      </div>
      <div className="flex flex-col lg:flex-row justify-between items-center mt-8 gap-6">

    <p className="text-gray-500">

        Showing {filteredOrders.length} of {orders.length} Orders

    </p>

    <div className="flex items-center gap-2">

        <button className="w-10 h-10 rounded-full border bg-white hover:bg-gray-100">

            <ChevronLeft size={18} className="mx-auto"/>

        </button>

        <button className="w-10 h-10 rounded-full bg-[#00363D] text-white">

            1

        </button>

        <button className="w-10 h-10 rounded-full border">

            2

        </button>

        <button className="w-10 h-10 rounded-full border">

            3

        </button>

        <button className="w-10 h-10 rounded-full border bg-white hover:bg-gray-100">

            <ChevronRight size={18} className="mx-auto"/>

        </button>

    </div>

</div>

    </div>
  );
}