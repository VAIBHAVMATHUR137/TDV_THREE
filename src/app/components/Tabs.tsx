export const Tabs = () => {
  return (
    <>
      <div className="flex justify-between items-center h-full ">
        <div className="cursor-pointer border-2  bg-blue-800 m-1 px-6 rounded-full py-2">
          Alpha{" "}
        </div>
        <div className="cursor-pointer border-2  bg-blue-800 m-1 px-6 rounded-full py-2">
          {" "}
          Beta
        </div>
        <div className="cursor-pointer border-2  bg-blue-800 m-1 px-6 rounded-full py-2">
          Gamma
        </div>
      </div>
    </>
  );
};

export default Tabs;
