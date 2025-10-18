"use client";
import { useEffect, useState, useContext } from "react";
import { usePathname } from "next/navigation";
import PathName from "../utils/pathName";
import getUserInfo from "../actions/user";
import { SidebarContext } from "../utils/SidebarContext";
import HamburgerMenu from "./icons/HamburgerMenu";
import Profile from "./icons/Profile";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const { toggleSidebar } = useContext(SidebarContext);
  const pathname = usePathname();

  useEffect(() => {
    const fetchUserInfo = async () => {
      const userInfo = await getUserInfo();
      setUser(userInfo);
    };
    fetchUserInfo();
  }, []);
  
  return (
    <div className="shadow-lg w-full flex justify-between p-3 px-6">
      <div className="flex justify-between items-center w-full">
        <div className="capitalize text-gray-900">
          <p className="font-extrabold text-2xl">{user?.name}</p>
          <p className="font-extrabold text-base">
            <PathName pathname={pathname} />
          </p>
        </div>
        <div className="flex items-center justify-center">
          <div className="font-bold text-base me-3 text-gray-900">{user?.email}</div>
          <Profile />
        </div>
      </div>
      <div className="block lg:hidden" onClick={toggleSidebar}>
        <HamburgerMenu />
      </div>
    </div>
  );
};
export default Navbar;
