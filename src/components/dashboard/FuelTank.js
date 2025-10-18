import MeterIcon from "@/src/components/icons/MeterIcon";
import React from "react";

const FuelTank = () => {
  return (
    <div
      className={`shadow-xl flex flex-col items-start justify-evenly p-5 rounded-lg`}
    >
      <div className="flex justify-between items-center w-full mb-6">
        <div className="flex justify-center items-center">
          <MeterIcon />
          <p className="text-xl font-bold ms-3">Fuel Tank</p>
        </div>
      </div>
      <div className="flex flex-col justify-between items-center w-full h-full">
        <p className="font-semibold mb-3 text-blue-900 text-center text-lg">
          Tank Capacity: 547 L
        </p>
        <div className="tube relative">
          <div
            className="tube"
            style={{
              backgroundColor: "rgb(109, 177, 68, 100%)",
              height: "70%",
              bottom: 0,
              position: "absolute",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default FuelTank;
