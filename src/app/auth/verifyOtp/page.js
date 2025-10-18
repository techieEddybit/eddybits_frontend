"use client";
import { verifyOtp } from "@/src/actions/authAction";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { path } from "@/src/data/path";

const VerifyOtp = () => {
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const handleVerifyOtp = async () => {
    try {
      const phoneNumber = localStorage.getItem("phoneNumber");
      const result = await verifyOtp(phoneNumber, otp);
      setMessage(result?.message);
      if (result?.data?.token) {
        localStorage.setItem("userToken", result?.data?.token);
        localStorage.setItem("userID", result?.data?.userId);
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Otp verify failed:", error);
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
            Please enter the otp sent
          </p>
          <div className="relative w-full mb-4">
            <input
              type="tel"
              id="phone-number"
              className="block p-3 px-4 text-lg w-full text-gray-900 bg-white border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-transparent"
              onChange={(e) => {
                setOtp(e.target.value);
              }}
            />

            <p>{message}</p>
          </div>
          <button
            className="text-white w-full rounded-md p-3 rounded mb-4 text-base font-semibold tracking-wider bg-green-900"
            onClick={handleVerifyOtp}
          >
            Verify OTP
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
export default VerifyOtp;
