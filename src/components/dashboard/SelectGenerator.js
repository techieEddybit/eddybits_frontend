import DropDownArrow from "@/src/components/icons/DropDownArrow";
import React, { useEffect, useState } from "react";

const SelectGenerator = ({
  setGeneratorId,
  currentRunningGenset,
  generatorList,
  dashRunningData,
}) => {
  const [dropDownVisible, setDropdownVisible] = useState(false);
  const handleDropDown = () => setDropdownVisible(!dropDownVisible);
  const [gensetInfo, setGensetInfo] = useState(currentRunningGenset || {});

  useEffect(() => {
    if (currentRunningGenset) {
      setGensetInfo(currentRunningGenset);
    }
  }, [currentRunningGenset]);

  const calculateEfficiency = (a, b) => (b !== 0 || a !== 0 ? a / b : 0);

  return (
    <div
      className={`shadow-xl flex-col p-5 rounded-lg border-0 border-gray-300`}
    >
      {gensetInfo ? (
        <div className="flex flex-col w-full">
          <div className="flex justify-between">
            <p className="text-xl font-bold ms-3">Select Generator</p>
            <div className="relative w-56 flex flex-col items-center justify-center">
              <button
                type="button"
                className="flex justify-center items-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 mb-3 min-w-52"
                id="menu-button"
                aria-expanded="true"
                aria-haspopup="true"
                onClick={handleDropDown}
              >
                {gensetInfo && gensetInfo?.runningGenerator?.name}
                <DropDownArrow />
              </button>
              <div
                className={`absolute top-10 right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none ${
                  dropDownVisible ? "block" : "hidden"
                } `}
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="menu-button"
                tabIndex="-1"
              >
                <div className="py-1" role="none">
                  {generatorList &&
                    generatorList.map((item, index) => {
                      return (
                        <button
                          key={index}
                          onClick={() => setGeneratorId(item?.device_id)}
                          className="block px-4 py-2 text-sm text-gray-700"
                          role="menuitem"
                          tabIndex="-1"
                        >
                          {item?.name}
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-between text-sm">
            <div>
              <p>
                <strong>State:</strong>{" "}
                {dashRunningData.value > 0 ? "Running" : "Not Running"}
              </p>
              <p>
                <strong>Make:</strong>{" "}
                {gensetInfo?.runningGenerator?.generator_details?.make}
              </p>
              <p>
                <strong>Rating:</strong>{" "}
                {gensetInfo?.runningGenerator?.dg_rating}
              </p>
              <p>
                <strong>Model:</strong>{" "}
                {gensetInfo?.runningGenerator?.engine_details?.model}
              </p>
            </div>
            <div>
              <p>
                <strong>DG Generation:</strong>{" "}
                {gensetInfo?.runningGenerator?.generator_details?.generation}
              </p>
              <p>
                <strong>Engine Serial No:</strong>{" "}
                {gensetInfo?.runningGenerator?.engine_details?.serial_number}
              </p>
              {gensetInfo?.runningGeneratorDetails && (
                <>
                  <p>
                    <strong>Fuel Level:</strong>{" "}
                    {
                      gensetInfo?.runningGeneratorDetails[
                        gensetInfo?.runningGeneratorDetails.length - 1
                      ]?.processed_metrics?.fuel_status_with_time
                        ?.live_fuel_percent
                    }{" "}
                    %
                  </p>
                  <p>
                    <strong>Efficiency:</strong>{" "}
                    {calculateEfficiency(
                      gensetInfo?.runningGeneratorDetails[
                        gensetInfo?.runningGeneratorDetails.length - 1
                      ]?.processed_metrics?.fuel_status_with_time
                        ?.energy_generated_per_liter,
                      gensetInfo?.runningGeneratorDetails[
                        gensetInfo?.runningGeneratorDetails.length - 1
                      ]?.processed_metrics?.KVAh_generated
                    )}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <p>No Genset Information Found</p>
      )}
    </div>
  );
};

export default SelectGenerator;
