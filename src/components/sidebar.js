"use client";
import { useContext } from "react";
import { SidebarContext } from "@/src/utils/SidebarContext";
import { sidebarData } from "../data/data";
import { usePathname, useRouter } from "next/navigation";
import EddybitsBlue from "./icons/EddybitsBlue";

const Sidebar = () => {
  const router = useRouter();
  const params = usePathname();
  const { isCollapsed, largeScreen } = useContext(SidebarContext);

  const handleLinkCLick = (item) => {
    if (item === null) {
      localStorage.removeItem("userToken");
      localStorage.removeItem("userID");
      localStorage.removeItem("phoneNumber");
      router.push("/auth");
    } else {
      router.push(item);
    }
  };

  return (

    <div
      className={`bg-white shadow-xl min-h-screen flex-col items-center capitalize z-20 absolute lg:relative ${
        (!isCollapsed || largeScreen) && "flex"
      } ${isCollapsed && !largeScreen && "hidden"}`}
    >
      <EddybitsBlue width={250} height={80} classes="p-2 my-6" />
      {sidebarData &&
        sidebarData.map((item, index) => {
          return (
            <button
              key={index}
              className={`p-4 mb-3 min-w-64 flex justify-start items-center ${
                params === item?.linkUrl && "sidenavActive"
              }`}
              onClick={() => handleLinkCLick(item?.linkUrl)}
            >
              {item?.icon}
              <p className="capitalize text-gray-900 font-bold text-xl ml-3">
                {item?.linkName}
              </p>
            </button>
          );
        })}
    </div>
  );
};

export default Sidebar;
