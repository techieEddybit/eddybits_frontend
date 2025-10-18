"use client";
import { useRouter } from "next/navigation";
import useGeneratorData from "../useGeneratorData";
import DashTile from "@/src/components/home/DashTile";
import GeneratorCards from "@/src/components/home/GeneratorCards";
import { useEffect, useState } from "react";

const Page = () => {
  const router = useRouter();
  const [selectedGeneratorId, setSelectedGeneratorId] = useState(null);

  const {
    generatorList,
    generatorDataMap,
    dashRunningData,
    loading,
    setLoading
  } = useGeneratorData(selectedGeneratorId);  

  useEffect(() => {
    if (generatorList?.length > 0) {
      setSelectedGeneratorId(generatorList[0]?.device_id);
    }
  }, [generatorList]);

  const handleClick = async (device_id) => {
    setLoading(true)
    setSelectedGeneratorId(device_id);
    router.push(`/dashboard/${device_id}`);
  };

  return <pre>{generatorList && generatorList?.length} {JSON.stringify(generatorList, null, 2)}</pre>

  // return (
  //   <div className="flex flex-col justify-start">
  //     <h4 className="mb-4 text-blue-900">Performance Overview</h4>
  //     {loading ? (
  //       <div className="loader" />
  //     ) : generatorList?.length > 0 ? (
  //       <div className="flex flex-col items-start justify-start mt-6 w-full">
  //         <div className="flex items-start justify-start w-full mb-4 flex-wrap">
  //           {dashRunningData &&
  //             dashRunningData.map((item, index) => (
  //               <DashTile item={item} key={index} />
  //             ))}
  //         </div>
  //         <div className="flex items-start justify-start w-full">
  //           {generatorDataMap && (
  //             <GeneratorCards
  //               generatorDataMap={generatorDataMap}
  //               generatorList={generatorList}
  //               handleClick={handleClick}
  //               dashRunningData={dashRunningData}
  //             />
  //           )}
  //         </div>
  //       </div>
  //     ) : (
  //       <h5>No Generator Found</h5>
  //     )}
  //   </div>
  // );
};

export default Page;
