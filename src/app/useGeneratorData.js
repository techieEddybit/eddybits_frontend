"use client";
import { useState, useEffect } from "react";
import {
  getGeneratorInfoByUserId,
  getSingleGeneratorData,
} from "@/src/actions/generator";

const useGeneratorData = (generatorId = null) => {
  const [generatorList, setGeneratorList] = useState([]);
  const [generatorDataMap, setGeneratorDataMap] = useState({});
  const [currentRunningGenset, setCurrentRunningGenset] = useState(null);
  const [dashRunningData, setDashRunningData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchGenerators = async () => {
      try {
        const data = await getGeneratorInfoByUserId();
        if (isMounted) {
          setGeneratorList(data);
        }
      } catch (error) {
        console.error("Error fetching generator list:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGenerators();
    return () => (isMounted = false);
  }, []);

  useEffect(() => {
    if (!generatorList?.length) return;

    const fetchGeneratorData = async () => {
      setLoading(true);
      try {
        const generatorDataResponses = await Promise.all(
          generatorList?.map((gen) => getSingleGeneratorData(gen.device_id))
        );        

        const generatorDataObject = generatorList?.reduce((acc, gen, index) => {
          acc[gen.device_id] = generatorDataResponses[index];
          return acc;
        }, {});
        
        setGeneratorDataMap(generatorDataObject);
      } catch (error) {
        console.error("Error fetching generator data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGeneratorData();
  }, [generatorList]);

  useEffect(() => {
    if (!generatorList?.length || !Object.keys(generatorDataMap).length) return;    
    
    let totalGensets = generatorList?.length;
    let connectedGenset = 0;
    let runningGenset = 0;
    const now = new Date();

    generatorList?.forEach((gen) => {
      const genData = generatorDataMap[gen.device_id];
      
      if (genData) {
        genData.forEach((item) => {
          const updatedAt = new Date(item.updated_at);
          const timeDiffMinutes = (now - updatedAt) / (1000 * 60);
          if (item.updated_at) connectedGenset++;
          if (timeDiffMinutes <= 30) runningGenset++;
        });
      }
    });

    setDashRunningData([
      { label: "Total Gensets", value: totalGensets, color: "green" },
      { label: "Connected Gensets", value: connectedGenset, color: "yellow" },
      { label: "Running Gensets", value: runningGenset, color: "blue" },
    ]);
  }, [generatorList, generatorDataMap]);

  useEffect(() => {
    if (!generatorList?.length || !generatorId || !Object.keys(generatorDataMap).length) {
      setCurrentRunningGenset(null);
      return;
    }

    const runningGenerator = generatorList?.find(
      (gen) => gen.device_id === generatorId
    );

    if (!runningGenerator) {
      setCurrentRunningGenset(null);
      return;
    }

    setCurrentRunningGenset({
      runningGenerator,
      runningGeneratorDetails: generatorDataMap[generatorId] || null,
    });
  }, [generatorId, generatorList, generatorDataMap]);

  return {
    generatorList,
    generatorDataMap,
    currentRunningGenset,
    dashRunningData,
    loading,
    setLoading,
  };
};

export default useGeneratorData;
