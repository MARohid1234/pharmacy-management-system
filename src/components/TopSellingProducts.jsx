import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MoreHorizontal,
  ArrowUpRight,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

const products = [
  {
    id: "93538935",
    name: "Medicine One",
    stock: "2 days",
  },
  {
    id: "93538935",
    name: "Medicine Two",
    stock: "4 days",
  },
  {
    id: "93538935",
    name: "Medicine Three",
    stock: "6 days",
  },
];

const TopSellingProducts = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="bg-white rounded-[32px] shadow-sm p-5 h-[340px] w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[24px] font-semibold text-gray-800">
          Top-Selling Products
        </h2>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
          >
            <MoreHorizontal size={18} className="cursor-pointer" />
          </button>

          <AnimatePresence>
            {openMenu && (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.85,
                  y: -10,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.85,
                  y: -10,
                }}
                transition={{
                  duration: 0.2,
                }}
                className="absolute top-12 right-0 z-50 w-44 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl"
              >
                <motion.button 
                whileHover={{
                  x:6
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition">
                  <Eye size={16} />
                  Details
                </motion.button>

                <motion.button
                whileHover={{
                  x:6
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition">
                  <Pencil size={16} />
                  Edit
                </motion.button>

                <motion.button 
                whileHover={{
                  x:6
                }}
                className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition">
                  <Trash2 size={16} />
                  Delete
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Product Images */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <img
          src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300"
          className="h-16 w-full rounded-xl object-cover"
          alt=""
        />

        <img
          src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=300"
          className="h-16 w-full rounded-xl object-cover"
          alt=""
        />

        <img
          src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=300"
          className="h-16 w-full rounded-xl object-cover"
          alt=""
        />

        <img
          src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300"
          className="h-16 w-full rounded-xl object-cover"
          alt=""
        />
      </div>

      {/* Sub Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-800">
          Out of Stock Products
        </h3>

        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
          <ArrowUpRight size={15} />
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-3 text-xs text-gray-400 mb-2">
        <span>Product ID</span>
        <span>Name</span>
        <span>Out of Stock</span>
      </div>

      {/* Rows */}
      <div className="space-y-2">
        {products.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-3 text-sm text-gray-700 py-1"
          >
            <span>{item.id}</span>
            <span>{item.name}</span>
            <span>{item.stock}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSellingProducts;