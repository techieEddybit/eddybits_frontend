import ArrowDown from "../components/icons/ArrowDown";
import ConnectedGenset from "../components/icons/ConnectedGensets";
import DashBoardIcon from "../components/icons/DashBoardIcon";
import GraphicalIcon from "../components/icons/GraphicalIcon";
import LogIcon from "../components/icons/LogIcon";
import LogoutIcon from "../components/icons/LogoutIcon";
import PercentIcon from "../components/icons/PercentIcon";
import RunningGenset from "../components/icons/RunningGensets";
import RupeeIcon from "../components/icons/RupeeIcon";
import TotalGenset from "../components/icons/TotalGensets";

const homeData = {
  dashTiles: [
    {
      icon: <TotalGenset />,
      count: 5,
      title: "Total Gensets",
    },
    {
      icon: <ConnectedGenset />,
      count: 3,
      title: "Connected Gensets",
    },
    {
      icon: <RunningGenset />,
      count: 2,
      title: "Total Running Gensets",
    },
  ],

  gensetInformation: [
    {
      id: "1",
      name: "CUMMINS(500KVA) DG",
      state: "running",
      make: "CUMMINS",
      rating: "500KVA",
      model: "KTAA-19-G10",
      dgGeneration: "CPCB-2",
      engineSerialNo: "25408580",
      fuel: "50%",
      efficency: "50KVAH/l",
    },
    {
      id: "2",
      name: "CUMMINS(500KVA) DG",
      state: "running",
      make: "CUMMINS",
      rating: "500KVA",
      model: "KTAA-19-G10",
      dgGeneration: "CPCB-2",
      engineSerialNo: "25408580",
      fuel: "50%",
      efficency: "50KVAH/l",
    },
    {
      id: "3",
      name: "CUMMINS(500KVA) DG",
      state: "not-running",
      make: "CUMMINS",
      rating: "500KVA",
      model: "KTAA-19-G10",
      dgGeneration: "CPCB-2",
      engineSerialNo: "25408580",
      fuel: "50%",
      efficency: "50KVAH/l",
    },
    {
      id: "4",
      name: "CUMMINS(500KVA) DG",
      state: "not-running",
      make: "CUMMINS",
      rating: "500KVA",
      model: "KTAA-19-G10",
      dgGeneration: "CPCB-2",
      engineSerialNo: "25408580",
      fuel: "50%",
      efficency: "50KVAH/l",
    },
    {
      id: "5",
      name: "CUMMINS(500KVA) DG",
      state: "running",
      make: "CUMMINS",
      rating: "500KVA",
      model: "KTAA-19-G10",
      dgGeneration: "CPCB-2",
      engineSerialNo: "25408580",
      fuel: "50%",
      efficency: "50KVAH/l",
    },
  ],
};

const sidebarData = [
  {
    linkName: "DG Summary",
    linkUrl: "/dashboard",
    icon: <DashBoardIcon />,
  },
  {
    linkName: "Graphical View",
    linkUrl: "/dashboard/graphical-view",
    icon: <GraphicalIcon />,
  },
  {
    linkName: "Runtime Logs",
    linkUrl: "/dashboard/runtime-logs",
    icon: <LogIcon />,
  },
  {
    linkName: "Logout",
    linkUrl: null,
    icon: <LogoutIcon />,
  },
];

const gensetData = {
  heading: "Fuel Cost Per Liter",
  fuelDetails: [
    {
      icon: <RupeeIcon />,
      title: "Cost",
      number: 23.46,
    },
    {
      icon: <ArrowDown />,
      title: "Cost",
      number: 17.14,
    },
    {
      icon: <PercentIcon />,
      title: "Load",
      number: 39.85,
    },
  ],
  maintenance: [
    {
      value: "29-05-2024",
      title: "Last Service",
      color: "yellow",
    },
    {
      value: "227 days",
      title: "Days Remaining",
      color: "green",
    },
    {
      value: "29-05-2025",
      title: "Next Service",
      color: "blue",
    },
  ],
};

const salesData = [
  { date: "2024-11-20", uv: 4200 },
  { date: "2024-11-21", uv: 3800 },
  { date: "2024-11-22", uv: 3100 },
  { date: "2024-11-23", uv: 4700 },
  { date: "2024-11-24", uv: 2600 },
  { date: "2024-11-25", uv: 2900 },
  { date: "2024-11-26", uv: 3300 },
  { date: "2024-11-27", uv: 4100 },
  { date: "2024-11-28", uv: 4400 },
  { date: "2024-11-29", uv: 3700 },
  { date: "2024-11-30", uv: 3500 },
  { date: "2024-12-01", uv: 4000 },
  { date: "2024-12-02", uv: 3000 },
  { date: "2024-12-03", uv: 2000 },
  { date: "2024-12-04", uv: 2780 },
  { date: "2024-12-05", uv: 1890 },
  { date: "2024-12-06", uv: 2390 },
  { date: "2024-12-07", uv: 3490 },
  { date: "2024-12-08", uv: 4200 },
  { date: "2024-12-09", uv: 3200 },
  { date: "2024-12-10", uv: 2800 },
];

const chartData = {
  labels: ["January", "February", "March", "April", "May", "June", "July"],
  datasets: [
    {
      "label": "Dataset 1",
      "data": [65, 59, 80, 81, 56, 55, 40],
      "backgroundColor": "rgba(75,192,192,0.4)",
      "borderColor": "rgba(75,192,192,1)",
      "borderWidth": 1
    },
    {
      "label": "Dataset 2",
      "data": [28, 48, 40, 19, 86, 27, 90],
      "backgroundColor": "rgba(153,102,255,0.4)",
      "borderColor": "rgba(153,102,255,1)",
      "borderWidth": 1
    }
  ]
}


export {
  sidebarData,
  homeData,
  gensetData,
  salesData,
  chartData
};