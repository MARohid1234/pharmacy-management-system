import { motion } from "framer-motion";

const data = [
  {
    day: "Mon",
    value: "10K",
    height: "h-[128px]",
    color: "bg-[#f4d1a7]",
    dot: "bg-[#f4d1a7]",
  },
  {
    day: "Tue",
    value: "15K",
    height: "h-[176px]",
    color: "bg-[#e7a8ea]",
    dot: "bg-[#e7a8ea]",
  },
  {
    day: "Wed",
    value: "30K",
    height: "h-[248px]",
    color: "bg-[#cde89a]",
    dot: "bg-[#cde89a]",
  },
  {
    day: "Thu",
    value: "20K",
    height: "h-[208px]",
    color: "bg-[#8fe0d8]",
    dot: "bg-[#8fe0d8]",
  },
  {
    day: "Fri",
    value: "15K",
    height: "h-[176px]",
    color: "bg-[#f3b1ba]",
    dot: "bg-[#f3b1ba]",
  },
  {
    day: "Sat",
    value: "10K",
    height: "h-[128px]",
    color: "bg-[#b7b6ff]",
    dot: "bg-[#b7b6ff]",
  },
];

const RightChart = () => {
  return (
    <div className="relative w-[200px] h-[400px] flex justify-center items-end gap-10 pl-80">

      {/* Grid Lines */}
      <div className="absolute  flex flex-col justify-between pointer-events-none pb-20">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="border-t border-dashed border-gray-300"></div>
        ))}
      </div>

      {/* Y Axis Labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-gray-400 text-sm">
        <span>45K</span>
        <span>30K</span>
        <span>15K</span>
        <span>10K</span>
        <span>5K</span>
        <span>0K</span>
      </div>

      {/* Bars */}
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center z-10">

          {/* Background Bar */}
          <div className="relative w-10 h-[320px] bg-gray-100 rounded-full flex items-end overflow-hidden">

            {/* Animated Real Bar */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              style={{ originY: 1 }}
              className={`w-full ${item.height} ${item.color} rounded-full relative overflow-hidden`}
            >

              {/* Dot (TOP OF REAL BAR) */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.2 + 0.3,
                }}
                className={`absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-white ${item.dot}`}
              />

              {/* Stripes */}
              <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,black_0px,black_4px,transparent_4px,transparent_12px)]"></div>

            </motion.div>
          </div>

          {/* Day */}
          <span className="text-lg mt-3 text-[#003034]/70">
            {item.day}
          </span>
        </div>
      ))}

      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-1 left-[86%] bg-[#002f34] text-white px-8 py-5 rounded-tl-[30px] rounded-tr-[30px] rounded-br-[30px] shadow-xl z-20"
      >
        <p className="text-xl opacity-80">Apr, 2025</p>
        <h1 className="text-3xl font-bold mt-2">$298.00K</h1>
      </motion.div>

    </div>
  );
};

export default RightChart;