import Tabs from "./components/Tabs";

export default function Home() {
  return (
    <>
      <div className="row-start-2 border-2 border-black   col-span-full">
        <Tabs />
      </div>
      <div className=" row-start-4 row-end-8 border-2 col-span-full">Hello</div>
      <div className="row-start-9 col-span-full border-2 grid grid-cols-subgrid col-start-6 col-end-7">
        <button className="p-2 cursor-pointer">Validate</button>
      </div>
    </>
  );
}
