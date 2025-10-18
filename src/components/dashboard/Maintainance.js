import React, { useEffect, useState } from "react";
import MeterIcon from "../icons/MeterIcon";
import RefreshIcon from "../icons/RefreshIcon";
import MyMeterIcon from "../icons/MyMeterIcon";

const Maintainance = ({ maintenance, refresh, setRefresh }) => {
  const [maintenanceData, setMaintenanceData] = useState({
    dataCollectedAt: null,
    runtimeMinutes: 0,
    hoursRemaining: 0,
    scaleToRange: 0,
  });

  const handleRefresh = () => setRefresh(!refresh);

  useEffect(() => {
    if (
      maintenance?.runningGeneratorDetails &&
      maintenance.runningGeneratorDetails.length > 0
    ) {
      const details = maintenance.runningGeneratorDetails;

      let runtimeMinutes = 0;
      let previousTimestamp = null;
      details.forEach((entry) => {
        const currentTimestamp = new Date(entry.data_collected_at).getTime();
        if (previousTimestamp !== null) {
          const diffMinutes =
            (currentTimestamp - previousTimestamp) / (1000 * 60);
          if (diffMinutes <= 60) {
            runtimeMinutes += diffMinutes;
          }
        }
        previousTimestamp = currentTimestamp;
      });

      const totalMinutes = 300 * 60;
      const hoursRemaining = Math.max(totalMinutes - runtimeMinutes, 0);
      const latestDetails = details[details.length - 1];
      const { maintainance_readings } = latestDetails;
      const { days_remaining, last_service_date, next_service_date } =
        maintainance_readings || {};

      const runtimeScale = (hoursRemaining / totalMinutes) * 100;
      const daysScale = (days_remaining / 180) * 100;
      const scaleToRange = Math.max(runtimeScale, daysScale);

      setMaintenanceData({
        days_remaining,
        last_service_date,
        next_service_date,
        scaleToRange,
      });
    }
  }, [maintenance]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-GB");
  };

  const { days_remaining, last_service_date, next_service_date, scaleToRange } =
    maintenanceData;

  return (
    <div className="shadow-xl flex flex-col items-start justify-evenly p-5 rounded-lg">
      <div className="flex justify-between items-center w-full px-6">
        <div className="flex justify-center items-center">
          <MeterIcon />
          <p className="text-xl font-bold ms-3">Maintenance Meter</p>
        </div>
        <button className="cursor-pointer" onClick={handleRefresh}>
          <RefreshIcon />
        </button>
      </div>
      <div className="flex flex-col justify-between items-center w-full gap-6">
        {maintenance?.runningGeneratorDetails && (
          <div className="flex flex-col justify-start items-start w-full gap-3">
            {[
              "Last Service Date",
              "Days left to do service",
              "Due Date for next Service Date",
            ].map((label, index) => {
              const values = [
                formatDate(last_service_date),
                days_remaining,
                formatDate(next_service_date),
              ];
              return (
                <div
                  key={label}
                  className="flex justify-between items-center border rounded-lg p-2 w-full"
                >
                  <p className="text-sm">{label}</p>
                  <p className="text-sm font-extrabold">{values[index]}</p>
                </div>
              );
            })}
          </div>
        )}

        {scaleToRange !== null && <MyMeterIcon scaleToRange={scaleToRange} />}
      </div>
    </div>
  );
};

export default Maintainance;