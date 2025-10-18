import { default as axios } from "axios";
import apiPath from "../data/apiPath";

const loginUser = async (email, password) => {
  const url = process.env.NEXT_PUBLIC_ROOT_API_PATH + apiPath.login;
  const response = await axios.post(url, {
    email,
    password,
  });
  return response?.data;
};

const signUpUser = async (email, password, name, phone_number) => {
  const url = process.env.NEXT_PUBLIC_ROOT_API_PATH + apiPath.signup;
  const response = await axios.post(url, {
    name,
    email,
    password,
    phone_number,
  });
  return response?.data;
};

const sendOtp = async (phoneNumber) => {
  const url = process.env.NEXT_PUBLIC_ROOT_API_PATH + apiPath.sendOtp;
  const response = await axios.post(url, {
    phone: phoneNumber,
  });
  return response?.data?.message;
};

const verifyOtp = async (phoneNumber, otp) => {
  const url = process.env.NEXT_PUBLIC_ROOT_API_PATH + apiPath.verifyOtp;
  const response = await axios.post(url, {
    phone: phoneNumber,
    otp: otp,
  });
  return response?.data;
};
export { loginUser, signUpUser, sendOtp, verifyOtp };
