import { useState } from "react";

import {
  Search,
  Filter,
  SlidersHorizontal,
  ChevronDown,
  Plus,
  Pencil,
  Trash2,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const categories = [
  {
    id: 1,
    image: "https://via.placeholder.com/45",
    name: "Antibiotics",
    description: "Medicines used to treat bacterial infections.",
    products: 45,
    status: "Active",
    created: "12 Jun 2026",
  },
  {
    id: 2,
    image: "https://via.placeholder.com/45",
    name: "Pain Relief",
    description: "Pain killer medicines.",
    products: 30,
    status: "Active",
    created: "10 Jun 2026",
  },
  {
    id: 3,
    image: "https://via.placeholder.com/45",
    name: "Vitamins",
    description: "Daily vitamin supplements.",
    products: 22,
    status: "Low Stock",
    created: "08 Jun 2026",
  },
  {
    id: 4,
    image: "https://via.placeholder.com/45",
    name: "Diabetes",
    description: "Medicines for diabetes patients.",
    products: 18,
    status: "Inactive",
    created: "05 Jun 2026",
  },
];

export default function CategoriesTable() {
  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleDelete = (name) => {
    const confirmDelete = window.confirm(`Delete ${name}?`);

    if (confirmDelete) {
      alert(`${name} deleted.`);
    }
  };
  return (
    <div className="bg-[#EEF8F8] rounded-[35px] p-8 shadow-sm">
      {/* Header */}

      <div className="flex flex-col xl:flex-row justify-between gap-6 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-[#00363D]">Categories List</h2>

          <p className="text-gray-500 mt-2">Manage all medicine categories.</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Search */}

          <div className="flex items-center bg-white border rounded-full px-4 h-12">
            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search Category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="ml-2 outline-none bg-transparent"
            />
          </div>

          {/* Filter */}

          <button className="h-12 px-5 rounded-full border bg-white flex items-center gap-2">
            <Filter size={16} />
            Filter
            <ChevronDown size={16} />
          </button>

          {/* Sort */}

          <button className="h-12 px-5 rounded-full border bg-white flex items-center gap-2">
            <SlidersHorizontal size={16} />
            Sort By
            <ChevronDown size={16} />
          </button>

          {/* Add */}

          <button className="h-12 px-6 rounded-full bg-[#00363D] text-white flex items-center gap-2 hover:bg-[#01454e] transition">
            <Plus size={18} />
            Add Category
          </button>
        </div>
      </div>

      {/* Table */}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="text-left py-4">Category</th>

              <th className="text-left py-4">Description</th>

              <th className="text-left py-4">Products</th>

              <th className="text-left py-4">Status</th>

              <th className="text-left py-4">Created</th>

              <th className="text-center py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCategories.length > 0 ? (
              filteredCategories.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-200 hover:bg-[#F8FFFF] duration-300"
                >
                  {/* Category */}
                  <td className="py-5">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />

                      <div>
                        <h3 className="font-semibold text-[#00363D]">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500">ID #{item.id}</p>
                      </div>
                    </div>
                  </td>

                  {/* Description */}

                  <td className="text-gray-600 max-w-sm">{item.description}</td>

                  {/* Products */}

                  <td className="font-semibold">{item.products}</td>

                  {/* Status */}

                  <td>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        item.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : item.status === "Low Stock"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* Created */}

                  <td>{item.created}</td>

                  {/* Actions */}

                  <td>
                    <div className="flex justify-center gap-4">
                      <button className="text-blue-600 hover:scale-110 duration-300">
                        <Eye size={18} />
                      </button>

                      <button className="text-green-600 hover:scale-110 duration-300">
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(item.name)}
                        className="text-red-600 hover:scale-110 duration-300"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-12 text-gray-500">
                  No Categories Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col lg:flex-row justify-between items-center mt-8 gap-5">
        <p className="text-gray-500">
          Showing {filteredCategories.length} of {categories.length} Categories
        </p>

        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full border bg-white hover:bg-gray-100 transition">
            <ChevronLeft size={18} className="mx-auto" />
          </button>

          <button className="w-10 h-10 rounded-full bg-[#00363D] text-white">
            1
          </button>

          <button className="w-10 h-10 rounded-full border bg-white">2</button>

          <button className="w-10 h-10 rounded-full border bg-white">3</button>

          <button className="w-10 h-10 rounded-full border bg-white hover:bg-gray-100 transition">
            <ChevronRight size={18} className="mx-auto" />
          </button>
        </div>
      </div>
    </div>
  );
}
