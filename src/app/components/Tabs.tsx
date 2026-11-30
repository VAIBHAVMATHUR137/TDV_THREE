"use client"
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
        {tabList.map((tab,index)=>(
          <div key={index} className="cursor-pointer border-2 bg-blue-800 m-1 px-6 rounded-full py-2">
            {tab}
          </div>
        ))}
        {/* <div className="cursor-pointer border-2  bg-blue-800 m-1 px-6 rounded-full py-2">
          Alpha{" "}
        </div>
        <div className="cursor-pointer border-2  bg-blue-800 m-1 px-6 rounded-full py-2">
          {" "}
          Beta
        </div>
        <div className="cursor-pointer border-2  bg-blue-800 m-1 px-6 rounded-full py-2">
          Gamma
        </div> */}
      </div>
    </>
  );
};

export default Tabs;
