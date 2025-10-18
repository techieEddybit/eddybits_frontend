import React from "react";
import ConnectedGensets from "../icons/ConnectedGensets";
import TotalGensets from "../icons/TotalGensets";
import RunningGensets from "../icons/RunningGensets";

const DashTile = ({ item }) => {
  const iconMap = {
    ConnectedGensets: ConnectedGensets,
    TotalGensets: TotalGensets,
    RunningGensets: RunningGensets,
  };  

  const IconComponent = iconMap[item?.label.replace(/\s+/g, "")];

  return (
    <div className="shadow-xl min-w-80 flex items-start justify-start mb-6 me-6 p-5 rounded-lg border border-1 capitalize tracking-wide font-semibold text-xl">
      <span className="me-3">
        {IconComponent && <IconComponent className="w-8 h-8" />}
      </span>
      <p className="me-3 text-green-900">{item?.label}</p>
      <p className="me-3">{item?.value}</p>
    </div>
  );
};

export default DashTile;
