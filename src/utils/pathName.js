const PathName = ({ pathname }) => {
  if (pathname.includes("/dashboard")) {
    return "DG Summary";
  } else if (pathname === "/dashboard/graphical-view") {
    return "Graphical View";
  } else if (pathname === "/dashboard/runtime-logs") {
    return "Runtime Logs";
  }
};

export default PathName;
