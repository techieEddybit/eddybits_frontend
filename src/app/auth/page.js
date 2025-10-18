"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import PasswordToggle from "@/src/components/passwordToggle";
import { path } from "@/src/data/path";
import { loginUser } from "@/src/actions/authAction";
import { useRouter } from "next/navigation";

const Login = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  
  const handleLogin = async () => {
    try {
      setLoading(true); 
      const result = await loginUser(email, password);      
      if (result?.data?.token) {        
        localStorage.setItem("userToken", result?.data?.token);
        localStorage.setItem("userID", result?.data?.userId);
        router.push("/dashboard");  
    }
    } catch (error) {
      setLoading(false);
      console.error("Login failed:", error);
    }
  };
  return (
    <div className="flex items-center justify-center bg-gray-100 min-h-screen text-sm">
      {loading ? (
        <div className="loader" />
      ) : (
        <div className="w-4/5 lg:w-1/2 2xl:w-1/3">
          <div className="shadow-xl text-center bg-white rounded p-6 lg:p-12 w-100 ">
            <h5 className="text-slate-600">Welcome to</h5>
            <div className="flex justify-center mb-2 items-center">
              <Image src={path.showLogoPng} alt="Logo" width={50} height={50} />
              <h4 className="ml-2 text-slate-600 text-xl sm:text-2xl md:text-3xl 2xl:text-4xl">
                Eddybits Innovations
              </h4>
            </div>
            <p className="my-2 mb-5 text-lg font-medium text-slate-600">
              Please sign-in to your account
            </p>
            <div className="relative w-full mb-5">
              <input
                type="email"
                id="email"
                className="block p-3 px-4 text-lg w-full text-gray-900 bg-white border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
                onChange={(e) => setEmail(e.target.value)}
              />
              <label
                htmlFor="email"
                className="px-3 absolute text-lg text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 bg-white left-4 z-10 origin-[0] peer-focus:left-4 peer-focus:text-green-900 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
              >
                Email
              </label>
            </div>
            <PasswordToggle
              passwordVisible={passwordVisible}
              setPasswordVisible={setPasswordVisible}
              text="Password"
              setPassword={setPassword}
            />
            <div className="flex items-center mb-5">
              <input type="checkbox" id="custom-checkbox" className="w-4 h-4" />
              <label
                htmlFor="custom-checkbox"
                className="ml-2 text-sm font-medium text-gray-500"
              >
                Remember Me
              </label>
            </div>
            <button
              className="text-white w-full rounded-md p-3 rounded mb-4 text-base font-semibold tracking-wider bg-green-900"
              onClick={handleLogin}
            >
              LOGIN
            </button>
            <div className="flex justify-between ">
              <p className="text-xs text-gray-500">New on our platform?</p>
              <Link href={path.register} className="text-green-900 text-xs">
                Create an account
              </Link>
            </div>
            <div className="relative w-full mb-4 mt-4 flex items-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="flex-shrink mx-4 text-gray-500">or</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
            <button className="border border-green-500 text-green-900 p-3 w-full text-base font-normal tracking-wider">
              <Link href={path.mobile}>Login via Phone Number</Link>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
