import React from "react";
import ConnectedGensets from "../icons/ConnectedGensets";
import TotalGensets from "../icons/TotalGensets";
import RunningGensets from "../icons/RunningGensets";

const Tile = ({ item }) => {
  const iconMap = {
    ConnectedGensets: ConnectedGensets,
    TotalGensets: TotalGensets,
    RunningGensets: RunningGensets,
  };

  const IconComponent = iconMap[item?.label.replace(/\s+/g, "")];

  return (
    <div
      className={`shadow-xl flex p-5 rounded-lg border-0 border-gray-300 w-full text-black font-semibold text-lg ${
        item.color ? `bg-${item.color}-500` : "bg-blue-500"
      } w-23`}
    >
      <span className="me-3">
        {IconComponent && <IconComponent className="w-8 h-8" />}
      </span>
      <p className="me-3">{item?.label}</p>
      <p className="me-3">{item?.value}</p>{" "}
    </div>
  );
};

export default Tile;
