import React from "react";

const GeneratorCards = ({ handleClick, generatorList, generatorDataMap }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {generatorList?.map((item) => {
        if (!item) return null;

        const {
          _id,
          name,
          state,
          device_id,
          dg_rating,
          generator_details = {},
          engine_details = {},
        } = item;

        const liveData =
          generatorDataMap?.[device_id]?.[
            generatorDataMap[device_id]?.length - 1
          ]?.processed_metrics?.fuel_status_with_time || {};
        const lastDate = new Date(
          generatorDataMap?.[device_id]?.[
            generatorDataMap[device_id]?.length - 1
          ].updated_at
        );
        const seconLastDate = new Date(
          generatorDataMap?.[device_id]?.[
            generatorDataMap[device_id]?.length - 2
          ].updated_at
        );
        const durationOfLastRun = (lastDate - seconLastDate) / (1000 * 60);

        const extractNextServiceDate = new Date(
          generatorDataMap?.[device_id]?.[
            generatorDataMap[device_id]?.length - 1
          ]?.maintainance_readings?.next_service_date
        );
        const monthNames = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        const isValidDate = !isNaN(extractNextServiceDate.getTime());

        const nextServiceDate = isValidDate
          ? `${extractNextServiceDate.getDate()}, ${
              monthNames[extractNextServiceDate.getMonth()]
            }, ${extractNextServiceDate.getFullYear()}`
          : "Invalid Date";

        return (
          <div
            key={_id}
            className={`p-4 rounded-lg shadow-xl border border-gray-300 cursor-pointer transition-transform transform hover:scale-105 ${
              state === "running" ? "bg-green-100" : "bg-red-200"
            }`}
            onClick={() => handleClick(device_id)}
          >
            <h3 className="text-lg font-bold mb-2">{name}</h3>
            <p className="text-sm">
              <span className="font-semibold">State :</span>{" "}
              {generatorDataMap?.[device_id]?.length > 0
                ? "Running"
                : "Not Running"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Make :</span>{" "}
              {generator_details.make || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Rating :</span>{" "}
              {dg_rating || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Model :</span>{" "}
              {engine_details.model || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">DG Generation :</span>{" "}
              {generator_details.generation || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Engine Serial No. :</span>{" "}
              {engine_details.serial_number || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Live Fuel % :</span>{" "}
              {liveData.live_fuel_percent || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Live Fuel Liters :</span>{" "}
              {liveData?.live_fuel_liters?.toFixed(2) || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Latest Efficiency :</span>{" "}
              {liveData?.energy_generated_per_liter?.toFixed(2) || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">
                Duration of last run (in mins.) :
              </span>{" "}
              {durationOfLastRun?.toFixed(2) || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">battery voltage :</span>{" "}
              {item?.battery_volt || "N/A"}
            </p>
            <p className="text-sm">
              <span className="font-semibold">Next Service Date :</span>{" "}
              {nextServiceDate || "N/A"}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default GeneratorCards;
