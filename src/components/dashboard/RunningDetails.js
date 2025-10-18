"use client"
import React, { useState } from "react";
import MeterIcon from "@/src/components/icons/MeterIcon";
import CustomAreaChart from "@/src/components/CustomAreaChart";

const RunningDetails = ({ salesData, runningHeading }) => {
  const [selectedChart, setSelectedChart] = useState("lastWeek");

  const filteredData = () => {
    const today = new Date();
    let filtered = [];

    switch (selectedChart) {
      case "lastWeek":
        filtered = salesData.filter((entry) => {
          const date = new Date(entry.date);
          const sevenDaysAgo = new Date(today.setDate(today.getDate() - 7));
          return date >= sevenDaysAgo;
        });
        break;

      case "fifteenDays":
        filtered = salesData.filter((entry) => {
          const date = new Date(entry.date);
          const fifteenDaysAgo = new Date(today.setDate(today.getDate() - 15));
          return date >= fifteenDaysAgo;
        });
        break;

      case "thirtyDays":
        filtered = salesData.filter((entry) => {
          const date = new Date(entry.date);
          const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
          return date >= thirtyDaysAgo;
        });
        break;

      default:
        filtered = salesData;
    }

    return filtered;
  };

  const handleButtonClick = (period) => setSelectedChart(period);

  return (
    <div
      className={`shadow-xl rounded-lg p-5`}
    >
      <div className="flex flex-col justify-between items-center w-full h-full relative">
        <div className="flex justify-between items-start px-6 mb-6 w-full">
          <div className="flex justify-center items-center">
            <MeterIcon />
            <p className="text-xl font-bold ms-3">{runningHeading}</p>
          </div>
          <div className="flex">
            <button
              className={`px-4 py-2 me-3 border-b-2 min-w-20 ${
                selectedChart === "lastWeek"
                  ? "bg-green-300 border-b-4 border-green-900"
                  : ""
              }`}
              onClick={() => handleButtonClick("lastWeek")}
            >
              Last Week
            </button>
            <button
              className={`px-4 py-2 me-3 border-b-2 min-w-20 ${
                selectedChart === "fifteenDays"
                  ? "bg-green-300 border-b-4 border-green-900"
                  : ""
              }`}
              onClick={() => handleButtonClick("fifteenDays")}
            >
              15 Days
            </button>
            <button
              className={`px-4 py-2 me-3 border-b-2 min-w-20 ${
                selectedChart === "thirtyDays"
                  ? "bg-green-300 border-b-4 border-green-900"
                  : ""
              }`}
              onClick={() => handleButtonClick("thirtyDays")}
            >
              30 Days
            </button>
          </div>
        </div>
        <CustomAreaChart filteredData={filteredData} height={300} />
      </div>
    </div>
  );
};

export default RunningDetails;
