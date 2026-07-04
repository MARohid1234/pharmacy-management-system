import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiShoppingBag } from "react-icons/hi2";
import {
  FiMoreHorizontal,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

const PharmacySalesCards = ({
  title,
  color,
  leftIconColor,
  rightIconColor,
  height = [],
  barColor,
  h4,
  price,
  percentage1,
  percentage2,
  periodText,
}) => {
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

  return (
    <motion.div
      whileHover={{
        y: -8,
        transition: { duration: 0.2 },
      }}
      className="relative h-45 rounded-3xl p-4 shadow-lg overflow-visible"
      style={{ backgroundColor: color }}
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: leftIconColor }}
        >
          <HiShoppingBag size={20} />
        </div>

        <div
          ref={menuRef}
          className="relative"
        >
          <button
            onClick={() =>
              setOpenMenu(!openMenu)
            }
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
            style={{
              backgroundColor: leftIconColor,
            }}
          >
            <FiMoreHorizontal
              size={20}
              className="cursor-pointer"
            />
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
                  className="flex w-full  items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition"
                >
                  <FiTrash2 size={16} />
                  Delete
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Content */}
      <h4 className="text-[#003034]/70 font-semibold mt-3">
        {h4}
      </h4>

      <div className="mt-4">
        <h1 className="text-[#003034] text-3xl font-bold">
          {percentage1}
        </h1>

        <p className="text-[#003034] mt-1">
          <span className="font-bold">
            {percentage2}
          </span>{" "}
          {periodText}
        </p>
      </div>

      {/* Bars */}
      <div className="flex flex-wrap-reverse absolute gap-1 bottom-2 right-2">
        {height.map((h, i) => (
          <motion.div
            key={i}
            initial={{
              height: 0,
            }}
            animate={{
              height: h,
            }}
            transition={{
              delay: i * 0.1,
              duration: 0.4,
            }}
            className="w-5 rounded-full"
            style={{
              backgroundColor: barColor,
              opacity: i === 2 ? 1 : 0.4,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default PharmacySalesCards;