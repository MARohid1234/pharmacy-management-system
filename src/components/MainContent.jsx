import React from "react";
import { MdArrowDropDown } from "react-icons/md";
import { FaCalendarAlt } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { BiRefresh } from "react-icons/bi";
import { motion } from "framer-motion";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { TbReportSearch } from "react-icons/tb";
import { HiUsers } from "react-icons/hi2";
import { HiShoppingBag } from "react-icons/hi2";
import { FiMoreHorizontal } from "react-icons/fi";
import LeftChart from "./LeftChart";
import RightChart from "./RightChart";
import RecentSalesList from "./RecentSalesList";
import PharmacySalesCards from "./reusableComponents/PharmacySalesCards";

const MainContent = () => {
  return (
    <div className="select-none flex-1  overflow-y-auto bg-[#97d8d0]/20">
      <div className="p-6">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-[#003034] font-bold text-2xl select-none">
            Welcome Rohid Coder!
          </h1>
          <div className="bg-[#003034] p-2 px-5 flex items-center gap-2 rounded-3xl">
            <h3 className="text-white select-none">Team member</h3>
            <MdArrowDropDown className="text-white font-extrabold" />
          </div>
        </div>

        {/* Pharmacy Sales Result Card */}
        <div className="rounded-3xl bg-white shadow-lg mb-6 p-4">
          <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
            <h1 className="text-2xl font-semibold text-[#003034] select-none">
              Pharmacy Sales Result
            </h1>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 border rounded-3xl px-4 py-2 border-gray-400">
                <FaCalendarAlt className="text-[#003034]" />
                <h3 className="text-[#003034] font-semibold select-none">This Month</h3>
                <IoMdArrowDropdown className="text-[#003034] font-extrabold" />
              </div>
              <div className="w-10 h-10 flex items-center justify-center border-2 border-gray-400 rounded-full">
                <BiRefresh className="text-2xl" />
              </div>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1 */}
            <PharmacySalesCards title="Sales" color="#D7F1B4" leftIconColor="#cce4ad" rightIconColor="#cce4ad" height={[40, 70, 100, 55]} barColor="#003034" h4="Todayes sales" percentage1="$95.00" percentage2="+2.5%" periodText="This Month"/>

            {/* Card 2 */}
            <PharmacySalesCards title="Categoryies" color = "#99D8D0" leftIconColor="#7FC1B8" rightIconColor="#7FC1B8" height={[40, 70, 100, 55]} barColor="#003034" h4="Available Catagories" percentage1="1.457%" percentage2="+2.5%" periodText="This Month"/>

            {/* Card 3 */}
            <PharmacySalesCards title="Medicinse" color="#F1B4B9" leftIconColor="#E89AA1" rightIconColor="#E89AA1" height={[40, 70, 100, 55]} barColor="#003034" h4="Expired Medicines" percentage1="0.00%" percentage2="+2.5%" periodText="This Month"/>

            {/* Card 4 */}
            <PharmacySalesCards title="Users" color="#B5BFF2" leftIconColor="#9FAAE6" rightIconColor="#9FAAE6" height={[40, 70, 100, 55]} barColor="#003034" h4="System User" percentage1="255K" percentage2="+2.5%" periodText="This Month"/>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left Chart */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-[#003038] text-2xl font-semibold">Graph Report</h1>
              <div className="w-10 h-10 border rounded-full flex items-center justify-center">
                <FiMoreHorizontal />
              </div>
            </div>
            <div className="h-[320px]">
              <LeftChart />
            </div>
            <div className="flex justify-center gap-4 mt-4 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#D9F99D]"></div>
                <span>Purchases</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#99F6E4]"></div>
                <span>Suppliers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#F9A8D4]"></div>
                <span>Sales</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#E5E7EB]"></div>
                <span>No Sales</span>
              </div>
            </div>
          </div>

          {/* Right Chart */}
          <div className="bg-white rounded-3xl p-5 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-semibold text-[#003034]">Total Sales Overview</h1>
              <div className="w-10 h-10 rounded-full border flex items-center justify-center">
                <FiMoreHorizontal />
              </div>
            </div>
            <div className="h-[400px]">
              <RightChart />
            </div>
          </div>
        </div>

        {/* Recent Sales Table */}
        <RecentSalesList />
      </div>
    </div>
  );
};

export default MainContent;