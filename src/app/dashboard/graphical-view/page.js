import RunningDetails from "@/src/components/dashboard/RunningDetails";
import React from "react";
import { salesData } from "@/src/data/data";

const Page = () => {
  return (
    <div className="flex flex-col">
    <div className="grid grid-cols-2 capitalize tracking-wide gap-6">
      <RunningDetails salesData={salesData} runningHeading='Fuel History' />
      <RunningDetails salesData={salesData} runningHeading='Energy Consumed' />
    </div>
      <div className="grid grid-cols-1 capitalize tracking-wide gap-6">
        <RunningDetails salesData={salesData} runningHeading='Parameter Trends' />
      </div>
    </div>
  );
};

export default Page;
