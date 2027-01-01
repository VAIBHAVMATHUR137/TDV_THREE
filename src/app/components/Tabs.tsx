"use client";
import { useDispatch, useSelector } from "react-redux";
import { type RootState, type AppDispatch } from "../Redux/Store";
import { tabList } from "../Redux/Slice";

export const Tabs = () => {
  const dispatch = useDispatch<AppDispatch>();
  const currentIndex = useSelector(
    (state: RootState) => state.tab.currentIndex,
  );
  return (
    <>
      <div className="flex justify-between items-center h-full ">
        <div className="cursor-pointer border-2  bg-[#2563EB] m-1 px-6 rounded-full py-2">
          Alpha{" "}
        </div>
        <div className="cursor-pointer border-2  bg-[#15803D] m-1 px-6 rounded-full py-2">
          {" "}
          Beta
        </div>
        <div className="cursor-pointer border-2  bg-[#7C3AED] m-1 px-6 rounded-full py-2">
          Gamma
        </div>
      </div>
    </>
  );
};

export default Tabs;
