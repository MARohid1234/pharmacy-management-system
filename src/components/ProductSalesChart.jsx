import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiMoreHorizontal,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

const salesData = [
  { day: "Mon", sales: 3000 },
  { day: "Tue", sales: 9000 },
  { day: "Wed", sales: 16000 },
  { day: "Thu", sales: 8000 },
  { day: "Fri", sales: 4000 },
  { day: "Sat", sales: 6000 },
];

const ProductSalesChart = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setOpenMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <div className="bg-white rounded-[32px] shadow-sm p-6 h-[340px] w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[24px] font-semibold text-gray-800">
          Total Product Sales
        </h2>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
          >
            <FiMoreHorizontal size={20} className="cursor-pointer"/>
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
                  whileHover={{ x: 6 }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition"
                >
                  <FiEye size={16} />
                  Details
                </motion.button>

                <motion.button
                  whileHover={{ x: 6 }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition"
                >
                  <FiEdit2 size={16} />
                  Edit
                </motion.button>

                <motion.button
                  whileHover={{ x: 6 }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition"
                >
                  <FiTrash2 size={16} />
                  Delete
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height="78%">
        <LineChart data={salesData}>
          <CartesianGrid
            strokeDasharray="4 4"
            vertical={false}
            stroke="#E5E7EB"
          />

          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            ticks={[0, 5000, 10000, 15000, 20000]}
            tickFormatter={(value) => `${value / 1000}K`}
          />

          <Tooltip />

          <ReferenceLine
            x="Wed"
            stroke="#D1D5DB"
            strokeWidth={2}
          />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#23C4B7"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProductSalesChart;