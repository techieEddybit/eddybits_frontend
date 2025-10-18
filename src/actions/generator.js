import { default as axios } from "axios";
import apiPath from "../data/apiPath";

const getGeneratorInfoByUserId = async () => {
  const userId = localStorage.getItem("userID");
  const token = localStorage.getItem("userToken");  
  const url =
    process.env.NEXT_PUBLIC_ROOT_API_PATH + apiPath.generatorByUserId + userId;
  try {
    const response = await axios.get(url, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });    
    return response.data.data;
  } catch (error) {
    console.error("error:", error);
    return null;
  }
};

const getGeneratorInfoForNDays = async (days, generatorId) => {
  const token = localStorage.getItem("userToken");
  const url =
    process.env.NEXT_PUBLIC_ROOT_API_PATH +
    apiPath.generatorInfoByGeneratorId +
    generatorId +
    "/" +
    days;
  try {
    const response = await axios.get(url, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("error:", error);
    return null;
  }
};

const getSingleGeneratorData = async (device_id) => {  
  const generators = await getGeneratorInfoByUserId();
  
  if (Array.isArray(generators)) {
    const generatorExists = generators.some(generator => generator.device_id === device_id);
    
    if (generatorExists) {
      const userId = localStorage.getItem("userID");
      const token = localStorage.getItem("userToken");
      const url =
        process.env.NEXT_PUBLIC_ROOT_API_PATH + apiPath.generatorByUserId + "iot/" + device_id;        
      try {
        const response = await axios.get(url, {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });        
        return response.data.data;
      } catch (error) {
        console.error("Error fetching single generator data:", error);
        return null;
      }
    } else {
      console.error("Generator does not belong to the user.");
      return null;
    }
  } else {
    console.error("Failed to fetch user's generators or response is not an array.");
    return null;
  }
};

export { getGeneratorInfoByUserId, getGeneratorInfoForNDays, getSingleGeneratorData };
