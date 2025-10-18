"use client";
import { useState, useEffect } from "react";
import DropDownArrow from "@/src/components/icons/DropDownArrow";
import useGeneratorData from "../../useGeneratorData";

const RuntimeLogs = () => {
  const [generatorId, setGeneratorId] = useState(null);
  const { generatorList, currentRunningGenset } = useGeneratorData(generatorId);
  const [selectedTableData, setSelectedTableData] = useState("lifetime");
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredData, setFilteredData] = useState([]);
  const [dropDownVisible, setDropdownVisible] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const itemsPerPage = 10;

  const handleDropDown = () => setDropdownVisible(!dropDownVisible);
  const handleGeneratorSelect = (deviceId) => {
    setGeneratorId(deviceId);
    setCurrentPage(1);
  };
  const handleButtonClick = (period) => {
    setSelectedTableData(period);
    setStartDate("");
    setEndDate("");
    setCurrentPage(1);
  };

  useEffect(() => {
    if (generatorList.length > 0 && !generatorId) {
      setGeneratorId(
        currentRunningGenset?.runningGenerator?.device_id ||
          generatorList[0].device_id
      );
    }
  }, [generatorList, generatorId, currentRunningGenset]);

  useEffect(() => {
    if (!currentRunningGenset || !currentRunningGenset.runningGeneratorDetails)
      return;
    const actualWorkingVolume =
      currentRunningGenset.runningGenerator.fuel_tank_details
        .actual_working_volume;

    let filteredLogs = currentRunningGenset.runningGeneratorDetails;
    const today = new Date();

    if (selectedTableData === "lastWeek") {
      const lastWeek = new Date(today.setDate(today.getDate() - 7));
      filteredLogs = filteredLogs.filter((detail) => new Date(detail.data_collected_at) >= lastWeek);
    } else if (selectedTableData === "fifteenDays") {
      const fifteenDaysAgo = new Date(today.setDate(today.getDate() - 15));
      filteredLogs = filteredLogs.filter((detail) => new Date(detail.data_collected_at) >= fifteenDaysAgo);
    } else if (selectedTableData === "thirtyDays") {
      const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
      filteredLogs = filteredLogs.filter((detail) => new Date(detail.data_collected_at) >= thirtyDaysAgo);
    }

    let logs = filteredLogs
      .filter((detail) => {
        const logDate = new Date(detail.data_collected_at);
        if (startDate && endDate) {
          return logDate >= new Date(startDate) && logDate <= new Date(endDate);
        }
        return true;
      })
      .map((detail) => ({
        id: detail._id,
        date: new Date(detail.data_collected_at).toLocaleDateString(),
        startTime: new Date(detail.data_collected_at).toLocaleTimeString(),
        stopTime: new Date(detail.updated_at).toLocaleTimeString(),
        runningDuration: 0,
        units: detail.processed_metrics.KVAh_generated,
        fuelConsumed: (
          actualWorkingVolume -
          detail.processed_metrics.fuel_status_with_time.live_fuel_liters
        ).toFixed(2),
      }));

    setFilteredData(logs);
  }, [selectedTableData, currentRunningGenset, startDate, endDate]);

  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  return (
    <div className="flex flex-col space-y-5 overflow-auto pl-2">
      <div className="flex justify-between items-center">
        <div>
      <h6 className="text-xl font-semibold text-gray-900 mb-2">Select Generator</h6>
          <button
            onClick={handleDropDown}
            className="flex items-center gap-x-1.5 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50 rounded-md"
          >
            {generatorList.find((gen) => gen.device_id === generatorId)?.name ||
              "Select Generator"}
            <DropDownArrow />
          </button>
          {dropDownVisible && (
            <div className="absolute z-10 mt-2 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
              {generatorList.map((item) => (
                <button
                  key={item.device_id}
                  onClick={() => handleGeneratorSelect(item.device_id)}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex border rounded space-x-2 h-12">
          <input
            type="date"
            className="border-r px-4 rounded rounded-r-none cursor-pointer"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <input
            type="date"
            className="px-4 rounded cursor-pointer"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <div>
          {["lastWeek", "fifteenDays", "thirtyDays", "lifetime"].map(
            (period) => (
              <button
                key={period}
                className={`px-4 py-2 me-3 border-b-2 min-w-20 ${
                  selectedTableData === period
                    ? "bg-green-300 border-b-4 border-green-900"
                    : ""
                }`}
                onClick={() => handleButtonClick(period)}
              >
                {period.replace(/([A-Z])/g, " $1").trim()}
              </button>
            )
          )}
        </div>
      </div>
      <div className="overflow-auto">
        <table className="min-w-full border-separate border-spacing-0 rounded-lg overflow-hidden">
          <thead className="bg-green-900 text-white">
            <tr>
              {[
                "S.No",
                "Date",
                "Start Time",
                "Stop Time",
                "Running Duration (mins)",
                "Units (kVAh)",
                "Fuel Consumed (L)",
              ].map((head, index) => (
                <th
                  key={index}
                  className={`px-4 py-2 border-b ${
                    index === 0
                      ? "rounded-tl-lg"
                      : index === 6
                      ? "rounded-tr-lg"
                      : ""
                  }`}
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, index) => (
              <tr key={row.id}>
                <td
                  className={`p-2 border-b border-r border-l text-sm text-center ${
                    index === paginatedData.length - 1 ? "rounded-bl-lg" : ""
                  }`}
                >
                  {index + 1 + (currentPage - 1) * itemsPerPage}
                </td>
                <td className="p-2 border-b border-r text-sm text-center">
                  {row.date}
                </td>
                <td className="p-2 border-b border-r text-sm text-center">
                  {row.startTime}
                </td>
                <td className="p-2 border-b border-r text-sm text-center">
                  {row.stopTime}
                </td>
                <td className="p-2 border-b border-r text-sm text-center">
                  {row.runningDuration}
                </td>
                <td className="p-2 border-b border-r text-sm text-center">
                  {row.units}
                </td>
                <td
                  className={`p-2 border-b border-r text-sm text-center ${
                    index === paginatedData.length - 1 ? "rounded-br-lg" : ""
                  }`}
                >
                  {row.fuelConsumed}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center mt-4">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>
        <span className="text-lg">
          Page {currentPage} of {totalPages}
        </span>
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default RuntimeLogs;

