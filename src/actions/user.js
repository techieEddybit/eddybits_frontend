import { default as axios } from "axios";
import apiPath from "../data/apiPath";

const getUserInfo = async () => {
  const userId = localStorage.getItem("userID");
  const token = localStorage.getItem("userToken");
  const url =
    process.env.NEXT_PUBLIC_ROOT_API_PATH + apiPath.getUserInfo + userId;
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
export default getUserInfo;
