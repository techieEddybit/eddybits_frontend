"use client";
import React, { useState } from "react";
import { salesData } from "@/src/data/data";
import Maintainance from "@/src/components/dashboard/Maintainance";
import MaintainanceModal from "@/src/components/Modal";
import RunningDetails from "../../../components/dashboard/RunningDetails";
import SelectGenerator from "../../../components/dashboard/SelectGenerator";
import FuelDetails from "../../../components/dashboard/FuelDetails";
import FuelTank from "../../../components/dashboard/FuelTank";
import Tile from "../../../components/dashboard/Tile";
import { useParams } from "next/navigation";
import useGeneratorData from "../../useGeneratorData";

const Page = () => {
  const params = useParams();
  const [generatorId, setGeneratorId] = useState(params?.id);
  const [refresh, setRefresh] = useState(false);
  const { generatorList, currentRunningGenset, dashRunningData, loading } =
    useGeneratorData(generatorId);

  return (
    <div className="grid grid-cols-1 capitalize tracking-wide gap-6">
      {loading ? (
        <div className="loader" />
      ) : (
        <>
          <div className="grid grid-cols-3 gap-6">
            {dashRunningData.map((item, index) => (
              <Tile item={item} key={index} />
            ))}
          </div>
          <div className="flex flex-wrap gap-6">
            <SelectGenerator
              generatorId={generatorId}
              setGeneratorId={setGeneratorId}
              generatorList={generatorList}
              dashRunningData={dashRunningData}
              currentRunningGenset={currentRunningGenset}
            />
            <FuelDetails currentRunningGenset={currentRunningGenset} />
            <Maintainance
              maintenance={currentRunningGenset}
              setRefresh={setRefresh}
              refresh={refresh}
            />
            <RunningDetails
              salesData={salesData}
              runningHeading={"Running Details"}
            />
            <FuelTank />
          </div>
          {refresh && (
            <MaintainanceModal setRefresh={setRefresh} refresh={refresh} />
          )}
        </>
      )}
    </div>
  );
};

export default Page;
