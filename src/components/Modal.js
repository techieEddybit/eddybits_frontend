import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import CrossIcon from "./icons/CrossIcon";
import ArrowRight from "./icons/ArrowRight";
import ArrowLeft from "./icons/ArrowLeft";
import SendOtp from "./SendOtp";

const fixedEmail = process.env.NEXT_PUBLIC_FIXED_EMAIL; 

const MaintainanceModal = ({ refresh, setRefresh }) => {
    const [startDate, setStartDate] = useState({
        date: new Date(),
        datePicked: false,
    });
    const [step, setStep] = useState(1);

    const handleModalClose = () => setRefresh(!refresh);

    const handleConfirmDate = () => setStep(3);

    const handleDatePicker = (date) => {
        setStartDate({ date: date, datePicked: true });
        setStep(2);
    };

    const handleOtpVerified = () => {
        setRefresh(!refresh);
    };

    const CustomHeader = ({
        date,
        decreaseMonth,
        increaseMonth,
        prevMonthButtonDisabled,
        nextMonthButtonDisabled,
    }) => (
        <div className="flex flex-col justify-between items-center w-full">
            <div className="flex justify-between items-center relative w-full p-4">
                <h3 className="text-lg font-bold font-gilroy">
                    Select Last Service Date
                </h3>
                <button onClick={handleModalClose} className="text-gray-600 hover:text-gray-900">
                    <CrossIcon color="rgb(109, 177, 68, 100%)" />
                </button>
            </div>
            <div className="flex justify-evenly bg-orange-400 items-center gap-2 w-full p-3">
                <button onClick={decreaseMonth} disabled={prevMonthButtonDisabled}>
                    <ArrowLeft />
                </button>
                <span className="text-white text-3xl">
                    {date.toLocaleString("default", { month: "long" })}
                </span>
                <button onClick={increaseMonth} disabled={nextMonthButtonDisabled}>
                    <ArrowRight />
                </button>
            </div>
        </div>
    );

    return (
        <div
            className={`overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-zinc ${
                refresh ? "" : "hidden"
            }`}
        >
            <div className="flex flex-col relative rounded-2xl bg-white shadow-xl w-full max-w-md">
                {step === 1 && (
                    <div className="relative">
                        <DatePicker
                            selected={startDate.date}
                            onChange={(date) => handleDatePicker(date)}
                            renderCustomHeader={(props) => <CustomHeader {...props} />}
                            inline
                            formatWeekDay={(nameOfDay) => nameOfDay.charAt(0)}
                            dateFormat="dd/MM/yyyy"
                        />
                    </div>
                )}

                {step === 2 && (
                    <div className="flex flex-col justify-between items-center w-full p-4">
                        <div className="flex justify-between items-center relative w-full  p-4">
                            <h3 className="text-xl font-semibold">Reset Confirmation</h3>
                            <button onClick={handleModalClose} className="text-gray-600 hover:text-gray-900">
                                <CrossIcon color="rgb(109, 177, 68, 100%)" />
                            </button>
                        </div>
                        <div className="flex flex-col items-center w-full py-4">
                            <h5 className="font-semibold text-green-900 text-center">
                                Your DG service is done
                            </h5>
                            <p className="px-24 py-3 text-md text-center">
                                Are you sure you want to reset the last service date?
                            </p>
                        </div>
                        <button
                            onClick={handleConfirmDate}
                            className="mt-4 bg-green-900 text-white font-bold py-2 px-6 rounded hover:bg-green-700"
                        >
                            Yes
                        </button>
                    </div>
                )}

                {step === 3 && <SendOtp email={fixedEmail} onOtpVerify={handleOtpVerified} />}
            </div>
        </div>
    );
};

export default MaintainanceModal;