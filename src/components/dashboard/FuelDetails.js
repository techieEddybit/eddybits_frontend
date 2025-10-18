import React from "react";
import RupeeIcon from "../icons/RupeeIcon";
import ArrowDown from "../icons/ArrowDown";
import PercentIcon from "../icons/PercentIcon";

const FuelDetails = ({ currentRunningGenset }) => {
  if (!currentRunningGenset || Object.keys(currentRunningGenset).length === 0) {
    return <div className="p-5 text-gray-500">No fuel details available</div>;
  }

  const { runningGenerator, runningGeneratorDetails } = currentRunningGenset;

  return (
    <div
      className={`shadow-xl flex flex-col justify-between p-5 rounded-lg border-0 border-gray-300`}
    >
      <p className="text-xl font-bold mb-6">Fuel Details</p>
      {runningGeneratorDetails && (
        <div className="flex justify-between items-center">
          <div className="flex justify-center h-full items-center bg-yellow-500 mx-1 border-0 rounded-lg p-2 w-full">
            <RupeeIcon />
            <div className="flex flex-col">
              <p className="text-sm font-extrabold">Fuel Cost</p>
              <p className="text-sm">
                {runningGenerator?.fuel_tank_details?.fuel_cost}
              </p>
            </div>
          </div>
          <div className="flex justify-center h-full items-center bg-yellow-500 mx-1 border-0 rounded-lg p-2 w-full">
            <ArrowDown />
            <div className="flex flex-col">
              <p className="text-sm font-extrabold">Fuel Consumed Cost </p>
              <p className="text-sm">
                {(
                  (runningGenerator?.fuel_tank_details?.actual_working_volume -
                    runningGeneratorDetails[runningGeneratorDetails.length - 1]
                      ?.processed_metrics?.fuel_status_with_time
                      ?.live_fuel_liters) *
                  runningGenerator?.fuel_tank_details?.fuel_cost
                )?.toFixed(2)}
              </p>
            </div>
          </div>
          <div className="flex justify-center h-full items-center bg-yellow-500 mx-1 border-0 rounded-lg p-2 w-full">
            <PercentIcon />
            <div className="flex flex-col">
              <p className="text-sm font-extrabold">Load Percent</p>
              <p className="text-sm">
                {runningGeneratorDetails[
                  runningGeneratorDetails.length - 1
                ]?.processed_metrics?.connected_load_percent?.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FuelDetails;
