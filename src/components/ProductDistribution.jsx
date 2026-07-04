import React, { useState, useRef, useEffect } from "react";
import {
  FiMoreHorizontal,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

const data = [
  { subject: "Categories", value: 70 },
  { subject: "Brazil", value: 78 },
  { subject: "India", value: 68 },
  { subject: "Categories", value: 60 },
  { subject: "Spain", value: 42 },
  { subject: "Canada", value: 82 },
];

const ProductDistribution = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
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

  const handleAction = (action) => {
    alert(action);
    setOpenMenu(false);
  };

  return (
    <div className="bg-white shadow-sm rounded-[32px] p-5 h-[340px] w-full overflow-visible">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-[24px] font-semibold text-gray-800">
          Product Distribution
        </h2>

        <div ref={menuRef} className="relative">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => setOpenMenu((prev) => !prev)}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
          >
            <FiMoreHorizontal size={20} className="cursor-pointer" />
          </motion.button>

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
                className="absolute top-12 right-0 z-[9999] w-44 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl"
              >
                <motion.button
                  onClick={() =>
                    handleAction("View Details")
                  }
                  whileHover={{ x: 6 }}
                  className="flex cursor-pointer w-full items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition"
                >
                  <FiEye size={16} />
                  Details
                </motion.button>

                <motion.button
                  onClick={() =>
                    handleAction("Edit")
                  }
                  whileHover={{ x: 6 }}
                  className="flex cursor-pointer w-full items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition"
                >
                  <FiEdit2 size={16} />
                  Edit
                </motion.button>

                <motion.button
                  onClick={() =>
                    handleAction("Delete")
                  }
                  whileHover={{ x: 6 }}
                  className="flex cursor-pointer w-full items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition"
                >
                  <FiTrash2 size={16} />
                  Delete
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart outerRadius="70%" data={data}>
            <PolarGrid
              stroke="#D1D5DB"
              gridType="polygon"
            />

            <PolarAngleAxis
              dataKey="subject"
              tick={{
                fill: "#6B7280",
                fontSize: 12,
              }}
            />

            <Radar
              dataKey="value"
              stroke="#20C4B4"
              fill="#20C4B4"
              fillOpacity={0.15}
              strokeWidth={2.5}
              dot={{
                r: 3,
                fill: "#20C4B4",
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProductDistribution;