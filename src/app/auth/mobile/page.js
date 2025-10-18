"use client";
import Image from "next/image";
import Link from "next/link";
import { path } from "@/src/data/path";
import { useState } from "react";
import { sendOtp } from "@/src/actions/authAction";
import { useRouter } from "next/navigation";

const Mobile = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleSendOtp = async () => {
    try {
      const result = await sendOtp(phoneNumber);
      localStorage.setItem("phoneNumber", phoneNumber);
      setMessage(result);
      router.push("/auth/verifyOtp");
    } catch (error) {
      console.error("Otp send failed:", error);
    }
  };

  return (
    <div className="flex items-center justify-center bg-gray-100 min-h-screen text-sm">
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
            Please enter your phone number to receive OTP
          </p>
          <div className="relative w-full mb-4">
            <input
              type="tel"
              id="phone-number"
              className="block p-3 px-4 text-lg w-full text-gray-900 bg-white border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
              onChange={(e) => {
                setPhoneNumber(e.target.value);
              }}
            />
            <label
              htmlFor="phone-number"
              className="px-3 absolute text-lg text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 bg-white left-4 z-10 origin-[0] peer-focus:left-4 peer-focus:text-green-900 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-4"
            >
              Phone Number
            </label>
            <p>{message}</p>
          </div>
          <button
            className="text-white w-full rounded-md p-3 rounded mb-4 text-base font-semibold tracking-wider bg-green-900"
            onClick={handleSendOtp}
          >
            Send OTP
          </button>
          <div className="flex justify-between ">
            <p className="text-xs text-gray-500">Already have an account?</p>
            <Link href={path.auth} className="text-green-900 text-xs">
              Sign in with Email
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mobile;
